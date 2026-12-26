# Changelog

## Unreleased

### Added
- `i18n-theme-pro`: language (TH/EN, extensible) and Light/Dark switching for existing sites in any stack. Ships a tested vanilla JS kit (head init without theme flash, runtime, switchers, token CSS), a dictionary checker, Playwright acceptance tests for 4 states x 6 widths plus storage-blocked, JavaScript-off and file:// export cases, recipes for Astro, Next.js, Vue and Svelte, and a reusable Thai brief. CI builds the demo and runs the tests.
- `scripts/sync.py` skips `dist`, `node_modules` and `test-results` when mirroring.
- `ux-research-pro`: method selection by question, behavioral screeners, PDPA consent, kreng jai mitigations for Thai sessions, interview and usability scripts, SUS and SEQ, survey sample sizes, synthesis and a one-page report.

- Added rendered website Visual QA to ux-teardown-pro and linked it from the frontend delivery workflow.
- Added four paired website benchmarks and a human rubric with separate automated results.
- Added a layout reference for choosing radius, hierarchy, scroll direction, media playback and CTA treatment, with a link from the frontend delivery workflow.

### Fixed
- `scripts/` read and write files as UTF-8, so `sync.py`, `lint.py`, `tokens.py` and `grade.py` run on Windows with a non-UTF-8 code page (for example Thai `cp874`) without `PYTHONUTF8=1`.
- Compiled Python files are no longer tracked.

### Changed
- Shared rules distinguish accessibility requirements and factual evidence from brand-aware design recommendations.

## 2.0.0 - 2026-12-12

### Added
- MIT license (`LICENSE`) and `license: MIT` in every skill frontmatter.
- Four skills: `accessibility-pro` (WCAG 2.2 AA), `ai-ux-pro` (AI features and agents), `layout-pro` (responsive and container queries), `dataviz-pro` (charts and dashboards).
- Default token set in W3C DTCG 2025.10 format: primitives, semantic Light and Dark, base scales.
- `tokens.css` for Tailwind CSS v4 with a shadcn/ui variable bridge.
- Thai typography guide, Thai UX writing guide, WCAG 2.2 checklist, motion code reference, component spec library, AI pattern specs, layout patterns.
- `scripts/tokens.py` (build + contrast check), `scripts/sync.py` (shared rules + mirrors), `scripts/lint.py`, `scripts/grade.py`, `evals/evals.json`, GitHub Actions CI.
- Thai trigger phrases in every skill description; `CLAUDE.md` importing `AGENTS.md`.

### Changed
- All six original skills rewritten around tokens, with depth moved to `references/` (each SKILL.md is now under 160 lines).
- Shared rules (language, anti-slop writing, hard rules) live in `shared/samurai-rules.md` and are injected into every skill.
- Line height for Thai: 1.7 body, 1.45 headings and buttons. Thai UI text minimum 14px.
- Target size guidance aligned with WCAG 2.2 SC 2.5.8 (24px minimum) plus platform guidance (44pt iOS, 48dp Android).
- Motion examples use the `motion` package (`motion/react`) and CSS-first techniques (@starting-style, View Transitions, scroll-driven animations).

### Fixed
- Chart palette failed color vision deficiency: under deuteranopia `color-data-1` and `-4` were CIEDE2000 2.5 apart (Light) and 1.2 (Dark). Replaced with a searched palette (worst pair 13.2 or more under every simulation, hues matched across modes); `tokens.py` now enforces CIEDE2000 10 under protanopia, deuteranopia and tritanopia.
- Eval run 2026-12-14 (14 cases, results in `evals/results/`): Dark `color-bg-disabled` collided with `color-bg-surface`; Thai minimum text size added to shared rules; naming migration step added; grader false positives fixed. `tokens.py` now rejects colliding state tokens; `design-system-pro/scripts/contrast.py` added.
- Default tokens that failed WCAG AA: white text on the Dark primary fill (3.68:1), `color-icon-muted` (2.54:1), input border (1.47:1), status colors used as text (3.19-3.3:1). All required pairs now pass in both modes.
- Component specs and examples no longer contain raw hex values, which contradicted the pack's own rule.
- `install.sh` nested a second copy inside each skill folder on reinstall and hid errors with `|| true`. It now replaces folders cleanly and supports `--only`, `--project`, `--uninstall`, `--dry-run`.

## 1.0.0

- Initial release: six skills.
