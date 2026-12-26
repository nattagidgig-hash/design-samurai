#!/usr/bin/env python3
"""Grade a saved agent answer against evals/evals.json.

  python3 scripts/grade.py <skill> <case-id> answer.md

Automated: required text, forbidden patterns (emoji, hype words), hex in specs (when forbid_hex).
Manual: prints the 'expect' list for a reviewer to tick.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
HEX = re.compile(r"(?<![\w&])#(?:[0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})\b")


def main():
    if len(sys.argv) != 4:
        print(__doc__)
        return 2
    sys.stdout.reconfigure(errors="replace")  # quoted answer lines may not fit a Windows code page
    skill, case_id, answer_path = sys.argv[1:]
    data = json.loads((ROOT / "evals/evals.json").read_text(encoding="utf-8"))
    cases = {c["id"]: c for c in data["skills"].get(skill, [])}
    if case_id not in cases:
        print(f"Unknown case {case_id} for {skill}. Known: {', '.join(cases) or 'none'}")
        return 2
    case = cases[case_id]
    answer = pathlib.Path(answer_path).read_text(encoding="utf-8")
    failures = []
    for needle in case.get("require_text", []):
        if needle.lower() not in answer.lower():
            failures.append(f"missing required text: {needle}")
    for pattern in data["global_checks"]["forbid_regex"]:
        if re.search(pattern, answer, re.M):
            failures.append(f"forbidden pattern found: {pattern}")
    if case.get("forbid_hex"):
        for line in answer.splitlines():
            # hex is allowed only in table rows that also name the semantic token (token definition tables)
            if HEX.search(line) and not (line.lstrip().startswith("|") and re.search(r"`?color-[a-z]", line)):
                failures.append(f"hex outside token table: {line.strip()[:80]}")
    print(f"Case {case_id}: {case['prompt']}")
    if failures:
        print("Automated checks FAILED")
        for f in failures:
            print("  - " + f)
    else:
        print("Automated checks passed")
    print("Review manually:")
    for e in case.get("expect", []):
        print("  [ ] " + e)
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
