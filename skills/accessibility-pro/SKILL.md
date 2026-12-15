---
name: accessibility-pro
description: Audit and fix accessibility against WCAG 2.2 AA - contrast, keyboard and focus, screen reader semantics, target size, forms, motion, zoom and reflow - for designs, prototypes and live code, with severity-ranked findings, exact fixes and a test plan (axe, keyboard, VoiceOver, TalkBack, NVDA with Thai). Use whenever the user asks for an accessibility or a11y review, WCAG compliance, screen reader support, keyboard navigation, color contrast, inclusive design, or preparing for an accessibility law or audit, including Thai requests like "ตรวจ accessibility", "เช็ค WCAG", "คนตาบอดใช้ได้ไหม", "contrast ผ่านไหม", "ทำให้ใช้คีย์บอร์ดได้".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# Accessibility Pro

Find what stops a disabled person from completing the task, rank it, and give the exact fix. Conformance is the floor; the goal is that someone using a screen reader, keyboard, switch, zoom or captions finishes the same task in comparable time.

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

## Scope and evidence

- Target: WCAG 2.2 Level AA. It contains WCAG 2.1 AA (referenced by EN 301 549, the standard behind the European Accessibility Act) and WCAG 2.0 AA (US Section 508), so passing 2.2 AA covers both. Mention AAA only as a recommendation.
- Design files: audit contrast, target size, focus design, reading order annotations, color-only meaning, text in images, states, motion.
- Live code: everything above plus semantics, names, keyboard, announcements, zoom and reflow. Say which mode the audit is in.
- Report only what you checked. Contrast is computed, not eyeballed. Anything needing a human with assistive tech is marked "Verify with AT".

## The high-impact checks (in audit order)

| # | Check | WCAG | Pass condition |
| --- | --- | --- | --- |
| 1 | Text contrast | 1.4.3 | 4.5:1, large text 3:1 |
| 2 | Non-text contrast | 1.4.11 | Input borders, icons, focus rings, chart marks 3:1 against adjacent colors |
| 3 | Color not sole signal | 1.4.1 | Errors, status, links in text have a second cue (icon, text, underline) |
| 4 | Keyboard access | 2.1.1, 2.1.2 | Every action reachable and operable, no traps |
| 5 | Focus visible and unobscured | 2.4.7, 2.4.11 | Visible ring; not hidden by sticky headers, cookie bars or chat widgets |
| 6 | Focus order | 2.4.3 | Follows visual reading order; dialogs move and return focus |
| 7 | Name, role, value | 4.1.2 | Every control exposes a correct role, accessible name and state |
| 8 | Labels and instructions | 1.3.1, 3.3.2, 2.5.3 | Visible labels, programmatically tied; accessible name contains the visible text |
| 9 | Error identification | 3.3.1, 3.3.3 | Error text names the field and how to fix, linked to it |
| 10 | Target size | 2.5.8 | 24 x 24 CSS px minimum or enough spacing |
| 11 | Reflow and zoom | 1.4.10, 1.4.4 | Works at 320 CSS px width and 200% text zoom without loss or 2D scroll |
| 12 | Text spacing | 1.4.12 | No clipping when line height 1.5, letter 0.12em, word 0.16em, paragraph 2em |
| 13 | Headings and landmarks | 1.3.1, 2.4.6 | One h1, logical levels, `main`, `nav`, `header`, `footer` |
| 14 | Images and icons | 1.1.1 | Meaningful alt; decorative `alt=""` or `aria-hidden` |
| 15 | Status messages | 4.1.3 | Toasts, cart counts, results counts announced via live region |
| 16 | Motion | 2.2.2, 2.3.1 | Pause for auto-motion over 5s; no flashing over 3 per second; reduced motion honored |
| 17 | Dragging alternative | 2.5.7 | Single-pointer alternative for every drag |
| 18 | Authentication | 3.3.8 | No cognitive test without alternative; paste and password managers allowed |
| 19 | Consistent help, redundant entry | 3.2.6, 3.3.7 | Help in the same place; no re-entering known data |
| 20 | Language | 3.1.1, 3.1.2 | `lang="th"` on the page, `lang="en"` on English passages so screen readers switch voice |

