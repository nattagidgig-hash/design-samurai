# Contributing

## Layout

```
skills/<name>/SKILL.md          instructions (English) + Thai examples, under 300 lines
skills/<name>/references/*.md   depth loaded on demand
skills/<name>/assets/           files the agent copies into user projects
shared/samurai-rules.md         rules injected into every SKILL.md
scripts/                        tokens.py, sync.py, lint.py, grade.py
evals/evals.json                regression prompts per skill
.claude/skills, .agents/skills  generated mirrors (do not edit)
```

## Adding a skill

1. Create `skills/<name>-pro/SKILL.md` with frontmatter `name`, `description` (English, at least two quoted Thai trigger phrases, max 1024 characters) and `metadata`.
2. Add the empty markers `<!-- samurai-rules:start -->` and `<!-- samurai-rules:end -->` after the opening paragraph.
3. Follow the section order of existing skills: principles or defaults, workflow, output format, checklist, Thai example, handoff.
4. Add at least one case to `evals/evals.json`.
5. Run `python3 scripts/sync.py && python3 scripts/lint.py`.

## Changing tokens

Edit `skills/design-system-pro/assets/tokens/*.tokens.json`, then `python3 scripts/tokens.py build`. The build fails if any required contrast pair drops below its WCAG target; add new pairs to `PAIRS` in `scripts/tokens.py` when you add tokens that carry text or meaning.

## Writing standard

- Instructions to the agent in English imperatives; examples of output in Thai.
- Support factual claims with evidence. Explain design recommendations and check accessibility requirements against the applicable standard.
- Follow the pack source checks in scripts/lint.py. Generated UI follows the brief, brand and shared rules.

Use [the rendered website benchmark](evals/web-benchmark.md) for paired evaluations. Use scripts/grade.py for the existing text regression cases.
