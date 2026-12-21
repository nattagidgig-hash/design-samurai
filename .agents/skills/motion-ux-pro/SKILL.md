---
name: motion-ux-pro
description: Specify motion that explains what happened - feedback, transitions, loading, guidance, shared-element and scroll-linked motion - with duration and easing tokens, a 3-frame storyboard, a reduced-motion version and production code (CSS transitions, @starting-style, View Transitions API, scroll-driven animations, Motion for React). Use whenever the user asks for animation, transitions, micro-interactions, loading or skeleton behavior, page or modal transitions, or says motion feels slow, janky or dizzying, including Thai requests like "ทำ animation ตอนกดปุ่ม", "ออกแบบ transition", "motion ดูช้า", "ทำ micro-interaction", "loading ควรเป็นแบบไหน".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# Motion UX Pro

Motion is information: what changed, where it came from, where to look next. If removing an animation leaves the user equally oriented, it was decoration and should be cut or shortened.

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

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `duration-instant` | 100ms | Press feedback, color change |
| `duration-fast` | 150ms | Hover, toggle, checkbox, tooltip |
| `duration-base` | 200ms | Dropdown, popover, toast in |
| `duration-moderate` | 300ms | Dialog, sheet, accordion, tab content |
| `duration-slow` | 400ms | Page transition, shared element |
| `duration-slower` | 500ms | Large distance moves; ceiling for anything blocking |
| `easing-enter` | cubic-bezier(0, 0, 0.2, 1) | Elements appearing (decelerate) |
| `easing-exit` | cubic-bezier(0.4, 0, 1, 1) | Elements leaving (accelerate) |
| `easing-standard` | cubic-bezier(0.2, 0, 0, 1) | Moving or resizing on screen |
| `easing-linear` | linear | Progress, spinner rotation, shimmer only |

Rules
- Exit is about 25% shorter than enter (dialog in 300ms, out 200ms). Users wait for things to arrive, not to leave.
- Duration scales with distance and size: a 40px chip moves in 150ms, a full-screen sheet in 300-400ms.
- Nothing that blocks input runs longer than 500ms; anything longer must be interruptible.
- Springs are for direct manipulation and playful feedback (drag release, like). Use a critically damped or lightly bouncy spring (bounce 0-0.15); never bounce a dialog or page.
- Animate `transform` and `opacity` only. `filter` and `clip-path` are acceptable for short effects. Never animate `width`, `height`, `top`, `left`, `margin` in production; for height use `grid-template-rows: 0fr -> 1fr` or measure and transform.

## Accessibility

- `prefers-reduced-motion: reduce`: replace movement (slide, scale, parallax, zoom, auto-scroll) with an opacity fade of 150ms or an instant change. Keep state feedback; do not remove it. (WCAG 2.3.3 describes the intent.)
- Auto-playing motion longer than 5 seconds needs pause, stop or hide (WCAG 2.2.2). Carousels included.
- No content flashes more than 3 times per second (WCAG 2.3.1).
- Motion never carries meaning alone: a success animation is paired with text ("Saved") and, for async results, a live-region announcement.
- Parallax and scroll-jacking are opt-in effects for marketing pages only, and off under reduced motion.

## Motion types (catalogue with specs: `references/motion-patterns.md`)

| Type | Answers | Typical spec |
| --- | --- | --- |
| Feedback | "Did my action register?" | Scale 0.98 + fill change, 100ms |
| Transition | "Where did this come from / go?" | Dialog: opacity + scale 0.96 -> 1 + translateY 8 -> 0, 300ms enter |
| Loading | "Is it working, what is coming?" | Skeleton after 300ms, shimmer 1.5s linear |
| Guidance | "Where should I look?" | Pulse 2 cycles max, then stop |
| Shared element | "This is the same thing, bigger" | View Transition, 300-400ms standard |
| Scroll-linked | "How far am I / what's next?" | Progress bar via scroll-timeline, no time-based easing |

## Workflow

1. **Purpose.** One line: type + what the user must understand. If the purpose is "looks cool", propose cutting it.
2. **Spec table.** Element, trigger, properties (from -> to), duration token, easing token, delay, stagger, interruptibility.
3. **Storyboard.** Three frames: start / middle (around 60% of the duration) / end, with property values.
4. **Two versions.** Ship (subtle, within tokens) and Showcase (for demo or marketing). Recommend Ship.
5. **Reduced motion.** The exact replacement for each moving property.
6. **Code.** CSS first, library only when needed. Stack defaults and snippets: `references/motion-code.md`.
7. **Performance check.** Properties are compositor-friendly, no layout thrash, tested on a mid-range Android device at 4x CPU throttling.

## Output Format

1. **Purpose**
2. **Spec table**
3. **Storyboard** - 3 frames
4. **Versions** - Ship / Showcase
5. **Reduced motion**
6. **Code**
7. **Checklist**
8. **Next step**

## Checklist

- [ ] Purpose stated; motion answers what / from where / where next
- [ ] Durations and easings are tokens; exit shorter than enter
- [ ] Only transform and opacity (or justified exception)
- [ ] Reduced-motion replacement specified per property
- [ ] Blocking motion at most 500ms, longer motion interruptible
- [ ] No meaning carried by motion alone
- [ ] Auto-play over 5s has pause; no flashing over 3 per second

## Example

Input (Thai): "ทำ motion ตอนกดเพิ่มลงตะกร้าให้หน่อย เว็บ Next.js"

Output (Thai, abridged):

**Purpose** - Feedback: ยืนยันว่าเพิ่มสินค้าแล้ว และบอกว่าสินค้าไปอยู่ที่ไอคอนตะกร้า

**Spec**

| Element | Property | Duration | Easing |
| --- | --- | --- | --- |
| ปุ่ม | scale 1 -> 0.98 -> 1 | `duration-instant` | `easing-standard` |
| ไอคอนบนปุ่ม | `plus` -> `check` crossfade, ค้างไว้ 1.2s | `duration-fast` | `easing-enter` |
| Badge ตะกร้า | ตัวเลข +1, scale 1 -> 1.2 -> 1 | `duration-base` | spring bounce 0.1 |

**Versions** - Ship: ใช้ 3 อย่างด้านบนพอ / Showcase: เพิ่มรูปสินค้าย่อขนาดลอยไปที่ตะกร้า 400ms เหมาะกับวิดีโอเดโมเท่านั้น

**Reduced motion** - ไม่ย่อขยายปุ่ม เปลี่ยนไอคอนเป็น `check` ทันที และให้ตัวเลขบน Badge เปลี่ยนโดยไม่ scale พร้อมประกาศ "เพิ่มลงตะกร้าแล้ว" ผ่าน `role="status"`

**Next step** - ส่งให้ designer-to-code-pro ประกอบเข้ากับ `AddToCartButton`

## Handoff

- Component states the motion connects -> ui-component-pro
- Toast and status copy -> microcopy-pro
- Implementation in the codebase -> designer-to-code-pro
- Vestibular and seizure review of a whole product -> accessibility-pro
