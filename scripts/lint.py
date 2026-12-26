#!/usr/bin/env python3
"""Lint the skill pack against its own rules.

  python3 scripts/lint.py

Checks
  1. Frontmatter: name matches folder, kebab-case, description 1-1024 chars with at least 2 quoted Thai trigger phrases.
  2. SKILL.md length <= 300 lines (depth belongs in references/).
  3. No hex color values in any SKILL.md, except on example input lines ("Input ...").
  4. No emoji anywhere in skills/, shared/, README.md, AGENTS.md.
  5. Every references/ or assets/ path mentioned in a SKILL.md exists.
  6. Every skill named in a Handoff section exists.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
MAX_LINES = 300
HEX = re.compile(r"(?<![\w&])#(?:[0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})\b")
THAI_QUOTED = re.compile(r'"[^"]*[฀-๿][^"]*"')
EMOJI = re.compile(
    "[\U0001F000-\U0001FAFF\U00002600-\U000027BF\U00002B00-\U00002BFF\U0001F1E6-\U0001F1FF️‍⌀-⏿]"
)
SKILL_REF = re.compile(r"\b([a-z0-9]+(?:-[a-z0-9]+)*-pro)\b")
PATH_REF = re.compile(r"`((?:references|assets)/[\w./-]+)`")


def frontmatter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None
    fields = {}
    for line in m.group(1).splitlines():
        if re.match(r"^[a-z][\w-]*:", line):
            k, _, v = line.partition(":")
            fields[k.strip()] = v.strip()
    return fields


def main():
    errors = []
    skill_dirs = sorted(p for p in SKILLS.iterdir() if p.is_dir())
    names = {d.name for d in skill_dirs}

    for d in skill_dirs:
        f = d / "SKILL.md"
        rel = f.relative_to(ROOT)
        if not f.exists():
            errors.append(f"{d.relative_to(ROOT)}: missing SKILL.md")
            continue
        text = f.read_text(encoding="utf-8")
        fm = frontmatter(text)
        if fm is None:
            errors.append(f"{rel}: missing frontmatter")
            continue
        if fm.get("name") != d.name:
            errors.append(f"{rel}: name '{fm.get('name')}' does not match folder '{d.name}'")
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", fm.get("name", "")):
            errors.append(f"{rel}: name must be kebab-case")
        desc = fm.get("description", "")
        if not 1 <= len(desc) <= 1024:
            errors.append(f"{rel}: description length {len(desc)} (must be 1-1024)")
        if len(THAI_QUOTED.findall(desc)) < 2:
            errors.append(f"{rel}: description needs at least 2 quoted Thai trigger phrases")

        lines = text.splitlines()
        if len(lines) > MAX_LINES:
            errors.append(f"{rel}: {len(lines)} lines (max {MAX_LINES}); move detail to references/")
        for i, line in enumerate(lines, 1):
            if HEX.search(line) and not line.lstrip().startswith("Input"):
                errors.append(f"{rel}:{i}: hex value in SKILL.md, use a token name")
        for ref in PATH_REF.findall(text):
            if not (d / ref).exists():
                errors.append(f"{rel}: referenced file '{ref}' does not exist")
        handoff = text.split("## Handoff", 1)[1] if "## Handoff" in text else ""
        for ref in SKILL_REF.findall(handoff):
            if ref not in names:
                errors.append(f"{rel}: handoff to unknown skill '{ref}'")

    scan = [p for p in SKILLS.rglob("*") if p.is_file() and p.suffix in {".md", ".css", ".json"}]
    scan += [ROOT / "README.md", ROOT / "AGENTS.md"] + list((ROOT / "shared").glob("*.md"))
    for p in scan:
        if not p.exists():
            continue
        for i, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
            if EMOJI.search(line):
                errors.append(f"{p.relative_to(ROOT)}:{i}: emoji or pictograph found")

    if errors:
        print(f"Lint FAILED ({len(errors)})")
        print("\n".join("  " + e for e in errors))
        return 1
    print(f"Lint passed: {len(skill_dirs)} skills")
    return 0


if __name__ == "__main__":
    sys.exit(main())
