# Component Specs - Core Library

Sizes assume Size M unless stated. Tokens are semantic names from design-system-pro. Keyboard and ARIA follow the WAI-ARIA Authoring Practices Guide (APG); prefer the native HTML element whenever one exists, since it brings the behavior for free.

## Input (text, email, number, password)

| Part | Spec |
| --- | --- |
| Height | S 32, M 40, L 48 |
| Padding X | 12 (S), 12 (M), 16 (L) |
| Radius | `radius-md` |
| Font | 16px on mobile web always (smaller makes iOS Safari zoom on focus), 14px allowed on desktop |
| Border | `color-border-input` 1px (3:1). Focus: `color-border-focus` 2px ring. Error: `color-border-error` + `color-bg-error` optional |
| Label | Always visible, above the field, `color-text` 14/500. Placeholder is an example, never the label |
| Helper | Below, `color-text-muted` 14/400, linked with `aria-describedby` |
| Error | Replaces helper, `color-text-error` + `circle-alert` icon 16px; `aria-invalid="true"`; message linked by `aria-describedby` |

- Validate on blur, re-validate on input after the first error. Never validate an empty required field while the user is still typing in it.
- Use the right `type`, `inputmode` and `autocomplete` (`email`, `tel`, `one-time-code`, `postal-code`). They cut typing on mobile and satisfy WCAG 1.3.5.
- Password: show/hide toggle as a real button with `aria-pressed`; allow paste (WCAG 3.3.8 forbids blocking password managers).
- Do not ask for the same data twice in one flow (WCAG 3.3.7); prefill or offer "Same as shipping address".

## Select, Combobox

- Fewer than 7 options and space available: radio group. 7-15: native `<select>`. More than 15 or needs search: combobox with filtering (APG Combobox pattern).
- Combobox keyboard: Down opens and moves, Enter selects, Escape closes and restores, typing filters. `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`.
- Show the selected value in the trigger, never only a placeholder after selection.

## Checkbox, Radio, Switch

| Control | Visual | Target | Use |
| --- | --- | --- | --- |
| Checkbox | 18px box, `radius-xs`, check icon 14px | Whole row including label | Multi-select, or a single opt-in that applies on submit |
| Radio | 18px circle, 8px dot | Whole row | One choice from 2-6 visible options |
| Switch | 40 x 24 track, 20px thumb | 44px row | Setting that applies immediately, no Save button |

- Border uses `color-border-input`; checked fill `color-bg-fill`, mark `color-icon-on-fill`.
- Switch: `role="switch"` + `aria-checked`. Label states what On means ("Email notifications"), not "On/Off". If the change needs Save, it is a checkbox.
- Indeterminate checkbox for "select all" with partial selection: `aria-checked="mixed"`.

## Card

- Surface `color-bg-surface`, border `color-border` 1px, radius `radius-lg` (12) or `radius-xl` (16), padding 16 (mobile) / 20-24 (desktop).
- Elevation only when it floats above content (drag, hover lift on desktop). Static cards use border, not shadow.
- Whole-card click: one real link inside (the title) with a stretched pseudo-element, not a `div onClick`. Secondary actions inside the card stay separately focusable.
- Media 16:9 or 4:3, fixed `aspect-ratio`, `object-fit: cover`, defined fallback when the image fails.

## Badge, Tag, Chip

| Type | Height | Font | Radius | Interactive |
| --- | --- | --- | --- | --- |
| Badge (status) | 20-24 | 12 Latin / 14 Thai, 500 | `radius-full` or `radius-sm` | No |
| Tag (removable) | 28 | 14 | `radius-sm` | Remove button with `aria-label="Remove {name}"` |
| Filter chip | 32 | 14 | `radius-full` | Toggle, `aria-pressed` |

Status badges use `color-bg-{status}` + `color-text-{status}` plus an icon or text that carries the meaning without color (WCAG 1.4.1).

## Dialog (modal), Sheet

- Width: 400 (confirm), 560 (form), 720 (complex). Max height 85vh with internal scroll on the body, header and footer fixed.
- Surface `color-bg-surface-raised`, radius `radius-xl`, padding 24, scrim `color-bg-overlay`.
- Use native `<dialog>` with `showModal()`: focus moves inside, background becomes inert, Escape closes. Return focus to the trigger on close.
- Initial focus: the first field, or the least destructive button in a confirm dialog.
- Mobile: becomes a bottom sheet with a visible close button; drag-to-dismiss is an extra, never the only way to close (WCAG 2.5.7).
- Never stack dialogs. A dialog that opens another dialog is a flow; make it a page.

## Toast, Banner, Inline alert

| Type | Lifetime | Placement | Use |
| --- | --- | --- | --- |
| Toast | 5s, paused on hover and focus; persistent if it has an action | Bottom center (mobile), bottom right (desktop) | Confirmation of a completed action |
| Banner | Until dismissed or resolved | Top of the page or section | System state: offline, trial ending |
| Inline alert | Until resolved | Next to the cause | Errors the user must fix |

- Toast container: `role="status"` (polite). Errors use inline alerts, not toasts, because toasts disappear before screen reader and slow readers finish.
- Toast with Undo: 8-10s minimum, and the Undo must also be reachable by keyboard (WCAG 2.2.1).

## Tabs, Segmented control

- Tabs switch views of the same object; segmented controls switch a mode or filter. Neither navigates to another page (use links).
- Height 40 (M), indicator 2px `color-bg-fill`, selected label `color-text` 600, others `color-text-muted` 500.
- APG Tabs: Left/Right move focus, Home/End jump, Tab leaves the tablist. `role="tablist"`, `role="tab"` with `aria-selected`, `role="tabpanel"` with `aria-labelledby`.
- Thai labels need 20-40% more width: allow horizontal scroll with fade edges, never shrink the font.

## Tooltip, Popover, Menu

- Tooltip: supplementary text only, 12-14px, max width 240, delay 300ms on hover, immediate on focus, dismissable with Escape and hoverable (WCAG 1.4.13). Never put actions or essential info in a tooltip; touch devices cannot reach it.
- Icon-only buttons need an accessible name (`aria-label`) whether or not a tooltip exists.
- Popover: interactive content, closes on Escape and outside click, returns focus to the trigger. The HTML `popover` attribute gives light dismiss and top-layer for free.
- Menu: APG Menu Button pattern, arrow keys move, Enter activates, first letter jumps. Destructive items at the bottom, separated, in `color-text-error`.

## Table, Data grid

- Row height: 40 (compact), 48 (default), 56 (comfortable). Numbers right-aligned with `tabular-nums`; text left-aligned; headers align with their data.
- Sticky header, sticky first column on horizontal scroll. Zebra rows or row dividers, not both.
- Sortable header is a button inside `<th>` with `aria-sort`. Row selection uses checkboxes in the first column.
- Mobile: keep the table and scroll horizontally with a pinned first column, or switch to a card list when rows have fewer than 5 key fields.

## Empty, Loading, Error states (every data component)

| State | Spec |
| --- | --- |
| Loading under 300ms | Show nothing new (avoids flash) |
| Loading 300ms-10s | Skeleton matching final layout |
| Loading over 10s | Progress with text and cancel |
| Empty (first use) | Icon 40-48px `color-icon-muted`, title, one sentence on what appears here, one Primary action |
| Empty (no results) | Show the query, why nothing matched, one fix ("Clear filters") |
| Error | What failed, why if known, retry action; keep the user's input |
