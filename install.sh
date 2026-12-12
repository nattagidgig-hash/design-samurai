#!/usr/bin/env bash
# Design Samurai installer - copies skills/* (single source of truth) into agent skill folders.
#
#   ./install.sh                 install globally for every supported agent
#   ./install.sh --project DIR   also install into DIR/.claude/skills and DIR/.agents/skills
#   ./install.sh --only claude   install for one agent: claude | codex | gemini | hermes
#   ./install.sh --uninstall     remove Design Samurai skills from the same locations
#   ./install.sh --dry-run       print what would happen
set -euo pipefail

SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/skills" && pwd)"
PROJECT=""
ONLY=""
UNINSTALL=0
DRY=0

while [[ $# -gt 0 ]]; do
  case "$1" in
    --project) PROJECT="${2:?--project needs a directory}"; shift 2 ;;
    --only) ONLY="${2:?--only needs an agent name}"; shift 2 ;;
    --uninstall) UNINSTALL=1; shift ;;
    --dry-run) DRY=1; shift ;;
    -h|--help) sed -n '2,9p' "$0"; exit 0 ;;
    *) echo "Unknown option: $1" >&2; exit 2 ;;
  esac
done

declare -A TARGETS=(
  [claude]="$HOME/.claude/skills"
  [codex]="$HOME/.agents/skills"
  [gemini]="$HOME/.gemini/antigravity/skills"
  [hermes]="$HOME/.hermes/skills"
)

dests=()
if [[ -n "$ONLY" ]]; then
  [[ -n "${TARGETS[$ONLY]:-}" ]] || { echo "Unknown agent: $ONLY (use claude, codex, gemini, hermes)" >&2; exit 2; }
  dests+=("${TARGETS[$ONLY]}")
else
  for k in claude codex gemini hermes; do dests+=("${TARGETS[$k]}"); done
fi
if [[ -n "$PROJECT" ]]; then
  PROJECT="$(cd "$PROJECT" && pwd)"
  dests+=("$PROJECT/.claude/skills" "$PROJECT/.agents/skills")
fi

run() { if [[ $DRY -eq 1 ]]; then echo "  [dry-run] $*"; else "$@"; fi; }

echo "Design Samurai - One Skill. One Cut. One Ship."
echo "Source: $SRC"
count=0
for dest in "${dests[@]}"; do
  echo "-> $dest"
  run mkdir -p "$dest"
  for dir in "$SRC"/*/; do
    name="$(basename "$dir")"
    [[ -f "$dir/SKILL.md" ]] || continue
    target="$dest/$name"
    # Remove first so repeated installs replace the folder instead of nesting a copy inside it.
    if [[ -e "$target" ]]; then run rm -rf "$target"; fi
    if [[ $UNINSTALL -eq 0 ]]; then
      run cp -R "${dir%/}" "$target"
    fi
    count=$((count + 1))
  done
done

if [[ $UNINSTALL -eq 1 ]]; then
  echo "Removed $count skill folders."
else
  echo "Installed $count skill folders. Restart your agent, then try: /design-system-pro (Codex: \$design-system-pro)"
fi