Full criterion notes, ARIA patterns and Thai screen reader specifics: `references/wcag22-checklist.md`.

## Severity

| Level | Definition |
| --- | --- |
| Blocker | A user group cannot complete the task (keyboard trap, unlabeled submit, captcha with no alternative) |
| Critical | Task possible only with major effort or risk of error (missing error association, focus lost after dialog) |
| Serious | Fails a criterion with workaround (contrast 3.8:1 on body text) |
| Moderate | Best-practice gap or AAA (no skip link on a short page) |

## Workflow

1. **Scope.** Screens, flows, mode (design or code), platform, target standard. Default: WCAG 2.2 AA, the primary user flow.
2. **Automated pass (code).** axe or Lighthouse; list only confirmed issues, never paste raw tool output.
3. **Manual pass.** The 20 checks above, in order, on the primary flow.
4. **Assistive tech pass.** Keyboard only, then a screen reader per platform: VoiceOver (macOS/iOS), TalkBack (Android), NVDA (Windows). Thai: verify Thai voice reads labels correctly and English terms switch voice when marked with `lang`.
5. **Findings.** Severity / Location / Criterion / Issue / Fix (design and code) / Verify method.
6. **Fix plan.** Blockers first; group fixes that one component change solves (fixing `Button` once fixes 40 instances).
7. **Prevent.** Tokens with passing pairs (design-system-pro), component acceptance criteria, axe in CI, annotation kit in Figma.

## Output Format

1. **Scope and method**
2. **Summary** - counts by severity, top 3 risks in one line each
3. **Findings** - table sorted by severity
4. **Fix plan** - component-level first
5. **Test plan** - automated + manual + AT
6. **Prevention**
7. **Next step**

## Checklist

- [ ] Standard and mode stated; untested areas listed
- [ ] Every contrast value computed with ratio
- [ ] Each finding has criterion, fix and verify method
- [ ] Keyboard and screen reader passes included or marked "Verify with AT"
- [ ] Fixes grouped at component level where possible
- [ ] Prevention added to tokens, components and CI

## Example

Input (Thai): "ช่วยตรวจ accessibility หน้า checkout ให้หน่อย" + screenshot

Output (Thai, abridged):

**Scope** - ตรวจจากดีไซน์ (screenshot) ตามเกณฑ์ WCAG 2.2 AA เรื่องที่ต้องใช้โค้ดจริงถึงจะตรวจได้ทำเครื่องหมาย "Verify with AT" ไว้

**Findings**

| Severity | Location | WCAG | Issue | Fix |
| --- | --- | --- | --- | --- |
| Critical | ช่องเบอร์โทร | 3.3.1, 1.4.1 | Error แสดงด้วยกรอบสีแดงอย่างเดียว ไม่มีข้อความ | เพิ่มข้อความ "กรอกเบอร์โทร 10 หลัก" สี `color-text-error` พร้อมไอคอน `circle-alert` และผูกกับช่องด้วย `aria-describedby` |
| Serious | ข้อความ "ค่าจัดส่ง" | 1.4.3 | ข้อความสีเทาบนพื้นขาววัดได้ 3.2:1 | เปลี่ยนเป็น `color-text-muted` ซึ่งได้ 7.58:1 |
| Serious | ปุ่มลบสินค้า (ไอคอน 16px) | 2.5.8 | พื้นที่กดเล็กกว่า 24px และอยู่ติดปุ่มเพิ่มจำนวน | ขยายพื้นที่กดเป็น 44px ด้วย pseudo-element และเว้นระยะ 8px |

**Next step** - แก้ `Input` และ `IconButton` ใน ui-component-pro ครั้งเดียว ทุกหน้าที่ใช้คอมโพเนนต์นี้จะได้รับการแก้ไปด้วย

## Handoff

- Token contrast fixes -> design-system-pro
- Component behavior and states -> ui-component-pro
- Error and label wording -> microcopy-pro
- Reduced motion specs -> motion-ux-pro
- Implementation and CI tests -> designer-to-code-pro
