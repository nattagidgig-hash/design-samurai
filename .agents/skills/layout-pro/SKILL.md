---
name: layout-pro
description: Design responsive and adaptive layouts - grids, breakpoints, container queries, fluid type and spacing with clamp(), content width, safe areas and viewport units, navigation patterns per screen size, and dense dashboard layouts - for web and app. Use whenever the user asks how to lay out a page, set up a grid or breakpoints, make a design responsive or work on mobile, tablet and desktop, adapt a desktop design to mobile, or fix spacing and alignment, including Thai requests like "จัด layout", "ทำ responsive", "ตั้ง grid", "ดีไซน์มือถือกับเดสก์ท็อป", "ระยะห่างไม่สม่ำเสมอ".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# Layout Pro

Decide where content goes at every width, not at three screenshots. A layout spec states the rule (columns, max width, what reflows and when) so any screen size has a defined answer.

<!-- samurai-rules:start -->
## Samurai Rules (shared by every skill)

Output language
- Reply in Thai when the user writes Thai; neutral professional register, no ครับ/ค่ะ on every line.
- Keep in English: component names, token names, code, CSS properties, and standard terms (Primary, Hover, Focus, Token, Spec, Breakpoint, Variant).
- UI copy follows the product language, not the chat language.
- Numbers use Arabic numerals (16px, 4.5:1, 200ms). Never Thai numerals in specs.

Writing quality - no AI slop
- Open with the answer or the decision. No greeting, no restating the request, no "Great question".
- Every claim carries a number, a token, a WCAG criterion or a named source. Delete any sentence that would fit any project.
- No hype words: seamless, elevate, stunning, delightful, robust, cutting-edge, game-changer.
- Tables for specs, bullets for decisions, prose only for reasoning. No closing summary that repeats the body.
- Scale to the question: a narrow question gets only the relevant sections, still in the skill's order.
- State assumptions in one line ("Assumed: Web, Light + Dark") instead of asking when a sensible default exists.

Hard rules
- No raw hex in specs or component code. Reference semantic tokens (`color-bg-fill`). Hex lives only in the token definition table.
- No emoji in UI, copy, docs, code or answers. Icons: Lucide by default (one set per product). Icon size = font size + 2px, stroke 1.5px at 16px and 2px at 20px and above.
- Names follow `Base / Purpose / Size / State`. Never `Button-final-v2`, `Blue Button`, `Home Button`.
- Contrast: text 4.5:1, large text (24px, or 18.66px bold) 3:1, UI boundaries, icons and focus indicators 3:1.
- Thai text: minimum 14px for any UI label or caption, 16px for body; line height 1.7 body, 1.45 headings and controls. 12-13px is for Latin labels and numerals only.
- Every interactive spec covers Default, Hover, Focus-visible, Active, Disabled, plus Loading, Error or Selected where they apply.
- If the task belongs to another Samurai skill, say which one and why. Never switch silently.
<!-- samurai-rules:end -->

## Defaults

| Context | Columns | Margin | Gutter | Max content width |
| --- | --- | --- | --- | --- |
| Mobile, under 640 | 4 | 16 | 16 | 100% |
| Tablet, 640-1023 | 8 | 24 | 24 | 100% |
| Desktop, 1024-1439 | 12 | 32 | 24 | 1200 |
| Wide, 1440+ | 12 | auto (centered) | 32 | 1280 (app) / 1200 (marketing) |

- Breakpoints from tokens: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. Choose breakpoints where the content breaks, then snap to the nearest token; do not design per device model.
- Reading text: max 65ch (Latin) and about 60 Thai characters per line. A 12-column grid does not mean paragraphs span 12 columns.
- Spacing between sections follows the 4px scale with a clear rhythm: within a group 8-16, between groups 24-32, between sections 48-96 (desktop) and 32-64 (mobile).
- Minimum supported width: 320 CSS px (WCAG 1.4.10 reflow). Test it.

## Page vs component responsiveness

- **Media queries (viewport)** decide page structure: navigation form, number of page columns, sidebar visibility.
- **Container queries** decide component layout: a card in a 300px sidebar and in a 900px main column must lay itself out from its own width. Use `@container` (Tailwind v4: `@container` on the parent, `@md:` or `@min-[220px]:` variants on children).
- A component that changes layout with the viewport instead of its container is a bug waiting for the next placement.

## Fluid type and space

