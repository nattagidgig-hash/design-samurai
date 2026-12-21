# Theme: Light and Dark that keep the brand

## Mechanism

- `<html data-theme="light|dark">` is the single switch. CSS selects on it; the Samurai `tokens.css` already defines `[data-theme="dark"]` (and `.dark` for shadcn/ui and Tailwind's `dark:` variant).
- `color-scheme: light|dark` is set with it, so scrollbars, form controls and the browser's default canvas match.
- `<meta name="theme-color">` follows the page background (`data-theme-color-var="--ds-color-bg"`), so the mobile browser bar matches.
- Order of precedence: saved choice -> `prefers-color-scheme` -> Light. Until the user chooses, the page follows OS changes live.

## No flash of the wrong theme

The init script must run before the first paint:

1. Inline (not `src`, not `type="module"`, not `defer`), the first script in `<head>`, before stylesheets.
2. It reads storage inside `try`, falls back to `matchMedia`, sets `data-theme`, `color-scheme` and the `.js` class. About 0.6 KB.
3. Framework notes: Astro `<script is:inline>`; Next.js App Router a `<script dangerouslySetInnerHTML>` in `<head>` of the root layout with `suppressHydrationWarning` on `<html>`; Vue and Svelte in `index.html`.
4. Verify: Dark saved, throttle CPU 4x in DevTools, reload, and watch the first frame. The test suite checks the attribute; the visual check is manual once.

Switching itself is instant: the runtime adds `.theme-switching`, which disables transitions for one frame, so colors do not animate at different speeds. Nothing animates, so `prefers-reduced-motion` needs no special case for the switch; the switcher's own hover transitions run only under `prefers-reduced-motion: no-preference`.

## Element checklist

Every item below must take its colors from a semantic token, in both themes.

| Element | Token (Samurai names) | Dark-mode note |
| --- | --- | --- |
| Page background | `color-bg` | Not pure black; dark slate keeps depth and reduces halation on Thai text |
| Section band | `color-bg-subtle` | Darker than `color-bg` in Dark, so bands still separate |
| Card, surface | `color-bg-surface` | Lighter than the page: elevation is lightness in Dark |
| Raised (menu, dialog) | `color-bg-surface-raised` | Lighter again |
| Text primary | `color-text` | Off-white, 4.5:1 or more on every surface |
| Text secondary | `color-text-muted` | Check on surface-raised too, not only on bg |
| Border, divider | `color-border` | Decorative; inputs use `color-border-input` at 3:1 |
| Primary button | `color-bg-fill` + `color-text-on-fill` | Brand hue lightened; text flips to dark |
| Secondary button | `color-bg-fill-secondary` | |
| Input | `color-bg-surface` + `color-border-input` | Placeholder `color-text-muted` |
| Navigation, header | `color-bg` + `color-border` | Sticky header needs its own background |
| Footer | `color-bg-subtle` or `color-bg` | |
| Icons | `color-icon`, `color-icon-muted` | 3:1 minimum |
| Shadows | Project shadow tokens | Dark: lower opacity, rely on surface lightness and a 1 px border |
| Hover, Active | `*-hover`, `*-active` | Must differ from the base in both themes (Samurai `DISTINCT` check) |
| Focus | `color-border-focus` | 2 px ring, 3:1 against the adjacent background |
| Disabled | `color-bg-disabled`, `color-text-disabled` | Must not equal surface (it did once; now checked) |
| Error, Success | `color-text-error`, `color-bg-error`, `color-text-success` | Tinted backgrounds, light text in Dark |
| Links | `color-text-link` | Underline stays, color alone is not enough |
| Charts | `color-data-1..6` | Same hue per series in both modes |

## Designing the dark palette for a brand

1. Keep the brand hue; change lightness and saturation. A saturated brand blue at Light-mode lightness vibrates on dark slate, so step it 1-2 shades lighter for fills and text links.
2. Surfaces: neutral or slightly tinted toward the brand hue (2-4% saturation). Warm brands (coffee, wood) look wrong on cold blue-grey; tint the neutrals warm.
3. Verify every text and UI pair with `python3 skills/design-system-pro/scripts/contrast.py FG BG` or the project's token check.
4. If the brand has a logo variant for dark backgrounds, render both images and show one with `[data-theme="dark"] .logo--light { display: none }` and the reverse. `<picture>` with `media="(prefers-color-scheme: dark)"` follows the OS, not the user's choice, so it is wrong here. If no variant exists, keep the original logo on a surface where it keeps its contrast; never generate a variant by inverting.
5. Photos stay untouched. If a photo is very bright on a dark page, a 1 px `color-border` or a slight overlay on decorative images only is acceptable; product photos never change.

## Forbidden

- `filter: invert()` or `hue-rotate()` on the page or any container (the test suite checks computed filters).
- Inverting images, logos, maps or embedded media.
- Hard-coded colors in components; every color is a variable.
- A separate dark stylesheet that duplicates selectors; one set of components, two token sets.

## Storage

- Keys: `site-theme` (`light` or `dark`), `site-lang`. Never store `system`; absence means follow the OS.
- Every access is inside `try`: Safari private mode, blocked third-party storage in iframes, and some file:// contexts throw. The page keeps working with in-memory state for the session.
- Prefix the keys with the project name if several sites share an origin (for example a staging domain).
