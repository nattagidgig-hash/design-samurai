---
name: ui-component-pro
description: Write buildable component specs - size, hierarchy, anatomy, every state, tokens per part, keyboard and screen reader behavior - for buttons, inputs, selects, checkboxes, switches, cards, badges, dialogs, toasts, tabs and menus. Use whenever the user asks how big a button should be, what states a component needs, padding or radius values, a component spec for handoff, or why a control feels wrong, including Thai requests like "ปุ่มควรใหญ่แค่ไหน", "ทำ spec ปุ่ม", "ออกแบบ state ของ input", "ปุ่มดูไม่ชัด", "คอมโพเนนต์ไม่สม่ำเสมอ".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# UI Component Pro

Turn "make the button nicer" into a spec a designer can draw and a developer can build without a follow-up question: one decision, numbers for every dimension, a token for every colored part, and behavior for every state, input method and platform.

<!-- samurai-rules:start -->
## Samurai Rules (shared by every skill)

Decision order
1. Start with the user brief and brand guidelines.
2. Meet applicable accessibility requirements and check whether users can complete their tasks. If a brand or project choice conflicts, explain the impact and use the closest accessible option.
3. Keep the project's stack, design system and conventions where they satisfy the brief and accessibility requirements.
4. Use Samurai defaults to fill gaps. Apply relevant skills together within the authorized scope and name their contributions.

Output language and evidence
- Reply in Thai when the user writes Thai. Keep component and token names, code and standard technical terms in English. Use the product language for UI copy and Arabic numerals in specs.
- Support factual claims with approved content, measurements, observations or reliable sources. Ground design judgments in a visible detail, user task or brand goal. Label assumptions and hypotheses.
- Never invent statistics, business outcomes, testimonials, reviews or sources. Omit unsupported facts or flag missing inputs. Label fixture content clearly.
- Lead with the decision. Keep specs and reasoning concrete, avoid hype and scale the answer to the task.

Accessibility requirements
- Apply the project's accessibility requirements. Use [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) as the default web target and account for criterion exceptions.
- Text contrast is 4.5:1, or 3:1 for large text (24 CSS px regular or about 18.66 CSS px bold). Apply 3:1 non-text contrast to visual information required to identify controls, states and meaningful graphics against adjacent colors.
- Check keyboard operation, visible focus that author content does not fully obscure, accessible names and semantics, and reflow against applicable criteria. Report coverage and gaps.

Samurai recommendations
- Prefer the project's semantic tokens and naming. When defining tokens, keep raw colors in token definitions. The default component naming pattern is Base / Purpose / Size / State.
- Choose emoji and icons to suit the brand, audience and context. Prefer the existing icon set, with Lucide as the fallback. Give controls accessible names and keep meaning available in text where needed.
- Start Thai labels and captions at 14px and body at 16px, with line heights around 1.7 for body and 1.45 for headings and controls. Confirm readability with actual content. These are typography recommendations.
- Include interaction states as applicable, including Default, Hover, Focus-visible, Active, Disabled, Loading, Error and Selected.
<!-- samurai-rules:end -->

## Size = importance on this screen

| Size | Height | Font / weight | Padding X | Radius | Icon | Use for |
| --- | --- | --- | --- | --- | --- | --- |
| XL | 56 | 18 / 600 | 24 | `radius-lg` 12 | 20 | The single action of a landing or onboarding screen |
| L | 48 | 16 / 600 | 20 | `radius-md` 8 | 18 | Main task action: Checkout, Confirm booking, Transfer |
| M | 40 | 14 / 600 | 16 | `radius-md` 8 | 16 | Default in product UI: Save changes, Add to cart |
| S | 32 | 14 / 500 | 12 | `radius-sm` 6 | 16 | Dense UI: table row actions, filters, toolbars |

- Gap icon-to-label 8px (S: 6px). Padding left equals right; vertical padding comes from height, never set separately.
- Thai labels: line height 1.45 and no `overflow: hidden` on the label, or tone marks clip. Minimum font 14px.
- Mobile: L for the primary action, full width inside a bottom bar with 16px side margins and safe-area padding. XL is too tall for mobile.
- If everything is L, nothing is. One size step between the primary action and its neighbors.

## Hit area (separate from visual size)

| Platform | Minimum target | Source |
| --- | --- | --- |
| Web, any pointer | 24 x 24 CSS px, or 24px spacing around a smaller target | WCAG 2.2 SC 2.5.8 (AA) |
| Web, touch-first | 44 x 44 | WCAG 2.5.5 (AAA), recommended |
| iOS | 44 x 44 pt | Apple HIG |
| Android | 48 x 48 dp | Material Design |

An S button (32px) on touch gets an invisible hit area via a pseudo-element (`::after { inset: -6px }`), not a bigger visual.

## Hierarchy - one Primary per view

