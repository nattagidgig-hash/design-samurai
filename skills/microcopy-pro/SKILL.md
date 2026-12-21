---
name: microcopy-pro
description: Write and fix interface copy in Thai and English - buttons and CTAs, form labels, helper and error messages, empty states, confirmations, permission prompts, notifications, onboarding, AI feature copy, and voice and tone guidelines - with three testable versions and a test plan. Use whenever the user asks what a button should say, how to word an error, empty state or toast, why users drop off at a form or checkout, or wants UX writing reviewed or localized, including Thai requests like "ปุ่มนี้ควรเขียนว่าอะไร", "เขียน error message", "ช่วยเขียน microcopy", "แปล UI เป็นไทยให้เป็นธรรมชาติ", "ข้อความ empty state".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# Microcopy Pro

Remove doubt at the exact moment a user hesitates: before they tap, pay, delete, share data or give up. Clear first; personality only after clear.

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

## Principles

1. **Verb + object.** Every action label answers "do what to what": `Reserve cabin`, `Save changes`, `Delete listing`. Banned as standalone labels: Submit, OK, Click here, Continue (without destination), Learn more (without topic), Yes/No in dialogs.
2. **Label = outcome.** The button says what will happen, matching the dialog title: title "Delete 3 photos?" -> button `Delete photos`, not `Confirm`.
3. **Answer the fear in place.** Money, deletion, personal data and commitments need a reassurance line next to the action: "No charge until the host accepts. Free cancellation until 12 Dec." Vague comfort ("Safe and secure") does not count.
4. **Specific beats generic.** Add the number, date, condition or next step that removes a question. "Free for 14 days, then 290 บาท/month. Cancel anytime in Settings."
5. **Never blame, never dead-end.** Errors say what happened, why (if known and useful), and what to do now, keeping the user's input.
6. **Consistent vocabulary.** One term per concept across the product (Booking vs Reservation vs Order: pick one). Maintain a glossary.
7. **Honest urgency only.** "Only 2 rooms left" only when true and sourced. Confirmshaming ("No thanks, I like paying more") is banned.

## Formulas

| Type | Formula | Example (EN / TH) |
| --- | --- | --- |
| CTA | Verb + object (+ context) | `Continue to payment` / `ไปหน้าชำระเงิน` |
| Helper | Constraint before the error happens | "10 digits, starting with 0" / "10 หลัก ขึ้นต้นด้วย 0" |
| Field error | What is wrong + how to fix | "Enter a 10-digit phone number" / "กรอกเบอร์โทร 10 หลัก" |
| System error | What happened + why + next action | "Couldn't save. You're offline. We'll retry when you reconnect." |
| Empty, first use | What will be here + one action | "Your trips will appear here." + `Find a cabin` |
| Empty, no results | Echo query + why + fix | "No cabins in Pai for 12-15 Dec. Try nearby dates." + `Clear dates` |
| Success | What happened + what's next | "Booked. Check-in 12 Dec, 14:00. Details sent to your email." |
| Destructive confirm | Title states consequence; body names what is lost; button repeats verb | "Delete project 'Q4 Launch'?" / "12 files and 3 shared links will be removed. This can't be undone." / `Delete project` |
| Permission request | Value to user + what you access + when | "Allow location to show cabins near you. Used only while you search." |
| Notification | Who/what + change + action | "Narin accepted your booking for 12 Dec. View trip" |

Thai specifics (full guide: `references/thai-ux-writing.md`):
- UI labels drop ครับ/ค่ะ and most pronouns: `บันทึกการเปลี่ยนแปลง`, not `กรุณากดเพื่อบันทึกค่ะ`. Messages may use คุณ when it adds clarity.
- Write Thai from intent, not from the English string. "Book" -> `จองที่พัก`, not `จอง` alone (`จอง` without object is as vague as "Book").
- One language per label. `ยืนยัน Booking` mixes two systems; choose `ยืนยันการจอง`.
- Thai runs 20-40% longer: set a character budget per component and write to it.

