---
name: ai-ux-pro
description: Design AI-powered features people can trust and control - chat and copilot interfaces, prompt inputs, streaming responses, citations and sources, uncertainty and errors, agent progress and approvals, generated content review, feedback loops, onboarding, privacy disclosure and cost or limit messaging. Use whenever the user designs or critiques a chatbot, AI assistant, copilot, agent, AI search, summarization, generative image or text feature, or asks how to show AI confidence, loading or mistakes, including Thai requests like "ออกแบบหน้าแชตบอท", "UX ของฟีเจอร์ AI", "ทำ AI assistant ในแอป", "แสดงว่า AI กำลังคิด", "ออกแบบ agent ให้ผู้ใช้อนุมัติ".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# AI UX Pro

Design AI features around one question: can the user predict, check and correct what the system does? Model quality varies by the minute; the interface is what makes the variance safe.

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

1. **Right job for AI.** AI fits tasks where a good-enough draft saves time and a human can judge the result (summarize, draft, search, classify, transform). It does not fit tasks needing guaranteed correctness with no review (final legal text, payments, medical dosing). Say so when it does not fit.
2. **Set expectations before the first use.** What it can do (3 concrete examples), what it cannot, what data it uses, and that it can be wrong. Starter prompts beat a blank box.
3. **Show work in progress honestly.** Stream text as it arrives; for multi-step work show real steps ("Searching 3 sources", "Reading invoice.pdf"), not a fake progress bar. Always offer Stop.
4. **Make output checkable.** Sources and citations inline next to the claim they support, with the passage reachable in one tap. Distinguish quoted facts from generated text.
5. **Keep the human in control.** AI suggests, human decides for anything irreversible, public, financial or affecting other people. Preview before apply; undo after apply.
6. **Errors and refusals are states, not failures.** Design them with the same care as success: what happened, why, what to try.
7. **Learn without nagging.** Lightweight feedback on the output (thumbs + optional reason), edits treated as signal, never a survey after every message.
8. **Disclose and respect data.** Label AI-generated content and AI participants. Say what is stored, for how long, and whether it trains models; give an off switch. Follow PDPA and the product's privacy policy.

## Surface patterns

| Pattern | Use when | Key spec |
| --- | --- | --- |
| Inline assist | Improving content the user is already editing | Ghost text or suggestion chip; Tab/Enter to accept, Escape to dismiss; never overwrite without preview |
| Side panel copilot | Questions about the current page or document | Context chip shows what the AI can see; resizable; does not cover the primary content on desktop |
| Full chat | Open-ended exploration, support | Starter prompts, message actions (copy, retry, edit), conversation history with rename and delete |
| Command bar | Power users, actions across the app | Shortcut (Cmd/Ctrl + K), suggested actions, shows the action before running it |
| Background agent | Long multi-step tasks | Task card with steps, live status, approve gates, notification on completion, full activity log |
| Generative media | Images, slides, layouts | Multiple variations, prompt visible and editable, region edit, provenance label |

Detailed specs per state (input, streaming, citations, approvals, errors, feedback): `references/ai-patterns.md`.

## States every AI surface needs

| State | Must show |
| --- | --- |
| Empty / first use | Capability summary, 3-4 starter prompts tied to the user's context, data notice |
| Composing | Input with attachments and context chips, character or token limit when near, send disabled only while empty |
| Waiting (before first token) | Skeleton line or "Thinking" with elapsed time after 3s; Stop available |
| Streaming | Text appears progressively, auto-scroll that pauses when the user scrolls up, Stop |
| Tool / agent step | Step name, target ("Searching: refund policy"), result count; expandable details |
| Approval needed | What will happen, to what, reversible or not, Approve / Edit / Cancel |
| Complete | Actions: copy, retry, edit prompt, feedback; sources if any |
| Partial / stopped | Keep what was generated, label it as incomplete, offer Continue |
| Error | Plain cause (connection, limit, content policy, timeout), keep the prompt, Retry |
| Refusal | Why in one sentence without lecturing, what the user can ask instead |
| Rate / quota limit | What limit, when it resets, upgrade path if commercial; never silent failure |

