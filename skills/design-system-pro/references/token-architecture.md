# Token Architecture, Figma Variables and Delivery

## Files in this skill

| File | Format | Contents |
| --- | --- | --- |
| `assets/tokens/primitives.tokens.json` | DTCG 2025.10 | Color ramps. The only place raw color values are defined |
| `assets/tokens/semantic.light.tokens.json` | DTCG | Semantic colors as aliases, Light mode |
| `assets/tokens/semantic.dark.tokens.json` | DTCG | Same names, Dark mode |
| `assets/tokens/base.tokens.json` | DTCG | Space, radius, type, line height, motion, shadow, breakpoints |
| `assets/tokens.css` | CSS | Tailwind v4 `@theme inline` + shadcn/ui bridge, generated |
| `references/token-tables.md` | Markdown | Every value plus contrast proof, generated |

DTCG basics the user will meet:
- A token is an object with `$value` and `$type`. Groups are plain objects.
- Aliases use curly braces: `"$value": "{color.blue.600}"`.
- Colors are objects in the 2025.10 format: `{ "colorSpace": "srgb", "components": [0.145, 0.388, 0.922], "hex": "#2563EB" }`. Tools that only read hex strings use the `hex` field.
- Dimensions are `{ "value": 16, "unit": "px" }`; durations `{ "value": 200, "unit": "ms" }`; easing `cubicBezier` arrays.
- Modes are separate files that share names (`semantic.light`, `semantic.dark`). Merge primitives + base + one semantic file per build target.

## Figma Variables setup

| Collection | Modes | Contents | Publish |
| --- | --- | --- | --- |
| Primitives | 1 (Value) | Color ramps, raw space and radius values | Hidden from publishing, so designers cannot pick raw values |
| Semantic | Light, Dark (+ High contrast, + Brand B if needed) | Aliases to Primitives | Published |
| Component (optional) | inherits | Only divergent component tokens | Published |

- Name Figma variables with slashes so they group: `color/bg/fill/hover`. The code name stays `color-bg-fill-hover`; set it in the variable's Code syntax field (Web: `var(--ds-color-bg-fill-hover)`).
- Set scopes: fill tokens scoped to Frame and Shape fill, text tokens to Text fill, border tokens to Stroke, space tokens to Gap and Padding, radius to Corner radius. Scoping is what stops a designer from putting a text color on a background.
- Spacing and radius are Number variables bound to auto layout gap, padding and corner radius.
- Typography: text styles that reference variables for font size, line height and weight. Create separate Thai styles (`Body / M / TH`) with line height 1.7 instead of overriding per layer.
- Import and export: Tokens Studio for Figma reads and writes DTCG JSON and syncs with Git. Keep Git as the source of truth; Figma is a consumer.

## Multi-brand and extra modes

- Brand: add a Brand mode to Semantic, or a separate Brand collection above Semantic if brands also differ in radius and type. Each brand supplies its own primitive ramp; semantic names never change.
- High contrast: a third mode that raises `color-text-muted` to `color-text`, makes `color-border` equal `color-border-input`, and widens the focus ring to 3px. In CSS, also respect `@media (prefers-contrast: more)` and `@media (forced-colors: active)`; in forced colors, use `outline` (not box-shadow) for focus so the system color shows.
- Density: a Compact mode that maps control heights one size down (L -> M) for data-heavy screens. Keep touch targets at 24px minimum (WCAG 2.5.8) even in Compact.

## Wide gamut and OKLCH

- Ship sRGB hex as the baseline. If the brand wants Display P3, add the P3 value in CSS behind `@media (color-gamut: p3)` or use `oklch()` with the sRGB value as the fallback declaration above it.
- Generate ramps in OKLCH (equal lightness steps look even to the eye), then convert to sRGB hex for the token file and re-run the contrast check. Never trust a ramp generator's contrast claim without checking.

## Build pipeline

1. Edit JSON in `assets/tokens/`.
2. `python3 scripts/tokens.py build` regenerates CSS and tables and fails if any required pair drops below its WCAG target.
3. Platform outputs beyond CSS (iOS, Android, Flutter): Style Dictionary v4+ reads DTCG directly; configure one platform per output and one source set per mode.
4. CI runs `python3 scripts/tokens.py check-generated` so generated files can never drift from the JSON.

## Governance

| Change | Requirement | Approver |
| --- | --- | --- |
| New semantic token | Job, Light + Dark values, a passing contrast pair, 2 real usages | System owner |
| New primitive step | Needed by a semantic token that cannot use an existing step | System owner |
| New component | Used on 3+ screens and not achievable with props of an existing one | Design + engineering lead |
| Rename | Old name kept as alias for one release, listed in the changelog, then removed | System owner |
| Deprecation | Marked in Figma description and code comments with the replacement name | System owner |

Monthly audit: count detached instances, unknown hex values in code (`grep -E '#[0-9A-Fa-f]{6}'` outside token files), and components with fewer than 3 usages.

## Reference systems - take one principle each

| System | Study it for |
| --- | --- |
| GitHub Primer | Functional color naming (fg, bg, border) with modes |
| Shopify Polaris | Semantic token families and Figma scoping discipline |
| Atlassian Design System | Elevation tokens and surface hierarchy in Dark mode |
| IBM Carbon | Layering model (layer-01, -02) for nested surfaces |
| Material 3 | Tonal palettes and role-based color derived from one seed |
| Radix Colors | 12-step scales where each step has a defined job |
| GOV.UK Design System | Plain-language patterns and accessibility evidence per component |

Copy the principle, not the pixels. Name the reference and what you took from it.
