# Eval run 2026-12-14

Method: one fresh subagent per case (Claude Opus 5.5, Claude Code), prompt sent as a plain user message with no skill named, so triggering was tested too. Answers graded with `scripts/grade.py` plus manual review of each case's `expect` list.

| Case | Skill triggered | Automated | Manual review | Lines |
| --- | --- | --- | --- | --- |
| dsp-1 | design-system-pro | pass | pass: audit first, numeric ratios, Thai line height | 169 |
| dsp-2 | design-system-pro | pass | partial: no migration or alias plan for renames | 92 |
| dsp-3 | design-system-pro | pass | pass: hidden primitives, scopes, brand modes | 144 |
| uic-1 | ui-component-pro | pass (after grader fix) | pass: L full width, hit areas, aria-busy | 64 |
| uic-2 | ui-component-pro | fail: hex in a note line | pass, and it found a token defect (below) | 161 |
| uxt-1 | ux-teardown-pro | pass (after grader fix) | partial: proposed 13px Thai description text | 85 |
| mic-1 | microcopy-pro | pass | pass: character counts, guardrail metric | 64 |
| mic-2 | microcopy-pro | pass | pass | 90 |
| mot-1 | motion-ux-pro | pass | pass: exit shorter than enter, focus handling | 189 |
| d2c-1 | designer-to-code-pro | pass | pass: plan before code, Intl.NumberFormat | 280 |
| a11y-1 | accessibility-pro | pass | pass: captcha as blocker, paste allowed (3.3.8) | 96 |
| ai-1 | ai-ux-pro | pass | pass: approval with preview, acceptance and edit metrics | 134 |
| lay-1 | layout-pro | pass | pass | 121 |
| viz-1 | dataviz-pro | pass | pass: sorted horizontal bar, cites Cleveland and McGill | 55 |
| uxr-1 | ux-research-pro | pass | pass: Go / No-go rule, goal tasks, SUS skipped under 12 people | 101 |
| uxr-2 | ux-research-pro | pass | pass: n of 6, flags P1 praise as kreng jai, severity 4 for hidden fee | 37 |

Triggering: 16/16 picked the correct skill without being told (uxr-1 and uxr-2 added after `ux-research-pro` shipped). 15/16 opened the skill's `references/` files.
No hype words, greetings or emoji in any answer.

## Defects found and fixed in this commit

1. Token: Dark `color-bg-disabled` equalled `color-bg-surface` (both gray.800), so a disabled input looked enabled. Now gray.850; `tokens.py` fails the build if state tokens collide.
2. Shared rules had no Thai minimum size, so a teardown proposed 13px Thai text. Rule added: 14px minimum for Thai UI text, 16px body.
3. design-system-pro naming step did not require a migration plan. Added.
4. Grader false positives: token tables with hex rows, and "Sev" as a severity header.
5. design-system-pro now ships `scripts/contrast.py`, because outside the repo the agent had to write its own contrast script.

## Not yet tested

Codex, Cursor and Gemini CLI; smaller models; multi-turn follow-ups; cases with real screenshots.