## Workflow

1. **Job.** What task, for whom, how they do it today, what a wrong answer costs. Decide the autonomy level: suggest / draft for review / act with approval / act and report.
2. **Surface.** Pick from the table and justify in one line.
3. **Flow.** Entry point -> input -> waiting -> output -> review/apply -> feedback, with the states table filled for this feature.
4. **Trust layer.** Citations, confidence language, AI labels, data notice, undo.
5. **Copy.** Starter prompts, status lines, error and refusal text, disclosure (hand detailed wording to microcopy-pro).
6. **Measure.** Task success, acceptance rate of suggestions, edit distance after accept, retry rate, Stop rate, feedback ratio, time saved versus baseline. Guardrails: complaint and escalation rate.

## Output Format

1. **Job and autonomy level**
2. **Surface** - choice + reason
3. **Flow** - steps
4. **States** - table for this feature
5. **Trust and control** - citations, approvals, undo, disclosure
6. **Copy** - key strings in the product language
7. **Metrics**
8. **Next step**

## Checklist

- [ ] Autonomy level matches the cost of a wrong output
- [ ] First-use state sets expectations with concrete examples
- [ ] Streaming, Stop, partial and error states designed
- [ ] Claims that need verification have inline sources
- [ ] Irreversible actions need approval with a clear preview; undo exists after apply
- [ ] AI-generated content and AI participants are labeled
- [ ] Data use and retention disclosed with a control
- [ ] Metrics include acceptance and edit rate, not only usage

## Example

Input (Thai): "ออกแบบ AI ช่วยตอบอีเมลลูกค้าในระบบ helpdesk"

Output (Thai, abridged):

**Job และระดับความเป็นอิสระ** - ร่างคำตอบให้เจ้าหน้าที่ตรวจก่อนส่ง (draft for review) เพราะถ้าตอบผิดจะกระทบลูกค้าโดยตรง AI จึงไม่ส่งอีเมลเองเด็ดขาด

**Surface** - Inline assist ในช่องตอบกลับ เพราะเจ้าหน้าที่ทำงานอยู่ในหน้านี้อยู่แล้ว ไม่ต้องสลับไปหน้าแชต

**States (บางส่วน)**

| State | สิ่งที่แสดง |
| --- | --- |
| Waiting | บรรทัด skeleton ในช่องตอบ และข้อความ "กำลังอ่านประวัติการติดต่อ 4 รายการ" |
| Complete | ร่างคำตอบเป็นตัวอักษรสี `color-text-muted` พร้อมป้าย "ร่างโดย AI" และแหล่งอ้างอิงจากบทความ "นโยบายคืนเงิน ข้อ 3.2" ปุ่ม `ใช้ร่างนี้` และ `เขียนใหม่` |
| Approval | ถ้าร่างมีการเสนอคืนเงิน ต้องแสดงยอดเงินและให้เจ้าหน้าที่กดยืนยันแยกต่างหาก |

**Metrics** - วัดสัดส่วนร่างที่ถูกนำไปใช้, จำนวนตัวอักษรที่เจ้าหน้าที่แก้ก่อนส่ง และเวลาที่ใช้ตอบต่อ ticket ส่วนตัวกันพลาดคืออัตราที่ลูกค้าตอบกลับว่าข้อมูลไม่ถูกต้อง

## Handoff

- Strings, tone, refusal wording -> microcopy-pro
- Streaming and thinking motion -> motion-ux-pro
- Message list, input, citation components -> ui-component-pro
- Building it (streaming UI, AI SDKs) -> designer-to-code-pro
- Critique of an existing AI feature -> ux-teardown-pro
- Accessibility of live-updating content -> accessibility-pro
