# AGENTS.md - Design Samurai

Instructions for any coding or design agent working in this repository (Claude Code, Codex, Cursor, Copilot, Gemini CLI / Antigravity, Hermes).

Design Samurai is an Agent Skills pack (agentskills.io standard). Tagline: One Skill. One Cut. One Ship.

## Skills

Source of truth: `skills/<name>/SKILL.md`, with depth in `skills/<name>/references/` and files in `skills/<name>/assets/`. `.claude/skills/` and `.agents/skills/` are generated mirrors; never edit them directly.

| Skill | Job |
| --- | --- |
| `design-system-pro` | Tokens (DTCG), modes, naming, core components, Thai typography, governance. Start here |
| `ui-component-pro` | Component specs: size, states, tokens per part, keyboard, ARIA |
| `ux-teardown-pro` | Evidence-based critique with severity and three fix levels |
| `microcopy-pro` | UI copy in Thai and English, three versions and a test plan |
| `motion-ux-pro` | Motion specs with tokens, reduced motion and code |
| `designer-to-code-pro` | Next.js + Tailwind v4 + shadcn/ui from designs; AI tool prompts; Figma MCP |
| `accessibility-pro` | WCAG 2.2 AA audits and fixes |
| `ai-ux-pro` | AI features: chat, copilot, agents, streaming, citations, approvals |
| `layout-pro` | Grids, breakpoints, container queries, fluid type |
| `dataviz-pro` | Chart choice, data colors, KPI cards, dashboards |
| `i18n-theme-pro` | TH/EN language and Light/Dark switching for existing sites, any stack, with kit and tests |
| `ux-research-pro` | Research plans, screeners, interview and usability scripts, surveys, synthesis |

If your tool does not load skills natively, say: "Use skill design-system-pro from skills/design-system-pro/SKILL.md" and give the task.

## Rules for answers

The shared rules in `shared/samurai-rules.md` apply to every skill. Use the brief, brand, accessibility requirements and project conventions before Samurai defaults. Support factual claims with evidence and explain design judgments. Name collaborating skills. Answer in Thai when the user writes Thai, keeping technical names in English. Pack source files still follow the repository lint rules.

## Rules for changing this repo

- Edit `shared/samurai-rules.md` for rules that apply to all skills, then run `python3 scripts/sync.py`. Never edit the block between `samurai-rules:start` and `samurai-rules:end` inside a SKILL.md by hand.
- Edit token values only in `skills/design-system-pro/assets/tokens/*.tokens.json`, then run `python3 scripts/tokens.py build`. Generated files say so in their header.
- Keep each SKILL.md under 300 lines; move detail to `references/`.
- Frontmatter stays in English and includes at least two quoted Thai trigger phrases in `description`.
- Before committing: `python3 scripts/tokens.py check-generated && python3 scripts/sync.py --check && python3 scripts/lint.py`.