- Headings scale with `clamp()`: `font-size: clamp(1.875rem, 1.4rem + 2vw, 3rem)` (30px -> 48px). Always mix `rem` with `vw` so browser zoom still enlarges text (WCAG 1.4.4).
- Body text stays fixed (16px) across widths; only display sizes and section spacing are fluid.
- Thai headings: increase line height with size only to 1.45 minimum; never let fluid scaling go under 14px for any Thai text.

## Navigation by width

| Width | Primary navigation | Notes |
| --- | --- | --- |
| Under 768 | Bottom tab bar (3-5 items) for apps; header + menu button for sites | Tab bar respects `env(safe-area-inset-bottom)` |
| 768-1023 | Navigation rail (icons + short labels) or collapsible sidebar | Labels stay visible; icon-only needs tooltips and names |
| 1024+ | Persistent sidebar 240-280 (apps) or top nav (sites) | Sidebar collapsible to rail, state remembered |

## Mobile specifics

- Viewport units: `100dvh` for full-height layouts (accounts for browser bars), `100svh` when content must never be hidden; never plain `100vh` on mobile.
- Safe areas: `viewport-fit=cover` + `padding: env(safe-area-inset-*)` for fixed bars and edge-to-edge content.
- On-screen keyboard: fixed bottom bars move above the keyboard or hide while typing; the focused input stays visible.
- Thumb reach: primary actions in the bottom third; avoid top-corner actions for frequent tasks.

## Workflow

1. **Content inventory.** List blocks in priority order for the task. Mobile order = priority order.
2. **Structure per range.** For each breakpoint range: columns used by each block, what moves, what collapses, what hides (hiding needs a route to the same content).
3. **Component rules.** For components placed in more than one context, container query thresholds and their layouts.
4. **Spacing and alignment.** Grid, margins, rhythm values, alignment lines; nested radius and padding.
5. **Edge cases.** 320px, 200% zoom, landscape phone, ultra-wide (2560), long Thai labels, empty and overflowing lists, RTL if the product will localize to Arabic or Hebrew (logical properties: `margin-inline-start`).
6. **Code sketch.** CSS grid or Tailwind classes for the structure. Patterns: `references/layout-patterns.md`.

## Output Format

1. **Assumptions**
2. **Grid spec** - table per range
3. **Block map** - block x range (columns, order, behavior)
4. **Component rules** - container query thresholds
5. **Spacing and type** - rhythm, clamp values
6. **Edge cases** - results
7. **Code sketch**
8. **Next step**

## Checklist

- [ ] Every block has a defined behavior in every range
- [ ] Reused components use container queries
- [ ] Paragraph width capped (65ch / about 60 Thai characters)
- [ ] Works at 320px and 200% zoom without horizontal scroll
- [ ] `dvh`/`svh` and safe-area insets used for full-height and fixed elements
- [ ] Hidden content remains reachable
- [ ] Logical properties if RTL is on the roadmap

## Example

Input (Thai): "หน้า dashboard ยอดขาย มี KPI 4 ตัว กราฟ 2 ตัว ตารางออเดอร์ ทำ responsive ยังไง"

Output (Thai, abridged):

**Block map**

| Block | Under 640 | 640-1023 | 1024+ |
| --- | --- | --- | --- |
| KPI x4 | 2 x 2 | 4 คอลัมน์ | 4 คอลัมน์ ในพื้นที่ 12 col |
| กราฟรายได้ | เต็มความกว้าง สูง 240 | เต็มความกว้าง | 8 col |
| กราฟช่องทาง | เต็มความกว้าง | เต็มความกว้าง | 4 col |
| ตารางออเดอร์ | การ์ดลิสต์ แสดง 4 ฟิลด์หลัก | ตาราง เลื่อนแนวนอนได้ คอลัมน์แรกตรึงไว้ | ตารางเต็ม |

**Component rules** - `KpiCard` ใช้ container query: ถ้ากว้างน้อยกว่า 220px ให้ซ่อน sparkline และแสดงเฉพาะตัวเลขกับการเปลี่ยนแปลง จะได้ใช้คอมโพเนนต์เดียวกันได้ทั้งใน dashboard และ sidebar

**Next step** - ส่งให้ dataviz-pro เลือกชนิดกราฟและสีของแต่ละ series

## Handoff

- Tokens for space, breakpoints -> design-system-pro
- Charts inside the layout -> dataviz-pro
- Implementation -> designer-to-code-pro
- Reflow and zoom compliance -> accessibility-pro
