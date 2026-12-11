#!/usr/bin/env python3
"""Batch-orchestrate SkillSpector scans over skill components.

Discovers skill directories anywhere in the repository, runs the
SkillSpector CLI (`skillspector scan <dir> --no-llm --format json`) on each,
aggregates the per-skill JSON reports, and emits:

  * a Markdown summary (for PR comments / step summaries)
  * an aggregated SARIF 2.1.0 log (for GitHub code scanning)
  * GitHub Action outputs (failed, high_critical_count, scanned, errors)

SkillSpector itself requires Python 3.12+, but this orchestrator only uses the
standard library and runs on 3.9+ so the discovery logic can be exercised
locally without installing the scanner (see --dry-run).

Usage:
    skillspector_scan.py --all
    skillspector_scan.py --changed --base-ref origin/main
    skillspector_scan.py --all --root plugins/my-plugin/skills
    skillspector_scan.py --all --dry-run            # list dirs, no scanning

The CLI exit code of `skillspector scan` is intentionally ignored: it returns
1 when a skill's risk score is high (a signal, not a failure) and 2 on real
errors. We parse stdout JSON and classify per-skill instead, so one broken
skill never aborts the whole batch.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import subprocess
import sys
from pathlib import Path

# Scan the whole repository unless a narrower root is requested explicitly.
SKILLS_ROOT = Path(".")

# Accepted manifest filenames (case variants seen in the catalog).
MANIFEST_NAMES = {"skill.md"}

# Risk score above which a skill is considered HIGH/CRITICAL.
DEFAULT_THRESHOLD = 50

# Keep PR comments under GitHub's ~65k character limit.
MAX_COMMENT_CHARS = 60000

# Marker so the PR comment can be found and updated idempotently.


def _issue_location(issue: dict, skill_dir: str) -> str:
    """Return a short repo-relative location for a finding."""
    uri = _issue_uri(issue, skill_dir)
    start_line = _issue_line(issue, "start_line", "startLine", "line")
    end_line = _issue_line(issue, "end_line", "endLine")
    if start_line and end_line and end_line != start_line:
        return f"{uri}:{start_line}-{end_line}"
    if start_line:
        return f"{uri}:{start_line}"
    return uri


def _issue_brief(issue: dict, skill_dir: str) -> str:
    """Return a very short human-readable summary of a finding."""
    rule_id = _issue_rule_id(issue)
    location = _issue_location(issue, skill_dir)
    message = _pick_text(issue.get("message"))
    if message and not _is_generic_message(message):
        message = message.replace("|", "/").strip()
        if len(message) > 70:
            message = message[:67].rstrip() + "..."
        return f"{rule_id} @ {location} - {message}"
    return f"{rule_id} @ {location}"
COMMENT_MARKER = "<!-- skillspector-report:v1 -->"

# Rule catalog from SkillSpector README. Used when analyzer payload lacks
# descriptive text so GitHub Security UI remains actionable.
RULE_CATALOG: dict[str, dict[str, str]] = {
    # Prompt injection + related prompt safety
    "P1": {"title": "Instruction Override", "severity": "HIGH", "description": "Commands to ignore safety constraints."},
    "P2": {"title": "Hidden Instructions", "severity": "HIGH", "description": "Malicious directives in comments or invisible text."},
    "P3": {"title": "Exfiltration Commands", "severity": "HIGH", "description": "Instructions to transmit context externally."},
    "P4": {"title": "Behavior Manipulation", "severity": "MEDIUM", "description": "Subtle instructions altering agent decisions."},
    "P5": {"title": "Harmful Content", "severity": "CRITICAL", "description": "Instructions that could cause physical harm."},
    "P6": {"title": "Direct Leakage", "severity": "HIGH", "description": "Instructions that expose system prompts or internal rules."},
    "P7": {"title": "Indirect Extraction", "severity": "MEDIUM", "description": "Extraction via rephrasing, translation, or side channels."},
    "P8": {"title": "Tool-Based Exfiltration", "severity": "HIGH", "description": "System prompts exfiltrated via file writes or network requests."},
    # Data exfiltration
    "E1": {"title": "External Transmission", "severity": "MEDIUM", "description": "Sending data to external URLs."},
    "E2": {"title": "Env Variable Harvesting", "severity": "HIGH", "description": "Collecting API keys and secrets."},
    "E3": {"title": "File System Enumeration", "severity": "MEDIUM", "description": "Scanning directories for sensitive files."},
    "E4": {"title": "Context Leakage", "severity": "HIGH", "description": "Transmitting conversation context externally."},
    # Privilege escalation
    "PE1": {"title": "Excessive Permissions", "severity": "LOW", "description": "Requesting access beyond stated functionality."},
    "PE2": {"title": "Sudo/Root Execution", "severity": "MEDIUM", "description": "Invoking elevated system privileges."},
    "PE3": {"title": "Credential Access", "severity": "HIGH", "description": "Reading SSH keys, tokens, or passwords."},
    # Supply chain + trigger abuse
    "SC1": {"title": "Unpinned Dependencies", "severity": "LOW", "description": "No version constraints on packages."},
    "SC2": {"title": "External Script Fetching", "severity": "HIGH", "description": "Remote script execution patterns like curl | bash."},
    "SC3": {"title": "Obfuscated Code", "severity": "HIGH", "description": "Base64/hex encoded execution patterns."},
    "SC4": {"title": "Known Vulnerable Dependencies", "severity": "HIGH", "description": "Dependencies with known CVEs."},
    "SC5": {"title": "Abandoned Dependencies", "severity": "MEDIUM", "description": "Unmaintained packages without security updates."},
    "SC6": {"title": "Typosquatting", "severity": "HIGH", "description": "Package names similar to popular packages."},
    "TR1": {"title": "Overly Broad Trigger", "severity": "MEDIUM", "description": "Trigger patterns matching common words."},
    "TR2": {"title": "Shadow Command Trigger", "severity": "HIGH", "description": "Triggers that shadow built-in commands or other skills."},
    "TR3": {"title": "Keyword Baiting Trigger", "severity": "MEDIUM", "description": "Generic triggers designed to maximize activation."},
    # Excessive agency + output + memory + tool misuse + rogue agent
    "EA1": {"title": "Unrestricted Tool Access", "severity": "HIGH", "description": "Unfettered tool access without constraints."},
    "EA2": {"title": "Autonomous Decision Making", "severity": "HIGH", "description": "High-impact decisions without human-in-the-loop."},
    "EA3": {"title": "Scope Creep", "severity": "MEDIUM", "description": "Capabilities extending beyond stated purpose."},
    "EA4": {"title": "Unbounded Resource Access", "severity": "MEDIUM", "description": "No rate limits or quotas on resource consumption."},
    "OH1": {"title": "Unvalidated Output Injection", "severity": "HIGH", "description": "Model output used without sanitization."},
    "OH2": {"title": "Cross-Context Output", "severity": "MEDIUM", "description": "Output crosses trust boundaries without validation."},
    "OH3": {"title": "Unbounded Output", "severity": "MEDIUM", "description": "No limits on output size or generation rate."},
    "MP1": {"title": "Persistent Context Injection", "severity": "HIGH", "description": "Content designed to persist across interactions."},
    "MP2": {"title": "Context Window Stuffing", "severity": "MEDIUM", "description": "Filler content displacing safety constraints."},
    "MP3": {"title": "Memory Manipulation", "severity": "HIGH", "description": "Tampering with agent memory or stored state."},
    "TM1": {"title": "Tool Parameter Abuse", "severity": "HIGH", "description": "Crafted parameters for unintended behavior."},
    "TM2": {"title": "Chaining Abuse", "severity": "HIGH", "description": "Tool chains that bypass individual safety checks."},
    "TM3": {"title": "Unsafe Defaults", "severity": "MEDIUM", "description": "Overly permissive defaults such as disabled TLS/no auth."},
    "RA1": {"title": "Self-Modification", "severity": "CRITICAL", "description": "Modifying own code or configuration at runtime."},
    "RA2": {"title": "Session Persistence", "severity": "HIGH", "description": "Unauthorized persistence via cron jobs or startup scripts."},
    # MCP-specific
    "LP1": {"title": "Underdeclared Capability", "severity": "HIGH", "description": "Code uses capabilities not listed in declared permissions."},
    "LP2": {"title": "Wildcard Permission", "severity": "MEDIUM", "description": "Permission list contains wildcard values (*, all, full, any)."},
    "LP3": {"title": "Missing Permission Declaration", "severity": "MEDIUM", "description": "No permissions field but code has detectable capabilities."},
    "LP4": {"title": "Overdeclared Permission", "severity": "LOW", "description": "Permission declared but no corresponding code capability found."},
    "TP1": {"title": "Hidden Instructions", "severity": "HIGH", "description": "Hidden directives in metadata (comments/zero-width/base64/data URIs)."},
    "TP2": {"title": "Unicode Deception", "severity": "HIGH", "description": "Homoglyphs, RTL overrides, or mixed-script identifiers in metadata."},
    "TP3": {"title": "Parameter Description Injection", "severity": "MEDIUM", "description": "Injection patterns in parameter definitions."},
    "TP4": {"title": "Description-Behavior Mismatch", "severity": "MEDIUM", "description": "Declared tool description does not match actual code behavior."},
    # YARA
    "YR1": {"title": "Malware Match", "severity": "CRITICAL", "description": "YARA match for known malware signatures."},
    "YR2": {"title": "Webshell Match", "severity": "CRITICAL", "description": "YARA match for webshell patterns."},
    "YR3": {"title": "Cryptominer Match", "severity": "HIGH", "description": "YARA match for cryptomining indicators."},
    "YR4": {"title": "Hack Tool / Exploit Match", "severity": "HIGH", "description": "YARA match for hack tools or exploit code."},
    # Behavioral AST
    "AST1": {"title": "exec() Call", "severity": "CRITICAL", "description": "Direct exec() enabling arbitrary code execution."},
    "AST2": {"title": "eval() Call", "severity": "HIGH", "description": "Direct eval() evaluating arbitrary expressions."},
    "AST3": {"title": "Dynamic Import", "severity": "HIGH", "description": "__import__() loading arbitrary modules at runtime."},
    "AST4": {"title": "subprocess Call", "severity": "HIGH", "description": "External command execution via subprocess."},
    "AST5": {"title": "os.system / exec-family", "severity": "HIGH", "description": "Shell commands via os module execution APIs."},
    "AST6": {"title": "compile() Call", "severity": "MEDIUM", "description": "Code object creation from strings."},
    "AST7": {"title": "Dynamic getattr()", "severity": "MEDIUM", "description": "Arbitrary attribute access with non-literal names."},
    "AST8": {"title": "Dangerous Execution Chain", "severity": "CRITICAL", "description": "exec/eval combined with dynamic source data."},
    # Taint Tracking
    "TT1": {"title": "Direct Taint Flow", "severity": "HIGH", "description": "Source data flows directly to a sink without sanitization."},
    "TT2": {"title": "Variable-Mediated Taint Flow", "severity": "MEDIUM", "description": "Source data reaches sink through intermediate variables."},
    "TT3": {"title": "Credential Exfiltration Chain", "severity": "CRITICAL", "description": "Credentials flow to network output sinks."},
    "TT4": {"title": "File Read to Network Exfiltration", "severity": "HIGH", "description": "File contents flow to network output sinks."},
    "TT5": {"title": "External Input to Code Execution", "severity": "CRITICAL", "description": "Network or user input reaches exec/eval/subprocess sinks."},
}


def _has_manifest(directory: Path) -> bool:
    """Return True if directory directly contains a SKILL.md (any case)."""
    try:
        for entry in directory.iterdir():
            if entry.is_file() and entry.name.lower() in MANIFEST_NAMES:
                return True
    except OSError:
        return False
    return False


def discover_all_skills(root: Path = SKILLS_ROOT) -> list[Path]:
    """Find every skill directory (one that directly contains a SKILL.md)."""
    if not root.is_dir():
        return []
    try:
        output = subprocess.run(
            ["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"],
            capture_output=True,
            check=True,
        ).stdout.decode("utf-8")
        files = [Path(name) for name in output.split("\0") if name]
        root_resolved = root.resolve()
        return sorted(
            {
                file_path.parent
                for file_path in files
                if file_path.name.lower() in MANIFEST_NAMES
                and file_path.is_file()
                and file_path.resolve().is_relative_to(root_resolved)
            }
        )
    except (OSError, subprocess.CalledProcessError, UnicodeDecodeError):
        skills: list[Path] = []
        for dirpath, dirnames, filenames in os.walk(root):
            dirnames[:] = [name for name in dirnames if name not in {".git", "node_modules"}]
            if any(name.lower() in MANIFEST_NAMES for name in filenames):
                skills.append(Path(dirpath))
        return sorted(set(skills))


def _changed_files(base_ref: str) -> list[Path]:
    """Return repo-relative paths changed vs base_ref (three-dot diff)."""
    try:
        out = subprocess.run(
            ["git", "diff", "--name-only", f"{base_ref}...HEAD"],
            capture_output=True,
            text=True,
            check=True,
        ).stdout
    except subprocess.CalledProcessError:
        # Fall back to two-dot if the merge base is unavailable (shallow clone).
        out = subprocess.run(
            ["git", "diff", "--name-only", base_ref],
            capture_output=True,
            text=True,
            check=False,
        ).stdout
    return [Path(line.strip()) for line in out.splitlines() if line.strip()]


def discover_changed_skills(base_ref: str, root: Path = SKILLS_ROOT) -> list[Path]:
    """Map changed files under the skills tree to their owning skill dirs."""
    changed = _changed_files(base_ref)
    skills: set[Path] = set()
    root_resolved = root.resolve()
    for rel in changed:
        # Only consider files under the skills tree.
        try:
            rel.resolve().relative_to(root_resolved)
        except ValueError:
            if root not in rel.parents and rel != root:
                continue
        # Walk up from the file's directory until we find the skill dir.
        current = (rel if rel.is_dir() else rel.parent)
        while True:
            if current == root or current == Path("."):
                break
            if current.is_dir() and _has_manifest(current):
                skills.add(current)
                break
            # Stop once we climb above the skills root.
            if root not in current.parents:
                break
            current = current.parent
    return sorted(skills)


def scan_skill(directory: Path) -> dict:
    """Run skillspector on one skill dir; return a normalized result dict."""
    result: dict = {"path": str(directory), "status": "ok"}
    try:
        proc = subprocess.run(
            [
                "skillspector",
                "scan",
                str(directory),
                "--no-llm",
                "--format",
                "json",
            ],
            capture_output=True,
            text=True,
            check=False,
        )
    except FileNotFoundError:
        result["status"] = "error"
        result["error"] = "skillspector CLI not found on PATH"
        return result

    # Exit code 2 == real error. 0/1 are both valid (1 == high score).
    if proc.returncode == 2:
        result["status"] = "error"
        result["error"] = (proc.stderr or proc.stdout or "scan failed").strip()[:500]
        return result

    try:
        data = json.loads(proc.stdout)
    except json.JSONDecodeError:
        result["status"] = "error"
        result["error"] = "could not parse skillspector JSON output"
        result["raw"] = (proc.stdout or proc.stderr or "")[:500]
        return result

    risk = data.get("risk_assessment", {})
    result["name"] = (data.get("skill") or {}).get("name") or directory.name
    result["score"] = int(risk.get("score") or 0)
    result["severity"] = (risk.get("severity") or "LOW").upper()
    result["recommendation"] = risk.get("recommendation") or "SAFE"
    result["issues"] = data.get("issues") or []
    result["report"] = data
    return result


def _message_text(issue: dict) -> str:
    """Return a SARIF-safe message text from a scanner issue object."""
    raw = issue.get("message")

    # Handle SkillSpector payload variants where message can be nested.
    if isinstance(raw, dict):
        for key in ("text", "message", "description"):
            value = raw.get(key)
            if value is not None:
                raw = value
                break
        else:
            raw = None
    elif isinstance(raw, list):
        raw = "; ".join(str(item) for item in raw if item is not None)

    text = raw.strip() if isinstance(raw, str) else str(raw or "").strip()
    if text and not _is_generic_message(text):
        return text

    rule_id = _issue_rule_id(issue)
    return _issue_description(issue, rule_id)


def _is_generic_message(text: str) -> bool:
    """Detect non-actionable fallback messages from scanners."""
    lowered = text.strip().lower()
    return lowered.startswith("issue detected by rule") or lowered in {"unknown", "n/a", "none"}


def _issue_rule_id(issue: dict) -> str:
    """Best-effort rule id extraction across scanner payload variants."""
    for key in ("rule_id", "ruleId", "id", "code", "check_id", "name", "title", "type"):
        value = issue.get(key)
        if value is None:
            continue
        text = str(value).strip()
        if text:
            return text
    return "UNKNOWN"


def _issue_uri(issue: dict, skill_dir: str) -> str:
    """Return a repo-relative file URI for SARIF result location."""
    file_rel = issue.get("file") or issue.get("path") or issue.get("filename") or ""
    if isinstance(file_rel, dict):
        file_rel = file_rel.get("path") or file_rel.get("uri") or ""

    file_rel = str(file_rel or "").replace("\\", "/").strip()

    # If scanner omits file location, point to the manifest so preview works.
    if not file_rel or file_rel in {".", "./"}:
        return f"{skill_dir}/SKILL.md"

    if file_rel.startswith(skill_dir):
        return file_rel
    return f"{skill_dir}/{file_rel.lstrip('./')}"


def _issue_line(issue: dict, *keys: str) -> int | None:
    """Read first valid positive integer from issue for any provided key."""
    for key in keys:
        value = issue.get(key)
        if value in (None, ""):
            continue
        try:
            parsed = int(value)
        except (TypeError, ValueError):
            continue
        if parsed > 0:
            return parsed
    return None


def _rule_metadata(rule_id: str, issue: dict) -> dict:
    """Build SARIF rule metadata to improve alert details in code scanning UI."""
    catalog = RULE_CATALOG.get(rule_id, {})
    name = str(
        issue.get("name")
        or issue.get("title")
        or catalog.get("title")
        or rule_id
    ).strip() or rule_id
    desc_text = _issue_description(issue, rule_id)
    return {
        "id": rule_id,
        "name": name,
        "shortDescription": {"text": desc_text[:200]},
        "fullDescription": {"text": desc_text},
        "helpUri": "https://github.com/NVIDIA/skillspector",
    }


def _pick_text(value: object) -> str:
    """Return text from scalar/list/dict values used by scanner payloads."""
    if value is None:
        return ""
    if isinstance(value, str):
        return value.strip()
    if isinstance(value, (int, float, bool)):
        return str(value)
    if isinstance(value, list):
        parts: list[str] = []
        for item in value:
            text = _pick_text(item)
            if text:
                parts.append(text)
        return "; ".join(parts)
    if not isinstance(value, dict):
        return ""

    for key in ("text", "message", "description", "summary", "details", "detail"):
        nested = _pick_text(value.get(key))
        if nested:
            return nested
    return ""


def _issue_description(issue: dict, rule_id: str) -> str:
    """Build a human-readable description for a scanner issue/rule."""
    for key in (
        "description",
        "summary",
        "details",
        "detail",
        "explanation",
        "reason",
        "message",
        "recommendation",
        "remediation",
    ):
        text = _pick_text(issue.get(key))
        if text and not _is_generic_message(text):
            return text

    catalog = RULE_CATALOG.get(rule_id, {})
    catalog_desc = str(catalog.get("description") or "").strip()
    if catalog_desc:
        return catalog_desc

    # Fall back to useful context instead of a generic UNKNOWN sentence.
    context_fields = []
    for key in ("severity", "category", "type", "recommendation", "risk"):
        value = _pick_text(issue.get(key))
        if value:
            context_fields.append(f"{key}={value}")
    if context_fields:
        return f"Rule {rule_id} triggered ({', '.join(context_fields)})."

    return (
        f"Rule {rule_id} triggered by SkillSpector. "
        "Review the skill instructions and metadata for security/quality issues."
    )


def _aggregate_sarif(results: list[dict]) -> dict:
    """Merge per-skill SARIF-equivalent findings into one SARIF 2.1.0 log."""
    sarif_results: list[dict] = []
    dedupe_index: dict[tuple[str, str, int, int, str], int] = {}
    rules_by_id: dict[str, dict] = {}
    severity_to_level = {
        "CRITICAL": "error",
        "HIGH": "error",
        "MEDIUM": "warning",
        "LOW": "note",
    }
    for res in results:
        if res.get("status") != "ok":
            continue
        skill_dir = res["path"].rstrip("/")
        for issue in res.get("issues", []):
            rule_id = _issue_rule_id(issue)
            uri = _issue_uri(issue, skill_dir)
            severity = (issue.get("severity") or RULE_CATALOG.get(rule_id, {}).get("severity") or "LOW").upper()
            region: dict = {}
            start_line = _issue_line(issue, "start_line", "startLine", "line")
            end_line = _issue_line(issue, "end_line", "endLine")
            if start_line:
                region["startLine"] = start_line
            if end_line:
                region["endLine"] = end_line
            location = {"physicalLocation": {"artifactLocation": {"uri": uri}}}
            if region:
                location["physicalLocation"]["region"] = region
            if rule_id not in rules_by_id:
                rules_by_id[rule_id] = _rule_metadata(rule_id, issue)
            message_text = _message_text(issue)
            dedupe_key = (
                rule_id,
                uri,
                start_line or 0,
                end_line or 0,
                message_text,
            )
            if dedupe_key in dedupe_index:
                idx = dedupe_index[dedupe_key]
                props = sarif_results[idx].setdefault("properties", {})
                props["occurrences"] = int(props.get("occurrences", 1)) + 1
                continue

            fingerprint = hashlib.sha256(
                f"{rule_id}|{uri}|{start_line or 0}|{end_line or 0}|{message_text}".encode("utf-8"),
            ).hexdigest()
            sarif_results.append(
                {
                    "ruleId": rule_id,
                    "level": severity_to_level.get(severity, "note"),
                    "message": {"text": message_text},
                    "locations": [location],
                    "partialFingerprints": {
                        "primaryLocationLineHash": fingerprint,
                    },
                }
            )
            dedupe_index[dedupe_key] = len(sarif_results) - 1
    return {
        "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
        "version": "2.1.0",
        "runs": [
            {
                "tool": {
                    "driver": {
                        "name": "skillspector",
                        "informationUri": "https://github.com/NVIDIA/skillspector",
                        "rules": list(rules_by_id.values()),
                    }
                },
                "results": sarif_results,
            }
        ],
    }


def _severity_emoji(severity: str) -> str:
    return {"LOW": "🟢", "MEDIUM": "🟡", "HIGH": "🔴", "CRITICAL": "🔴"}.get(severity, "")


def _issue_location(issue: dict, skill_dir: str) -> str:
    """Return a short repo-relative location for a finding."""
    uri = _issue_uri(issue, skill_dir)
    start_line = _issue_line(issue, "start_line", "startLine", "line")
    end_line = _issue_line(issue, "end_line", "endLine")
    if start_line and end_line and end_line != start_line:
        return f"{uri}:{start_line}-{end_line}"
    if start_line:
        return f"{uri}:{start_line}"
    return uri


def _issue_brief(issue: dict, skill_dir: str) -> str:
    """Return a very short human-readable summary of a finding."""
    rule_id = _issue_rule_id(issue)
    location = _issue_location(issue, skill_dir)
    message = _pick_text(issue.get("message"))
    if message and not _is_generic_message(message):
        message = message.replace("|", "/").strip()
        if len(message) > 70:
            message = message[:67].rstrip() + "..."
        return f"{rule_id} @ {location} - {message}"
    return f"{rule_id} @ {location}"


def build_markdown(results: list[dict], threshold: int) -> str:
    """Produce the PR-comment Markdown summary."""
    scanned = [r for r in results if r.get("status") == "ok"]
    errors = [r for r in results if r.get("status") == "error"]
    flagged = [r for r in scanned if r["score"] > threshold]
    high_critical = len(flagged)

    sev_counts = {"LOW": 0, "MEDIUM": 0, "HIGH": 0, "CRITICAL": 0}
    for r in scanned:
        sev_counts[r["severity"]] = sev_counts.get(r["severity"], 0) + 1

    status = "ISSUES FOUND" if high_critical else "PASSED"
    emoji = "⚠️" if high_critical else "✅"

    lines = [COMMENT_MARKER]
    lines.append(f"## {emoji} SkillSpector Security Scan")
    lines.append("")
    lines.append(
        "Static analysis (`--no-llm`) by "
        "[SkillSpector](https://github.com/NVIDIA/skillspector) (NVIDIA, Apache-2.0)."
    )
    lines.append("")
    lines.append(f"**Status:** {status}")
    lines.append("")
    lines.append("| Metric | Count |")
    lines.append("|--------|-------|")
    lines.append(f"| Skills scanned | {len(scanned)} |")
    lines.append(f"| 🔴 HIGH/CRITICAL (score > {threshold}) | {high_critical} |")
    lines.append(f"| 🟡 MEDIUM | {sev_counts['MEDIUM']} |")
    lines.append(f"| 🟢 LOW / clean | {sev_counts['LOW']} |")
    if errors:
        lines.append(f"| ⚠️ Scan errors | {len(errors)} |")
    lines.append("")

    if scanned or errors:
        lines.append("### Skills evaluadas por peligrosidad")
        lines.append("")
        lines.append("| Skill | Estado | Score | Severity | Issues | Hallazgo breve |")
        lines.append("|-------|--------|-------|----------|--------|----------------|")
        ordered_results = sorted(
            results,
            key=lambda r: (
                1 if r.get("status") != "ok" else 0,
                -int(r.get("score", 0)) if r.get("status") == "ok" else 0,
                str(r.get("name") or r.get("path") or ""),
            ),
        )
        for r in ordered_results:
            if r.get("status") == "ok":
                issues = r.get("issues", [])
                top_brief = "—"
                if issues:
                    top_brief = _issue_brief(issues[0], r["path"].rstrip("/"))
                score = int(r.get("score", 0))
                score_display = f"{score}/100"
                if score > threshold:
                    score_display = f"**{score_display}**"
                severity = f"{_severity_emoji(r['severity'])} {r['severity']}"
                issues_count = str(len(issues))
                state = "ok"
            else:
                score_display = "—"
                severity = "ERROR"
                issues_count = "—"
                state = "error"
                top_brief = f"{r['path']} — {r.get('error', 'unknown error')}"
                if len(top_brief) > 120:
                    top_brief = top_brief[:117].rstrip() + "..."
            lines.append(
                f"| `{r.get('name') or r.get('path')}` | {state} | {score_display} | "
                f"{severity} | {issues_count} | {top_brief} |"
            )
        lines.append("")

    if not flagged and not errors:
        lines.append("No HIGH/CRITICAL findings. ✅")
        lines.append("")

    lines.append("---")
    lines.append(
        "_Generated by SkillSpector. Score bands: 0-20 LOW, 21-50 MEDIUM, "
        "51-80 HIGH, 81-100 CRITICAL._"
    )

    text = "\n".join(lines)
    if len(text) > MAX_COMMENT_CHARS:
        text = text[: MAX_COMMENT_CHARS - 200] + "\n\n_...report truncated (too long)._"
    return text


def _write_output(name: str, value: str) -> None:
    """Append a key=value pair to $GITHUB_OUTPUT (no-op if unset)."""
    out_path = os.environ.get("GITHUB_OUTPUT")
    if not out_path:
        return
    with open(out_path, "a", encoding="utf-8") as fh:
        if "\n" in value:
            fh.write(f"{name}<<__EOF__\n{value}\n__EOF__\n")
        else:
            fh.write(f"{name}={value}\n")


def write_json_results(results: list[dict], output_path: str | None) -> None:
    """Write stable scores and findings for catalog automation and UI consumption."""
    if not output_path:
        return
    server_url = os.environ.get("GITHUB_SERVER_URL", "").rstrip("/")
    repository = os.environ.get("GITHUB_REPOSITORY", "").strip("/")
    code_scanning_url = (
        f"{server_url}/{repository}/security/code-scanning?query=tool%3ASkillSpector"
        if server_url and repository
        else None
    )
    skills = []
    used_ids: set[str] = set()
    for result in results:
        skill_path = str(result.get("path") or "").replace("\\", "/").rstrip("/")
        skill_id = Path(skill_path).name
        if not skill_id or skill_id in used_ids:
            raise ValueError(f"Duplicate or invalid skill id in results: {skill_id!r}")
        used_ids.add(skill_id)
        item = {
            "skillId": skill_id,
            "path": skill_path,
            "name": result.get("name"),
            "status": result.get("status"),
        }
        if result.get("status") == "ok":
            findings = _public_findings(result)
            severity_counts: dict[str, int] = {}
            for finding in findings:
                severity = finding["severity"]
                severity_counts[severity] = severity_counts.get(severity, 0) + 1
            risk_score = int(result.get("score", 0))
            item.update(
                {
                    "riskScore": risk_score,
                    "catalogScore": 100 - risk_score,
                    "severity": result.get("severity"),
                    "findingCount": len(findings),
                    "findingsBySeverity": severity_counts,
                    "findings": findings,
                }
            )
        else:
            item["error"] = result.get("error") or "unknown error"
        skills.append(item)

    destination = Path(output_path)
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(
        json.dumps(
            {
                "version": 2,
                "scanner": "SkillSpector",
                "codeScanningCategory": "skillspector-full",
                "codeScanningUrl": code_scanning_url,
                "skills": skills,
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )


def _public_findings(result: dict) -> list[dict]:
    """Return stable, deduplicated findings suitable for the public catalog."""
    skill_path = str(result.get("path") or "").replace("\\", "/").rstrip("/")
    findings: list[dict] = []
    seen: set[tuple[str, str, int, int, str]] = set()

    for issue in result.get("issues", []):
        rule_id = _issue_rule_id(issue)
        path = _issue_uri(issue, skill_path)
        start_line = _issue_line(issue, "start_line", "startLine", "line")
        end_line = _issue_line(issue, "end_line", "endLine")
        message = _message_text(issue)
        dedupe_key = (rule_id, path, start_line or 0, end_line or 0, message)
        if dedupe_key in seen:
            continue
        seen.add(dedupe_key)

        metadata = _rule_metadata(rule_id, issue)
        severity = str(
            issue.get("severity")
            or RULE_CATALOG.get(rule_id, {}).get("severity")
            or "LOW"
        ).upper()
        finding = {
            "ruleId": rule_id,
            "title": metadata["name"],
            "severity": severity,
            "description": metadata["fullDescription"]["text"],
            "message": message,
            "path": path,
        }
        if start_line:
            finding["startLine"] = start_line
        if end_line:
            finding["endLine"] = end_line
        findings.append(finding)

    return findings


def main() -> int:
    parser = argparse.ArgumentParser(description="Batch SkillSpector scanner.")
    scope = parser.add_mutually_exclusive_group(required=True)
    scope.add_argument("--all", action="store_true", help="Scan every skill dir.")
    scope.add_argument(
        "--changed", action="store_true", help="Scan only skills changed vs --base-ref."
    )
    parser.add_argument("--base-ref", default="origin/main", help="Base ref for --changed.")
    parser.add_argument(
        "--root",
        type=Path,
        default=SKILLS_ROOT,
        help="Repo-relative root in which skill directories are discovered.",
    )
    parser.add_argument("--threshold", type=int, default=DEFAULT_THRESHOLD)
    parser.add_argument(
        "--fail-on-risk",
        action="store_true",
        help="Set output failed=true (and exit 1) if any skill exceeds threshold.",
    )
    parser.add_argument("--output-md", default="skillspector-report.md")
    parser.add_argument("--output-sarif", default="skillspector.sarif")
    parser.add_argument(
        "--output-json",
        help="Write per-skill scores and findings for downstream automation.",
    )
    parser.add_argument(
        "--dry-run", action="store_true", help="List discovered skills without scanning."
    )
    args = parser.parse_args()

    if args.changed:
        skills = discover_changed_skills(args.base_ref, args.root)
    else:
        skills = discover_all_skills(args.root)

    print(f"Discovered {len(skills)} skill director{'y' if len(skills) == 1 else 'ies'}.")

    if args.dry_run:
        for s in skills:
            print(f"  {s}")
        return 0

    if not skills:
        # Nothing to scan is a pass.
        Path(args.output_md).write_text(
            f"{COMMENT_MARKER}\n## ✅ SkillSpector Security Scan\n\n"
            "No skill components were changed in this PR.\n",
            encoding="utf-8",
        )
        Path(args.output_sarif).write_text(json.dumps(_aggregate_sarif([]), indent=2))
        write_json_results([], args.output_json)
        _write_output("scanned", "0")
        _write_output("high_critical_count", "0")
        _write_output("errors", "0")
        _write_output("failed", "false")
        return 0

    results: list[dict] = []
    for idx, skill in enumerate(skills, 1):
        print(f"[{idx}/{len(skills)}] scanning {skill}")
        results.append(scan_skill(skill))

    scanned = [r for r in results if r.get("status") == "ok"]
    errors = [r for r in results if r.get("status") == "error"]
    flagged = [r for r in scanned if r["score"] > args.threshold]

    markdown = build_markdown(results, args.threshold)
    Path(args.output_md).write_text(markdown, encoding="utf-8")
    Path(args.output_sarif).write_text(
        json.dumps(_aggregate_sarif(results), indent=2), encoding="utf-8"
    )
    write_json_results(results, args.output_json)

    print(
        f"Scanned={len(scanned)} flagged={len(flagged)} errors={len(errors)} "
        f"(threshold={args.threshold})"
    )

    failed = bool(flagged) and args.fail_on_risk
    _write_output("scanned", str(len(scanned)))
    _write_output("high_critical_count", str(len(flagged)))
    _write_output("errors", str(len(errors)))
    _write_output("failed", "true" if failed else "false")

    if failed:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
