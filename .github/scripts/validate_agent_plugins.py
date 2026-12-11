#!/usr/bin/env python3
"""Validate every local plugin against Agent Plugins v1.0.0 repository rules."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from jsonschema import Draft202012Validator

PLUGIN_SCHEMA_ID = "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"
MCP_SCHEMA_ID = "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json"
PLUGIN_NAME_RE = re.compile(r"^(?!.*(?:--|\.\.))[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$")
NAMESPACE_RE = re.compile(
    r"^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$"
)
SEMVER_RE = re.compile(
    r"^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)"
    r"(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?"
    r"(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$"
)
SECRET_PATTERNS = {
    "private key": re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----"),
    "GitHub token": re.compile(r"\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,})\b"),
    "AWS access key": re.compile(r"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b"),
}
CONTROL_DISCOVERY = "Descubrimiento del plugin"
CONTROL_MANIFEST = "Manifest y esquema de `plugin.json`"
CONTROL_METADATA = "Nombre, versión y namespaces"
CONTROL_SKILLS = "Estructura de `skills/`"
CONTROL_MCP_SCHEMA = "Esquema de `mcp.json`"
CONTROL_MCP_SEMANTICS = "Semántica y seguridad MCP"
CONTROL_CONTAINMENT = "Contención de rutas y enlaces simbólicos"
CONTROL_SECRETS = "Ausencia de secretos fuera de `skills/`"
CONTROL_MARKETPLACE = "Coherencia con el marketplace"
PLUGIN_CONTROLS = (
    CONTROL_DISCOVERY,
    CONTROL_MANIFEST,
    CONTROL_METADATA,
    CONTROL_SKILLS,
    CONTROL_MCP_SCHEMA,
    CONTROL_MCP_SEMANTICS,
    CONTROL_CONTAINMENT,
    CONTROL_SECRETS,
    CONTROL_MARKETPLACE,
)
CONTROL_DETAILS = {
    CONTROL_DISCOVERY: (
        "Que `plugins/` exista, contenga al menos un plugin y solo tenga directorios "
        "hijos inmediatos regulares, sin enlaces simbólicos."
    ),
    CONTROL_MANIFEST: (
        "Que exista un `plugin.json` regular, sea JSON válido y cumpla completamente "
        "el esquema oficial Agent Plugins 1.0.0."
    ),
    CONTROL_METADATA: (
        "Que el nombre respete el formato permitido, la versión use Semantic Versioning "
        "y los namespaces de extensiones empleen dominio inverso válido."
    ),
    CONTROL_SKILLS: (
        "Que `skills/`, si existe, sea un directorio regular y cada hijo inmediato sea "
        "un directorio no simbólico con un archivo regular `SKILL.md`."
    ),
    CONTROL_MCP_SCHEMA: (
        "Que `mcp.json`, si existe, sea un archivo regular, contenga JSON válido y cumpla "
        "el esquema oficial Agent Plugins 1.0.0."
    ),
    CONTROL_MCP_SEMANTICS: (
        "Que los servidores MCP usen transportes válidos, comandos ejecutables seguros, "
        "marcadores `PLUGIN_*` solo donde se expanden, HTTPS remoto y URL sin credenciales."
    ),
    CONTROL_CONTAINMENT: (
        "Que todos los enlaces simbólicos sean resolubles y sus destinos permanezcan dentro "
        "de la raíz física del plugin."
    ),
    CONTROL_SECRETS: (
        "Que los archivos fuera de `skills/` no contengan patrones de claves privadas, "
        "tokens de GitHub o claves de acceso de AWS."
    ),
    CONTROL_MARKETPLACE: (
        "Que cada plugin local esté publicado una sola vez en el marketplace y que su fuente, "
        "nombre y versión coincidan con `plugin.json`."
    ),
}


@dataclass(frozen=True)
class Finding:
    severity: str
    plugin: str
    location: str
    message: str
    control: str


@dataclass(frozen=True)
class ReviewedPlugin:
    key: str
    name: str
    directory: str
    skills: tuple[str, ...]
    has_mcp: bool
    extensions: tuple[str, ...]


class Report:
    def __init__(self) -> None:
        self.findings: list[Finding] = []
        self.reviewed_plugins: list[ReviewedPlugin] = []
        self.plugins = 0
        self.skills = 0
        self.mcp_servers = 0

    def error(self, plugin: str, location: Path | str, message: str, control: str) -> None:
        self.findings.append(Finding("ERROR", plugin, str(location).replace("\\", "/"), message, control))

    def warning(self, plugin: str, location: Path | str, message: str, control: str) -> None:
        self.findings.append(Finding("WARNING", plugin, str(location).replace("\\", "/"), message, control))

    def reviewed(self, plugin: ReviewedPlugin) -> None:
        self.reviewed_plugins.append(plugin)

    @property
    def errors(self) -> int:
        return sum(item.severity == "ERROR" for item in self.findings)

    @property
    def warnings(self) -> int:
        return sum(item.severity == "WARNING" for item in self.findings)


def load_json(path: Path, report: Report, plugin: str, control: str) -> Any | None:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        report.error(plugin, path, "El archivo obligatorio no existe.", control)
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        report.error(plugin, path, f"JSON no válido: {exc}", control)
    return None


def load_schema(path: Path, expected_id: str) -> dict[str, Any]:
    try:
        schema = json.loads(path.read_text(encoding="utf-8"))
        Draft202012Validator.check_schema(schema)
        if schema.get("$id") != expected_id:
            raise SystemExit(f"El esquema {path} no tiene el identificador esperado {expected_id}.")
        return schema
    except (OSError, json.JSONDecodeError) as exc:
        raise SystemExit(f"No se pudo cargar el esquema {path}: {exc}") from exc


def relative(path: Path, repository_root: Path) -> Path:
    try:
        return path.relative_to(repository_root)
    except ValueError:
        return path


def validate_schema(
    document: Any,
    schema: dict[str, Any],
    path: Path,
    plugin: str,
    report: Report,
    repository_root: Path,
    control: str,
) -> None:
    validator = Draft202012Validator(schema)
    for error in sorted(
        validator.iter_errors(document),
        key=lambda item: tuple(str(part) for part in item.absolute_path),
    ):
        field = ".".join(str(part) for part in error.absolute_path)
        suffix = f" ({field})" if field else ""
        report.error(
            plugin,
            relative(path, repository_root),
            f"Incumple el esquema{suffix}: {error.message}",
            control,
        )


def validate_skill_structure(skill_dir: Path, plugin: str, report: Report, repository_root: Path) -> None:
    report.skills += 1
    skill_file = skill_dir / "SKILL.md"
    location = relative(skill_file, repository_root)
    if not skill_file.is_file() or skill_file.is_symlink():
        report.error(
            plugin,
            location,
            "Cada hijo inmediato de skills/ debe contener un archivo regular SKILL.md.",
            CONTROL_SKILLS,
        )


def validate_stdio_server(
    server_name: str, server: dict[str, Any], plugin_dir: Path, plugin: str, location: Path, report: Report
) -> None:
    command = server.get("command")
    if isinstance(command, str):
        if re.search(r"[;&|`\r\n]", command) or any(char.isspace() for char in command):
            report.error(plugin, location, f"MCP '{server_name}': command debe ser un único token ejecutable.", CONTROL_MCP_SEMANTICS)
        if (command.startswith(".") or "/" in command or "\\" in command) and not command.startswith("./"):
            report.error(plugin, location, f"MCP '{server_name}': un ejecutable incluido debe comenzar por './'.", CONTROL_MCP_SEMANTICS)
        if command.startswith("./"):
            executable = (plugin_dir / command[2:]).resolve(strict=False)
            if not executable.is_relative_to(plugin_dir.resolve()) or not executable.is_file():
                report.error(plugin, location, f"MCP '{server_name}': no existe el ejecutable '{command}' dentro del plugin.", CONTROL_MCP_SEMANTICS)
    validate_mcp_placeholders(server_name, server, plugin, location, report)


def validate_mcp_placeholders(
    server_name: str, server: dict[str, Any], plugin: str, location: Path, report: Report
) -> None:
    for field, value in server.items():
        if isinstance(value, dict):
            values = list(value.values())
        elif isinstance(value, list):
            values = value
        else:
            values = [value]
        has_marker = any(
            isinstance(item, str) and ("${PLUGIN_ROOT}" in item or "${PLUGIN_DATA}" in item)
            for item in values
        )
        if field not in {"args", "env", "cwd"} and has_marker:
            report.error(plugin, location, f"MCP '{server_name}': los marcadores PLUGIN_* no se expanden en '{field}'.", CONTROL_MCP_SEMANTICS)


def validate_remote_server(
    server_name: str, server: dict[str, Any], plugin: str, location: Path, report: Report
) -> None:
    url = server.get("url")
    if not isinstance(url, str):
        return
    parsed = urlparse(url)
    loopback = parsed.hostname in {"localhost", "127.0.0.1", "::1"}
    if not loopback and parsed.scheme.lower() != "https":
        report.error(plugin, location, f"MCP '{server_name}': las URL remotas deben usar HTTPS.", CONTROL_MCP_SEMANTICS)
    if parsed.username or parsed.password:
        report.error(plugin, location, f"MCP '{server_name}': la URL no puede incluir credenciales.", CONTROL_MCP_SEMANTICS)


def validate_mcp(
    plugin_dir: Path,
    plugin: str,
    schema: dict[str, Any],
    report: Report,
    repository_root: Path,
) -> None:
    path = plugin_dir / "mcp.json"
    if not path.exists():
        return
    if not path.is_file() or path.is_symlink():
        report.error(plugin, relative(path, repository_root), "mcp.json debe ser un archivo regular.", CONTROL_MCP_SCHEMA)
        return
    document = load_json(path, report, plugin, CONTROL_MCP_SCHEMA)
    if not isinstance(document, dict):
        return
    validate_schema(document, schema, path, plugin, report, repository_root, CONTROL_MCP_SCHEMA)

    servers = document.get("mcpServers")
    if not isinstance(servers, dict):
        return
    report.mcp_servers += len(servers)
    location = relative(path, repository_root)
    for server_name, server in servers.items():
        if not isinstance(server, dict):
            continue
        server_type = server.get("type")
        if server_type == "stdio":
            validate_stdio_server(server_name, server, plugin_dir, plugin, location, report)
        elif server_type in {"streamable-http", "sse"}:
            validate_remote_server(server_name, server, plugin, location, report)


def validate_containment(plugin_dir: Path, plugin: str, report: Report, repository_root: Path) -> None:
    plugin_root = plugin_dir.resolve()
    for path in plugin_dir.rglob("*"):
        if not path.is_symlink():
            continue
        try:
            target = path.resolve(strict=True)
        except OSError as exc:
            report.error(plugin, relative(path, repository_root), f"Enlace simbólico no resoluble: {exc}", CONTROL_CONTAINMENT)
            continue
        if not target.is_relative_to(plugin_root):
            report.error(plugin, relative(path, repository_root), "El enlace simbólico escapa de la raíz física del plugin.", CONTROL_CONTAINMENT)


def scan_for_secrets(plugin_dir: Path, plugin: str, report: Report, repository_root: Path) -> None:
    for path in plugin_dir.rglob("*"):
        if path.is_relative_to(plugin_dir / "skills"):
            continue
        if not path.is_file() or path.is_symlink() or path.stat().st_size > 2_000_000:
            continue
        try:
            text = path.read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError):
            continue
        for label, pattern in SECRET_PATTERNS.items():
            if pattern.search(text):
                report.error(plugin, relative(path, repository_root), f"Posible secreto incrustado detectado ({label}).", CONTROL_SECRETS)


def validate_manifest_metadata(
    document: dict[str, Any], manifest_path: Path, plugin: str, report: Report, repository_root: Path
) -> None:
    location = relative(manifest_path, repository_root)
    name = document.get("name")
    if isinstance(name, str) and not PLUGIN_NAME_RE.fullmatch(name):
        report.error(plugin, location, "El nombre del plugin incumple las reglas de Agent Plugins v1.0.0.", CONTROL_METADATA)
    version = document.get("version")
    if isinstance(version, str) and not SEMVER_RE.fullmatch(version):
        report.warning(plugin, location, f"La versión '{version}' no sigue Semantic Versioning.", CONTROL_METADATA)
    extensions = document.get("extensions", {})
    if not isinstance(extensions, dict):
        return
    for namespace in extensions:
        if not NAMESPACE_RE.fullmatch(namespace):
            report.error(plugin, location, f"El namespace de extensión '{namespace}' no usa dominio inverso válido.", CONTROL_METADATA)


def validate_skills_directory(
    plugin_dir: Path, plugin: str, report: Report, repository_root: Path
) -> None:
    skills_dir = plugin_dir / "skills"
    if not skills_dir.exists():
        return
    if not skills_dir.is_dir() or skills_dir.is_symlink():
        report.error(plugin, relative(skills_dir, repository_root), "skills debe ser un directorio regular.", CONTROL_SKILLS)
        return
    for child in sorted(skills_dir.iterdir()):
        if child.is_dir() and not child.is_symlink():
            validate_skill_structure(child, plugin, report, repository_root)
        else:
            report.error(plugin, relative(child, repository_root), "skills/ solo puede descubrir skills en directorios hijos inmediatos.", CONTROL_SKILLS)


def record_reviewed_plugin(
    plugin_dir: Path,
    document: dict[str, Any],
    report: Report,
    repository_root: Path,
) -> None:
    skills_dir = plugin_dir / "skills"
    skills = tuple(
        sorted(
            child.name
            for child in skills_dir.iterdir()
            if child.is_dir() and not child.is_symlink()
        )
    ) if skills_dir.is_dir() and not skills_dir.is_symlink() else ()
    extensions = document.get("extensions", {})
    extension_names = tuple(sorted(extensions)) if isinstance(extensions, dict) else ()
    report.reviewed(
        ReviewedPlugin(
            key=plugin_dir.name,
            name=str(document.get("name", plugin_dir.name)),
            directory=str(relative(plugin_dir, repository_root)).replace("\\", "/"),
            skills=skills,
            has_mcp=(plugin_dir / "mcp.json").is_file(),
            extensions=extension_names,
        )
    )


def validate_plugin(
    plugin_dir: Path,
    plugin_schema: dict[str, Any],
    mcp_schema: dict[str, Any],
    report: Report,
    repository_root: Path,
) -> dict[str, Any] | None:
    report.plugins += 1
    plugin = plugin_dir.name
    manifest_path = plugin_dir / "plugin.json"
    if not manifest_path.is_file() or manifest_path.is_symlink():
        report.error(plugin, relative(manifest_path, repository_root), "Debe existir un plugin.json regular en la raíz del plugin.", CONTROL_MANIFEST)
        return None

    document = load_json(manifest_path, report, plugin, CONTROL_MANIFEST)
    if not isinstance(document, dict):
        return None
    validate_schema(document, plugin_schema, manifest_path, plugin, report, repository_root, CONTROL_MANIFEST)
    validate_manifest_metadata(document, manifest_path, plugin, report, repository_root)
    validate_skills_directory(plugin_dir, plugin, report, repository_root)
    validate_mcp(plugin_dir, plugin, mcp_schema, report, repository_root)
    validate_containment(plugin_dir, plugin, report, repository_root)
    scan_for_secrets(plugin_dir, plugin, report, repository_root)
    record_reviewed_plugin(plugin_dir, document, report, repository_root)
    return document


def validate_marketplace_entry(
    entry: Any,
    index: int,
    names: set[str],
    manifests: dict[Path, dict[str, Any]],
    marketplace_location: Path,
    report: Report,
    repository_root: Path,
) -> Path | None:
    if not isinstance(entry, dict):
        report.error("repository", marketplace_location, f"La entrada plugins[{index}] debe ser un objeto.", CONTROL_MARKETPLACE)
        return None
    public_name = entry.get("name")
    if not isinstance(public_name, str) or not public_name:
        report.error("repository", marketplace_location, f"La entrada plugins[{index}] no tiene name válido.", CONTROL_MARKETPLACE)
    elif public_name in names:
        report.error(public_name, marketplace_location, f"El nombre de marketplace '{public_name}' está duplicado.", CONTROL_MARKETPLACE)
    else:
        names.add(public_name)

    source = entry.get("source")
    if not isinstance(source, str):
        return None
    source_path = (repository_root / source.removeprefix("./")).resolve(strict=False)
    if not source_path.is_relative_to(repository_root) or source_path not in manifests:
        report.error("repository", marketplace_location, f"La fuente local '{source}' no corresponde a un plugin validado.", CONTROL_MARKETPLACE)
        return None
    manifest = manifests[source_path]
    plugin = source_path.name
    if public_name != manifest.get("name"):
        report.error(plugin, marketplace_location, f"El nombre '{public_name}' no coincide con plugin.json ('{manifest.get('name')}').", CONTROL_MARKETPLACE)
    if entry.get("version") != manifest.get("version"):
        report.error(plugin, marketplace_location, f"La versión de '{public_name}' no coincide entre marketplace y plugin.json.", CONTROL_MARKETPLACE)
    return source_path


def validate_marketplace(
    marketplace_path: Path,
    manifests: dict[Path, dict[str, Any]],
    report: Report,
    repository_root: Path,
) -> None:
    if not marketplace_path.exists():
        report.warning("repository", relative(marketplace_path, repository_root), "No existe el marketplace canónico del repositorio.", CONTROL_MARKETPLACE)
        return
    marketplace = load_json(marketplace_path, report, "repository", CONTROL_MARKETPLACE)
    if not isinstance(marketplace, dict):
        return
    entries = marketplace.get("plugins")
    if not isinstance(entries, list):
        report.error("repository", relative(marketplace_path, repository_root), "El marketplace debe contener una lista plugins.", CONTROL_MARKETPLACE)
        return

    location = relative(marketplace_path, repository_root)
    local_sources: set[Path] = set()
    names: set[str] = set()
    for index, entry in enumerate(entries):
        source_path = validate_marketplace_entry(
            entry, index, names, manifests, location, report, repository_root
        )
        if source_path is not None:
            local_sources.add(source_path)

    for plugin_path, manifest in manifests.items():
        if plugin_path not in local_sources:
            report.error(manifest.get("name", plugin_path.name), location, "El plugin local no está publicado en el marketplace canónico.", CONTROL_MARKETPLACE)


def findings_for_plugin(report: Report, plugin: ReviewedPlugin) -> list[Finding]:
    plugin_ids = {plugin.key, plugin.name, "repository"}
    return [finding for finding in report.findings if finding.plugin in plugin_ids]


def status_for_findings(findings: list[Finding]) -> str:
    if any(finding.severity == "ERROR" for finding in findings):
        return "❌ No cumple"
    if any(finding.severity == "WARNING" for finding in findings):
        return "⚠️ Conforme con advertencias"
    return "✅ Conforme"


def control_status(report: Report, plugin: ReviewedPlugin, control: str) -> str:
    if not plugin.has_mcp and control in {CONTROL_MCP_SCHEMA, CONTROL_MCP_SEMANTICS}:
        return "✅ No aplica (`mcp.json` no presente)"
    findings = [
        finding
        for finding in findings_for_plugin(report, plugin)
        if finding.control == control
    ]
    if any(finding.severity == "ERROR" for finding in findings):
        return "❌ No cumple"
    if any(finding.severity == "WARNING" for finding in findings):
        return "⚠️ Advertencia"
    return "✅ Cumple"


def machine_status(findings: list[Finding]) -> str:
    if any(finding.severity == "ERROR" for finding in findings):
        return "non_compliant"
    if any(finding.severity == "WARNING" for finding in findings):
        return "compliant_with_warnings"
    return "compliant"


def machine_control_status(report: Report, plugin: ReviewedPlugin, control: str) -> str:
    if not plugin.has_mcp and control in {CONTROL_MCP_SCHEMA, CONTROL_MCP_SEMANTICS}:
        return "not_applicable"
    findings = [
        finding
        for finding in findings_for_plugin(report, plugin)
        if finding.control == control
    ]
    return machine_status(findings)


def write_json_report(path: Path, report: Report) -> None:
    generated_at = datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")
    plugins = []
    for reviewed in report.reviewed_plugins:
        findings = findings_for_plugin(report, reviewed)
        plugins.append(
            {
                "pluginId": reviewed.name,
                "directory": reviewed.directory,
                "status": machine_status(findings),
                "skills": list(reviewed.skills),
                "hasMcp": reviewed.has_mcp,
                "extensions": list(reviewed.extensions),
                "controls": [
                    {
                        "name": control,
                        "description": CONTROL_DETAILS[control],
                        "status": machine_control_status(report, reviewed, control),
                    }
                    for control in PLUGIN_CONTROLS
                ],
                "findings": [
                    {
                        "severity": finding.severity.lower(),
                        "location": finding.location,
                        "message": finding.message,
                        "control": finding.control,
                    }
                    for finding in findings
                ],
            }
        )
    document = {
        "schemaVersion": 1,
        "standard": "Agent Plugins v1.0.0",
        "generatedAt": generated_at,
        "summary": {
            "status": "non_compliant" if report.errors else "compliant",
            "plugins": report.plugins,
            "skills": report.skills,
            "mcpServers": report.mcp_servers,
            "errors": report.errors,
            "warnings": report.warnings,
        },
        "plugins": plugins,
    }
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def write_report(path: Path, report: Report) -> None:
    status = "✅ Conforme" if not report.errors else "❌ No conforme"
    lines = [
        "# Validación Agent Plugins v1.0.0",
        "",
        f"**Resultado:** {status}",
        "",
        "| Métrica | Total |",
        "| --- | ---: |",
        f"| Plugins revisados | {report.plugins} |",
        f"| Skills detectadas (solo estructura) | {report.skills} |",
        f"| Servidores MCP revisados | {report.mcp_servers} |",
        f"| Errores | {report.errors} |",
        f"| Advertencias | {report.warnings} |",
        "",
        "## Elementos revisados",
        "",
        "| Plugin | Estado | Directorio | `plugin.json` | Skills (solo estructura) | `mcp.json` | Extensiones |",
        "| --- | :---: | --- | :---: | --- | :---: | --- |",
    ]
    for reviewed in report.reviewed_plugins:
        skills = ", ".join(f"`{name}`" for name in reviewed.skills) or "Ninguna"
        extensions = ", ".join(f"`{name}`" for name in reviewed.extensions) or "Ninguna"
        mcp = "Presente" if reviewed.has_mcp else "No presente"
        plugin_status = status_for_findings(findings_for_plugin(report, reviewed))
        lines.append(
            f"| {reviewed.name} | {plugin_status} | `{reviewed.directory}` | Revisado | {skills} | {mcp} | {extensions} |"
        )
    lines.extend(["", "## Controles aplicados por plugin", ""])
    for reviewed in report.reviewed_plugins:
        lines.extend(
            [
                f"### {reviewed.name}",
                "",
                "| Control | Qué se comprueba | Resultado |",
                "| --- | --- | :---: |",
            ]
        )
        for control in PLUGIN_CONTROLS:
            lines.append(
                f"| {control} | {CONTROL_DETAILS[control]} | "
                f"{control_status(report, reviewed, control)} |"
            )
        lines.extend(
            [
                "| Contenido y frontmatter de `SKILL.md` | No se analiza el contenido, "
                "frontmatter ni instrucciones de las skills. | ℹ️ No inspeccionado por esta action |",
                "",
            ]
        )
    if report.findings:
        lines.extend(["## Hallazgos", "", "| Nivel | Plugin | Ubicación | Detalle |", "| --- | --- | --- | --- |"])
        for finding in report.findings:
            message = finding.message.replace("|", "\\|").replace("\n", " ")
            lines.append(f"| {finding.severity} | {finding.plugin} | `{finding.location}` | {message} |")
    else:
        lines.append("No se encontraron incumplimientos.")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def discover_plugins(plugins_root: Path, repository_root: Path, report: Report) -> list[Path]:
    if not plugins_root.is_dir():
        report.error("repository", relative(plugins_root, repository_root), "No existe el directorio raíz de plugins.", CONTROL_DISCOVERY)
        return []
    plugin_dirs = sorted(path for path in plugins_root.iterdir() if path.is_dir() and not path.is_symlink())
    for entry in plugins_root.iterdir():
        if not entry.is_dir() or entry.is_symlink():
            report.error("repository", relative(entry, repository_root), "plugins/ solo debe contener directorios de plugins regulares.", CONTROL_DISCOVERY)
    if not plugin_dirs:
        report.error("repository", relative(plugins_root, repository_root), "No se encontró ningún plugin para validar.", CONTROL_DISCOVERY)
    return plugin_dirs


def validate_all_plugins(
    plugin_dirs: list[Path],
    plugin_schema: dict[str, Any],
    mcp_schema: dict[str, Any],
    report: Report,
    repository_root: Path,
) -> dict[Path, dict[str, Any]]:
    manifests: dict[Path, dict[str, Any]] = {}
    for plugin_dir in plugin_dirs:
        manifest = validate_plugin(plugin_dir, plugin_schema, mcp_schema, report, repository_root)
        if manifest is not None:
            manifests[plugin_dir.resolve()] = manifest
    return manifests


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--plugins-root", type=Path, default=Path("plugins"))
    parser.add_argument("--plugin-schema", type=Path, required=True)
    parser.add_argument("--mcp-schema", type=Path, required=True)
    parser.add_argument("--marketplace", type=Path, default=Path(".github/plugin/marketplace.json"))
    parser.add_argument("--report", type=Path, default=Path("agent-plugins-validation.md"))
    parser.add_argument("--json-report", type=Path)
    args = parser.parse_args()

    repository_root = Path.cwd().resolve()
    plugins_root = args.plugins_root.resolve()
    report = Report()
    plugin_schema = load_schema(args.plugin_schema, PLUGIN_SCHEMA_ID)
    mcp_schema = load_schema(args.mcp_schema, MCP_SCHEMA_ID)
    plugin_dirs = discover_plugins(plugins_root, repository_root, report)
    manifests = validate_all_plugins(plugin_dirs, plugin_schema, mcp_schema, report, repository_root)
    validate_marketplace(args.marketplace, manifests, report, repository_root)
    write_report(args.report, report)
    if args.json_report:
        write_json_report(args.json_report, report)

    for finding in report.findings:
        command = "error" if finding.severity == "ERROR" else "warning"
        print(f"::{command} file={finding.location}::{finding.plugin}: {finding.message}")
    print(f"Validación terminada: {report.plugins} plugins, {report.errors} errores, {report.warnings} advertencias.")
    return 1 if report.errors else 0


if __name__ == "__main__":
    sys.exit(main())
