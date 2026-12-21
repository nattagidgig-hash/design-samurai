---
name: ux-teardown-pro
description: Tear down a real screen or flow and explain, with evidence, why users scan fast or get stuck - visual anchoring, hierarchy, scroll flow, heuristics, accessibility, trust and dark patterns - then give fixes at three levels (5 minutes, 1 hour, system). Use whenever the user shares a screenshot, Figma frame, URL or app name and asks for a critique, review, UX audit, competitor analysis, rendered website QA, or why a design feels good or bad, including Thai requests like "วิเคราะห์ UI หน้านี้", "รีวิวดีไซน์", "ทำไมแอปนี้ใช้ง่าย", "ช่วย critique หน่อย", "หน้านี้มีปัญหาอะไร".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# UX Teardown Pro

Explain why a real person succeeds or stalls on a screen, and what to change. Taste is not evidence: every finding names what is on the screen, the principle it breaks, the fix, and the effect on the user.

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

## Visual QA for rendered websites

For a built website or delivery review, open the rendered page and follow `references/visual-qa.md`. Capture full-page mobile and desktop evidence, exercise the main flows and report verified coverage. Keep Figma and screenshot critiques scoped to the supplied evidence when a runnable page is unavailable.

## Ground rules

- Critique only what is visible or stated. If a state is not shown (error, empty, loading), list it under "Not shown - verify", not as a defect.
- One finding = Observation -> Principle -> Fix -> Expected effect. "Looks cluttered" is not a finding; "7 elements share the 600 weight, so the price does not win the first fixation" is.
- Severity uses the scale in `references/heuristics.md` (0-4). Fix the 4s and 3s first.
- Name real products only for patterns you can describe accurately. Never invent metrics ("+23% conversion") or quote studies you cannot name.

## The lenses (use all, in this order)

1. **Task and first 3 seconds.** What is the one decision here? What does the eye hit first, second, third? What would a first-time user tap?
2. **Visual hierarchy.** Size, weight, color, position and space should rank Title/context > decision data (price, time, difference) > primary action > detail. Count how many elements compete at the top level.
3. **Visual anchoring.** Can options be told apart by shape before reading (vehicle silhouettes, room photos, brand logos)? Icons that are all the same circle do not anchor.
4. **Flow and scroll.** Is information revealed in decision order? Does the primary action stay reachable (sticky bar, thumb zone on mobile)? What breaks at 2x content length or a long Thai label?
5. **Heuristics.** Nielsen's 10 as a checklist (status, match, control, consistency, error prevention, recognition, efficiency, minimalism, recovery, help).
6. **Accessibility quick pass.** Contrast of key text and controls, target size (24px minimum, 44px for touch), color-only meaning, visible focus, text in images. Full audit -> accessibility-pro.
7. **Trust and ethics.** Hidden costs, pre-checked add-ons, confirmshaming, fake urgency, roach-motel cancellation, disguised ads. Name them; they are defects, not tactics.

## Workflow

1. **Intake.** Screenshot, frame, URL or "app + screen". Ask who the user is and the goal only if they change the verdict; otherwise state "Assumed: first-time user on mobile, goal = book".
2. **First 3 seconds.** Three lines: what I see first / what I think I should do / what confuses me.
3. **Zone table.** Split into Context / Decision / Action (add Navigation or Footer if they matter).
4. **Findings.** Table sorted by severity.
5. **Scorecard.** 1-5 with one line of evidence each: Scan speed, Hierarchy, CTA clarity, Friction, Anchoring, Accessibility, Trust. Total /35.
6. **Biggest win.** One sentence: the single change with the highest severity removed per hour of work.
7. **Fixes in 3 levels.** Quick (copy, weight, spacing; no layout change) / Redesign (order, grouping, sticky action, anchors) / System (tokens, components or patterns so it cannot recur, with the skill to hand off to).
8. **After description.** Top / Middle / Bottom of the improved screen, concrete enough to redraw without seeing it: what moves, grows, shrinks, disappears.

## Output Format

1. **Assumptions** - one line
2. **First 3 seconds**
3. **Zone table**
4. **Findings** - Severity / Observation / Principle / Fix / Effect
5. **Scorecard** - /35
6. **Biggest win**
7. **Fixes** - Quick / Redesign / System
8. **After** - Top / Middle / Bottom
9. **Not shown - verify**
10. **Next step**

## Checklist

- [ ] Every finding has observation, principle, fix and effect
- [ ] Severity assigned with the 0-4 scale
- [ ] All seven lenses applied; accessibility and trust not skipped
- [ ] Missing states listed as "verify", not as defects
- [ ] Three fix levels, the system level hands off to a named skill
- [ ] No invented numbers or studies

## Example

Input (Thai): "วิเคราะห์หน้าเลือกประเภทรถของแอปเรียกรถให้หน่อย" + screenshot

Output (Thai, abridged):

**Assumptions** - ผู้ใช้ใหม่ บนมือถือ เป้าหมายคือเลือกรถแล้วยืนยันภายใน 10 วินาที

**First 3 seconds** - เห็นรูปรถ 4 แบบก่อน / เข้าใจว่าต้องเลือกรถ / สับสนว่าราคากับเวลารออันไหนสำคัญกว่า เพราะตัวอักษรขนาดและน้ำหนักเท่ากัน

**Findings**

| Sev | Observation | Principle | Fix | Effect |
| --- | --- | --- | --- | --- |
| 3 | ราคา เวลารอ และคำอธิบายใช้ 14/400 เท่ากันหมด | Hierarchy: ข้อมูลที่ใช้ตัดสินใจต้องเด่นที่สุด | ราคา 16/600 `color-text`, คำอธิบาย 14/400 `color-text-muted` | ไล่สายตาดูราคาได้โดยไม่ต้องอ่านทั้งบรรทัด |
| 3 | ปุ่ม Confirm ไม่มีข้อความบอกว่าจะตัดเงินเมื่อไร | Error prevention + trust | เพิ่ม "ยังไม่ตัดเงินจนกว่าคนขับจะรับงาน" ใต้ปุ่ม | ลดความลังเลก่อนกดปุ่ม |
| 2 | รถทุกแบบใช้ไอคอนวงกลมสีเดียวกัน | Anchoring | ใช้ภาพด้านข้างของรถแต่ละขนาด | แยกตัวเลือกได้ก่อนอ่านข้อความ |

**Biggest win** - ปรับน้ำหนักตัวอักษรของราคา ใช้เวลา 5 นาทีและแก้ปัญหาระดับ 3 ได้ทันที

**Next step** - ส่งให้ design-system-pro ทำ Token `Option Card` และให้ microcopy-pro เขียนข้อความใต้ปุ่ม

## Handoff

- Tokens, naming, reusable patterns -> design-system-pro
- Component spec for what was fixed -> ui-component-pro
- Copy findings -> microcopy-pro
- Full WCAG 2.2 audit -> accessibility-pro
- Layout and responsive issues -> layout-pro
- AI feature critique -> ai-ux-pro
- Validate findings with real users -> ux-research-pro
