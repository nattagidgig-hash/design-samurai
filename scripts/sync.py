#!/usr/bin/env python3
"""Keep every skill in step with shared/samurai-rules.md and mirror skills/ into agent folders.

  python3 scripts/sync.py          # write: inject shared rules, refresh .claude/skills and .agents/skills
  python3 scripts/sync.py --check  # verify only; exit 1 if anything is out of date
"""
import filecmp
import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
MIRRORS = [ROOT / ".claude/skills", ROOT / ".agents/skills"]
RULES = (ROOT / "shared/samurai-rules.md").read_text(encoding="utf-8").strip()
BLOCK = re.compile(r"<!-- samurai-rules:start -->.*?<!-- samurai-rules:end -->", re.S)
INJECTED = f"<!-- samurai-rules:start -->\n{RULES}\n<!-- samurai-rules:end -->"


# Build output and installs inside skill assets (e.g. the i18n-theme-pro demo) are never mirrored.
IGNORE = ["dist", "node_modules", "test-results", ".DS_Store"]


def dirs_equal(a: pathlib.Path, b: pathlib.Path) -> bool:
    if not b.exists():
        return False
    cmp = filecmp.dircmp(a, b, ignore=IGNORE)
    if cmp.left_only or cmp.right_only or cmp.diff_files or cmp.funny_files:
        return False
    _, mismatch, errors = filecmp.cmpfiles(a, b, cmp.common_files, shallow=False)
    if mismatch or errors:
        return False
    return all(dirs_equal(a / d, b / d) for d in cmp.common_dirs)


def main() -> int:
    check = "--check" in sys.argv
    problems = []
    skill_dirs = sorted(p for p in SKILLS.iterdir() if (p / "SKILL.md").exists())

    for d in skill_dirs:
        f = d / "SKILL.md"
        text = f.read_text(encoding="utf-8")
        if not BLOCK.search(text):
            problems.append(f"{f.relative_to(ROOT)}: missing samurai-rules markers")
            continue
        updated = BLOCK.sub(lambda _: INJECTED, text)
        if updated != text:
            if check:
                problems.append(f"{f.relative_to(ROOT)}: shared rules block is stale")
            else:
                f.write_text(updated, encoding="utf-8")

    names = {d.name for d in skill_dirs}
    for mirror in MIRRORS:
        for d in skill_dirs:
            target = mirror / d.name
            if not dirs_equal(d, target):
                if check:
                    problems.append(f"{target.relative_to(ROOT)}: differs from skills/{d.name}")
                else:
                    if target.exists():
                        shutil.rmtree(target)
                    shutil.copytree(d, target, ignore=shutil.ignore_patterns(*IGNORE))
        if mirror.exists():
            for extra in mirror.iterdir():
                if extra.is_dir() and extra.name not in names:
                    if check:
                        problems.append(f"{extra.relative_to(ROOT)}: no matching skill in skills/")
                    else:
                        shutil.rmtree(extra)

    if problems:
        print("Sync check FAILED" if check else "Sync problems")
        print("\n".join("  " + p for p in problems))
        if check:
            print("Run: python3 scripts/sync.py")
        return 1
    print(f"{'Verified' if check else 'Synced'} {len(skill_dirs)} skills into {len(MIRRORS)} mirrors")
    return 0


if __name__ == "__main__":
    sys.exit(main())