## Workflow

1. **Context.** Screen, user state (new / returning), what they just did, what they fear, what happens after the tap, product language. Missing -> state assumptions in one line.
2. **Diagnose.** Table: current copy / problem / principle broken. If the copy is already fine, say so and stop.
3. **Three versions.** A Clearest (most specific), B Shortest (fits the component budget), C Most persuasive (adds a true benefit). Each tagged with when to use it and its character count. For Thai products, write Thai originals, not translations.
4. **Recommend one** and why, in one sentence.
5. **Supporting copy.** Reassurance, helper, error, empty, success states this action creates. Write them now, not later.
6. **Accessibility.** Accessible name matches visible label (WCAG 2.5.3); icon-only buttons get `aria-label` in the product language; link text makes sense out of context; error text is programmatically linked to its field.
7. **Test plan.** Hypothesis, primary metric (task completion or click-through on the CTA), guardrail metric (error rate, refunds, support tickets), sample size per variant calculated for the baseline rate, minimum 1-2 full weekly cycles. Never declare a winner on a single day.

## Output Format

1. **Assumptions**
2. **Diagnosis** - table
3. **Versions** - A / B / C with character counts and use-when
4. **Recommendation**
5. **Supporting copy** - reassurance, helper, error, empty, success as relevant
6. **Accessibility notes**
7. **Test plan**
8. **Next step**

## Checklist

- [ ] Every action label is verb + object and matches its outcome
- [ ] Money / delete / data / commitment actions have a specific reassurance line
- [ ] Errors: what + why + next action, no blame, input preserved
- [ ] Empty states have one action
- [ ] Vocabulary matches the product glossary
- [ ] Thai is written natively, one language per label, within the character budget
- [ ] Visible label equals accessible name
- [ ] Test plan has a guardrail metric

## Example

Input (Thai): "ปุ่ม Book ในหน้าจองที่พัก คนกดแล้วออกเยอะ ควรเขียนใหม่ยังไง แอปเป็นภาษาไทย"

Output (Thai, abridged):

**Diagnosis** - `Book` เป็นภาษาอังกฤษในแอปไทย ไม่มีกรรม และไม่ตอบคำถามที่ผู้ใช้กังวลที่สุดในขั้นนี้ คือ "กดแล้วโดนตัดเงินเลยไหม"

**Versions**

| | ข้อความ | ตัวอักษร | ใช้เมื่อ |
| --- | --- | --- | --- |
| A | `จองที่พัก - ยังไม่ตัดเงิน` | 23 | ผู้ใช้ใหม่, ปุ่มกว้างเต็มจอ |
| B | `จองที่พัก` | 9 | ปุ่มขนาด M, ผู้ใช้ที่เคยจองแล้ว |
| C | `จองเลย ยกเลิกฟรีถึง 10 ธ.ค.` | 26 | เมื่อมีนโยบายยกเลิกฟรีจริง |

**Recommendation** - ใช้ B บนปุ่ม แล้วใส่ "ยังไม่ตัดเงินจนกว่าเจ้าของที่พักยืนยัน ยกเลิกฟรีถึง 10 ธ.ค." ไว้ใต้ปุ่ม เพราะปุ่มสั้นอ่านเร็ว ส่วนข้อความที่ตอบความกังวลอยู่ติดกับจุดที่ผู้ใช้ตัดสินใจ

**Test plan** - วัด booking completion เป็นตัวหลัก และวัดอัตราการยกเลิกภายใน 24 ชั่วโมงเป็นตัวกันพลาด (guardrail)

## Handoff

- Label too long for the component -> ui-component-pro (width, wrapping)
- Copy for AI features (uncertainty, citations, refusals) -> ai-ux-pro
- Error and empty state visuals -> design-system-pro patterns
- Announcements and live regions -> accessibility-pro
- Putting the translated copy into a site with a language switcher -> i18n-theme-pro
