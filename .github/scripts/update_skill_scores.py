#!/usr/bin/env python3
"""Update catalog skill scores from compact SkillSpector scan results."""

from __future__ import annotations

import argparse
import json
from pathlib import Path


def catalog_score(risk_score: int) -> int:
    """Convert SkillSpector risk (higher is worse) to catalog score (higher is better)."""
    return 100 - risk_score


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Update resource-metadata.json with SkillSpector scores."
    )
    parser.add_argument("--results", type=Path, required=True)
    parser.add_argument("--metadata", type=Path, required=True)
    args = parser.parse_args()

    results = json.loads(args.results.read_text(encoding="utf-8-sig"))
    metadata = json.loads(args.metadata.read_text(encoding="utf-8-sig"))
    skill_metadata = metadata.get("skills", {})

    changed = 0
    missing: list[str] = []
    scan_errors: list[str] = []

    for result in results.get("skills", []):
        skill_path = str(result.get("path") or "").replace("\\", "/").removeprefix("./")
        if result.get("status") != "ok":
            scan_errors.append(skill_path or "unknown skill")
            continue
        if skill_path not in skill_metadata:
            missing.append(skill_path)
            continue

        risk_score = int(result.get("riskScore", 0))
        if not 0 <= risk_score <= 100:
            raise ValueError(f"Invalid SkillSpector risk score for {skill_path}: {risk_score}")

        values = {
            "score": catalog_score(risk_score),
            "securityRiskScore": risk_score,
            "scoreSource": "SkillSpector",
        }
        if any(skill_metadata[skill_path].get(key) != value for key, value in values.items()):
            skill_metadata[skill_path].update(values)
            changed += 1

    if scan_errors:
        raise RuntimeError(f"Refusing a partial update; scans failed for: {', '.join(scan_errors)}")
    if missing:
        raise KeyError(f"Skills missing from metadata catalog: {', '.join(missing)}")

    args.metadata.write_text(
        json.dumps(metadata, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Updated {changed} of {len(results.get('skills', []))} skill score(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())