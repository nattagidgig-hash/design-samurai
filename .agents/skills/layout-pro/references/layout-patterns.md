# Layout Patterns - Code Sketches

## Page shell with sidebar (app)

```css
.shell {
  display: grid;
  grid-template-columns: 1fr;
  min-height: 100dvh;
}
@media (min-width: 1024px) {
  .shell { grid-template-columns: 264px 1fr; }
}
.main { container-type: inline-size; padding-inline: 16px; }
@media (min-width: 640px) { .main { padding-inline: 24px; } }
@media (min-width: 1024px) { .main { padding-inline: 32px; } }
```

Tailwind v4: `grid min-h-dvh grid-cols-1 lg:grid-cols-[264px_1fr]`, main `@container px-4 sm:px-6 lg:px-8`.

## Centered content column with full-bleed sections

```css
.content-grid {
  --gutter: clamp(16px, 4vw, 32px);
  --max: 1200px;
  display: grid;
  grid-template-columns:
    [full-start] minmax(var(--gutter), 1fr)
    [content-start] min(100% - 2 * var(--gutter), var(--max)) [content-end]
    minmax(var(--gutter), 1fr) [full-end];
}
.content-grid > * { grid-column: content; }
.content-grid > .full-bleed { grid-column: full; }
.prose { max-width: 65ch; }
```

## Auto-fit card grid (no breakpoints)

```css
.cards {
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
}
```

`min(280px, 100%)` prevents overflow on screens narrower than 280px plus padding.

## Component with container queries

```css
.kpi { container-type: inline-size; }
.kpi__body { display: grid; gap: 8px; }
.kpi__spark { display: none; }
@container (min-width: 220px) {
  .kpi__body { grid-template-columns: 1fr auto; align-items: end; }
  .kpi__spark { display: block; }
}
```

Tailwind v4: parent `@container`, children `@min-[220px]:grid-cols-[1fr_auto]` and `hidden @min-[220px]:block`.

## Sticky header without hiding focus

```css
.header { position: sticky; top: 0; z-index: 20; }
html { scroll-padding-top: 72px; } /* header height + 8px, keeps focused and anchored elements visible (WCAG 2.4.11) */
```

## Mobile bottom action bar

```css
.action-bar {
  position: sticky;
  bottom: 0;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: var(--ds-color-bg-surface);
  border-top: 1px solid var(--ds-color-border);
}
```

Requires `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`. Never disable zoom (`user-scalable=no` fails WCAG 1.4.4).

## Fluid type scale

| Role | clamp() | Range |
| --- | --- | --- |
| Display | `clamp(2.25rem, 1.6rem + 2.8vw, 3.75rem)` | 36 -> 60 |
| H1 | `clamp(1.875rem, 1.4rem + 2vw, 3rem)` | 30 -> 48 |
| H2 | `clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)` | 24 -> 36 |
| H3 | `clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)` | 20 -> 24 |
| Body | `1rem` fixed | 16 |

## Section spacing

```css
.section { padding-block: clamp(48px, 6vw, 96px); }
.stack > * + * { margin-block-start: var(--stack-space, 16px); }
```

Prefer `gap` on flex and grid over margins between siblings.

## Dense data layouts

- Dashboards: 12-column grid, 16-24 gutter, cards snap to 3, 4, 6, 8 or 12 columns. Rows align to a shared baseline height (for example multiples of 120px) so charts line up.
- Tables wider than the container scroll inside their own wrapper (`overflow-x: auto` with `tabindex="0"`, `role="region"` and an `aria-label`) so the page itself never scrolls horizontally.
- Split views (list + detail): side by side from 1024px; under that, detail becomes its own route with a back button, not a modal.

## Logical properties (RTL-ready)

Use `margin-inline-start`, `padding-inline`, `inset-inline-end`, `border-inline-start` instead of left/right. Tailwind v4: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`. Icons that imply direction (arrows, chevrons) flip under `[dir="rtl"]`; others (play, check) do not.
