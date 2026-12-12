# WCAG 2.2 AA Working Checklist

Grouped by where the problem is usually fixed. "D" = verifiable in design files, "C" = needs code or a live build.

## Perceivable

| SC | Name | Mode | What to check |
| --- | --- | --- | --- |
| 1.1.1 | Non-text content | D/C | Alt for meaningful images; `alt=""` for decorative; icon buttons have names; charts have a text summary or table |
| 1.2.2 / 1.2.5 | Captions, audio description | C | Prerecorded video has captions (Thai captions for Thai audio); description track or transcript when visuals carry information |
| 1.3.1 | Info and relationships | C | Headings, lists, tables, labels, fieldsets expressed in markup, not only visually |
| 1.3.2 | Meaningful sequence | C | DOM order matches visual reading order, especially in CSS grid reordering |
| 1.3.4 | Orientation | C | Works in portrait and landscape |
| 1.3.5 | Identify input purpose | C | `autocomplete` on personal data fields |
| 1.4.1 | Use of color | D | Second cue for every color-coded meaning; links in body text underlined |
| 1.4.3 | Contrast (minimum) | D | 4.5:1 text, 3:1 large text (24px, or 18.66px bold); placeholder text counts if it conveys information |
| 1.4.4 | Resize text | C | 200% zoom without loss of content or function |
| 1.4.10 | Reflow | C | 320 CSS px width (400% zoom on 1280) with no horizontal scroll except data tables, maps, code |
| 1.4.11 | Non-text contrast | D | 3:1 for input borders, toggle tracks, icons that convey meaning, focus indicators, chart elements |
| 1.4.12 | Text spacing | C | No clipping or overlap with increased spacing; Thai at line height 1.7 already passes the 1.5 requirement |
| 1.4.13 | Content on hover or focus | C | Tooltips dismissable (Escape), hoverable, persistent until dismissed |

## Operable

| SC | Name | Mode | What to check |
| --- | --- | --- | --- |
| 2.1.1 | Keyboard | C | All actions with keyboard; custom widgets follow APG key patterns |
| 2.1.2 | No keyboard trap | C | Focus can always leave (except modal dialogs, which close with Escape) |
| 2.1.4 | Character key shortcuts | C | Single-key shortcuts can be turned off or remapped |
| 2.2.1 | Timing adjustable | C | Session timeouts warn and allow extension; toasts with actions do not vanish before use |
| 2.2.2 | Pause, stop, hide | D/C | Carousels and auto-animations over 5s have controls |
| 2.3.1 | Three flashes | D | No flashing over 3 per second |
| 2.4.1 | Bypass blocks | C | Skip link to `main`, or landmarks |
| 2.4.2 | Page titled | C | Unique `<title>` per page, updated on client-side navigation |
| 2.4.3 | Focus order | C | Logical; focus moves into dialogs and returns to the trigger |
| 2.4.4 | Link purpose | D/C | Link text meaningful in context; no repeated "อ่านต่อ" without context (add visually hidden text) |
| 2.4.6 | Headings and labels | D | Descriptive |
| 2.4.7 | Focus visible | D/C | Visible indicator on every focusable element |
| 2.4.11 | Focus not obscured (minimum) | C | Focused element not fully hidden by sticky or overlay content; use `scroll-padding-top` for sticky headers |
| 2.5.1 | Pointer gestures | D | Multi-finger or path gestures have single-pointer alternatives |
| 2.5.2 | Pointer cancellation | C | Actions fire on up-event, not down |
| 2.5.3 | Label in name | C | Accessible name starts with or contains the visible label text |
| 2.5.4 | Motion actuation | C | Shake-to-undo etc. has a button alternative and can be disabled |
| 2.5.7 | Dragging movements | D/C | Reorder, sliders, maps have click or keyboard alternatives |
| 2.5.8 | Target size (minimum) | D | 24 x 24 px or spacing so a 24px circle around each target does not overlap another |

## Understandable

| SC | Name | Mode | What to check |
| --- | --- | --- | --- |
| 3.1.1 / 3.1.2 | Language of page / parts | C | `lang="th"`; English phrases marked `lang="en"` so screen readers pronounce them |
| 3.2.1 / 3.2.2 | On focus / on input | C | No context change just from focusing or selecting (auto-submit on select is a failure) |
| 3.2.3 / 3.2.4 | Consistent navigation / identification | D | Same order and names across pages |
| 3.2.6 | Consistent help | D | Help link, chat or contact in the same relative place on each page |
| 3.3.1 | Error identification | D/C | Error described in text |
| 3.3.2 | Labels or instructions | D | Visible labels; format hints before input |
| 3.3.3 | Error suggestion | D | Says how to fix |
| 3.3.4 | Error prevention (legal, financial, data) | D | Review step, confirm, or undo |
| 3.3.7 | Redundant entry | D | Do not ask again for data already given in the same process |
| 3.3.8 | Accessible authentication (minimum) | D/C | No memory or puzzle test without alternative; paste and password managers allowed; OTP fields accept paste |

## Robust

| SC | Name | Mode | What to check |
| --- | --- | --- | --- |
| 4.1.2 | Name, role, value | C | Custom controls expose role and state (`aria-expanded`, `aria-checked`, `aria-selected`) |
| 4.1.3 | Status messages | C | `role="status"` (polite) or `role="alert"` (assertive, errors only) for dynamic updates |

## ARIA rules of thumb

1. Native HTML first. `<button>`, `<a href>`, `<input type="checkbox">`, `<dialog>`, `<details>` need no ARIA.
2. Never put `role="button"` on a `div` when a `<button>` would do; if you must, add `tabindex="0"` and Enter + Space handlers.
3. `aria-label` overrides visible text; it must contain the visible label (2.5.3).
4. `aria-hidden="true"` never on a focusable element.
5. Live regions must exist in the DOM before content is inserted into them.

## Screen readers and Thai

| Platform | Reader | Thai notes |
| --- | --- | --- |
| iOS | VoiceOver | Thai voice built in; mixed Thai-English reads well when `lang` is set |
| Android | TalkBack | Uses the device TTS engine; Thai requires a Thai voice installed (Google TTS includes Thai) |
| Windows | NVDA | Free; Thai via eSpeak NG or Windows OneCore Thai voice; word navigation in Thai relies on dictionary segmentation |
| macOS | VoiceOver | Thai voice (Kanya) available in system settings |

Test phrases: a price ("฿1,250"), a date in พ.ศ., an abbreviation (ก.ม., ธ.ค.) and a brand name in Latin. Abbreviations often read letter by letter; provide the full word in an `aria-label` only if comprehension fails, and keep the visible label in the name.

## Figma annotation kit (handoff)

Annotate per screen: heading levels, landmarks, reading and focus order numbers, accessible names for icon buttons, alt text for images, live region behavior for dynamic content, keyboard interactions for custom widgets, and error message placement.