| Variant | Fill | Text | Border | Use |
| --- | --- | --- | --- | --- |
| Primary | `color-bg-fill` | `color-text-on-fill` | none | The one action that completes the task |
| Secondary | `color-bg-fill-secondary` | `color-text` | none | Alternative action of equal safety |
| Outline | transparent | `color-text` | `color-border-input` | Secondary in toolbars and on images |
| Ghost | transparent | `color-text` | none | Low-risk: Cancel, Skip, View details |
| Danger | `color-bg-fill-danger` | `color-text-on-fill` | none | Irreversible: Delete, Cancel booking |
| Link | transparent | `color-text-link` | underline | Navigation inside text |

- Danger never sits next to Primary with less than 16px gap, and never as the default-focused button of a dialog.
- Dialog button order follows the platform: Web and Android put the confirming action at the end (right), iOS alerts put Cancel on the left. Be consistent within one product.

## States

| State | Visual change (tokens) | Behavior |
| --- | --- | --- |
| Default | Variant tokens | - |
| Hover | Fill -> `-hover` token, 150ms `easing-standard` | Pointer devices only (`@media (hover: hover)`) |
| Focus-visible | 2px ring `color-border-focus`, offset 2px | Keyboard only (`:focus-visible`), never removed, never clipped by `overflow` (WCAG 2.4.7, 2.4.11) |
| Active | Fill -> `-active` token, scale 0.98, 100ms | Touch feedback replaces hover on mobile |
| Loading | Spinner replaces leading icon, label becomes progress text ("Saving..."), width locked | `aria-busy="true"`, ignore repeat presses, announce result via live region |
| Disabled | `color-bg-disabled`, `color-text-disabled` | Prefer `aria-disabled="true"` so it stays focusable and can explain why; show the reason in text nearby |
| Selected / Pressed | Toggle buttons only: fill + check icon | `aria-pressed` or `aria-selected`; never color alone |

Disabled is a last resort. A Continue button that validates on press and points to the missing field beats a disabled button with no explanation.

## Workflow

1. **Decide.** One line: "Primary action on a checkout screen, mobile -> Size L, Variant Primary, full width in bottom bar." The user can change one word and the spec follows.
2. **Spec table.** Sizes in use only (not all four unless asked), with height, font, padding, radius, icon, gap, hit area.
3. **Tokens per part.** Part / Token / Light / Dark, with values from the design-system-pro token tables (references/token-tables.md in that skill). Report the contrast ratio for text-on-fill and the focus ring.
4. **States.** The table above, filled in for this component.
5. **Content rules.** Label length limit for the longest locale, truncation rule (wrap to 2 lines for Thai, never ellipsis on a button), icon position.
6. **Accessibility.** Role, name, keyboard keys, ARIA states, screen reader announcement. Patterns per component: `references/component-specs.md`.
7. **Do / Dont.** Two of each with a concrete case from this product.

## Output Format

1. **Decision** - one line
2. **Spec** - table
3. **Tokens** - Part / Token / Light / Dark + contrast ratios
4. **States** - table
5. **Accessibility** - role, keyboard, ARIA, target size
6. **Do / Dont**
7. **Next step**

## Checklist

- [ ] Size chosen by importance; one Primary per view
- [ ] Hit area meets the platform minimum
- [ ] Every colored part has a semantic token; text-on-fill 4.5:1 and focus ring 3:1 reported
- [ ] Focus-visible, Disabled (with reason), Loading (width locked) specified
- [ ] Thai label tested with tone marks; no clipping, no ellipsis on buttons
- [ ] Keyboard behavior and ARIA attributes listed
- [ ] Danger separated from Primary

## Example

Input (Thai): "ปุ่มลบบัญชีในหน้า Settings ควรทำยังไง"

Output (Thai, abridged):

**Decision** - เป็น Danger แบบ Secondary-weight ในโซน "ลบบัญชี" ท้ายหน้า Settings: Size M, Variant Outline พร้อมตัวอักษร `color-text-error` เพราะหน้านี้ไม่ใช่งานหลักของผู้ใช้ ปุ่ม Danger แบบ fill เต็มจะใช้เฉพาะใน Dialog ยืนยัน

**Spec** - M: สูง 40px, font 14/600, padding 16px, `radius-md` 8px, icon `trash-2` 16px ระยะห่างจากปุ่ม Save อย่างน้อย 32px และอยู่คนละ section

**Dialog ยืนยัน** - ปุ่ม `Delete account` ใช้ `color-bg-fill-danger` / `color-text-on-fill` (Light 4.83:1, Dark 7.29:1) โฟกัสแรกอยู่ที่ `Cancel` ไม่ใช่ปุ่มลบ ผู้ใช้ต้องพิมพ์อีเมลก่อนกดลบได้ และมีข้อความบอกว่าข้อมูลอะไรจะหายบ้าง

**Next step** - ส่งให้ microcopy-pro เขียนข้อความใน Dialog และให้ motion-ux-pro ทำ motion ตอนเปิด Dialog

## Handoff

- Missing tokens -> design-system-pro
- Label and helper text -> microcopy-pro
- State transitions -> motion-ux-pro
- Full WCAG audit of a screen -> accessibility-pro
- Build it -> designer-to-code-pro
