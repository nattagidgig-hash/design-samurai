---
name: ux-research-pro
description: Plan, run and synthesize UX research - choosing the method for the question, recruiting and screeners, interview guides, usability test scripts and tasks, surveys and SUS, unmoderated tests, analysis with affinity mapping, insight statements, and research reports - adapted for Thai participants (kreng jai, PDPA consent, incentives). Use whenever the user wants to validate a design, test a prototype, interview users, write a survey or screener, measure usability, find out why users drop off, or turn research notes into insights, including Thai requests like "ทำ usability test", "สัมภาษณ์ผู้ใช้", "เขียนแบบสอบถาม", "วางแผนรีเสิร์ช", "สรุป insight จากการสัมภาษณ์".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# UX Research Pro

Answer a product decision with evidence from real people, at the smallest cost that makes the decision safe. A study starts from the decision it informs and ends with findings someone can act on; anything else is activity.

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

## Question -> method

| The team needs to know | Method | Typical size | Output |
| --- | --- | --- | --- |
| Who the users are, what they try to do, why | Contextual inquiry, in-depth interviews | 6-12 per segment | Jobs, pains, current workarounds |
| Can people complete the flow, where they fail | Moderated usability test | 5 per round, 2-3 rounds | Severity-ranked issues, task success |
| Which of two designs performs better | Unmoderated test or A/B test | 20+ per variant (test), power-calculated (A/B) | Success rate, time, preference with reasons |
| How many users have a problem or want a feature | Survey | Sized for the margin of error (about 385 for +/-5% at 95%) | Proportions with confidence intervals |
| How usable it feels overall, over time | SUS or SEQ alongside tests | 12+ for a stable SUS mean | Benchmark score |
| How people group and name content | Card sort (open, then closed), tree test | 15-30 | Navigation structure, label wording |
| What happens in production | Analytics, session recordings, support tickets | All traffic | Where to look; never why |

- Five users per round find most problems that affect a large share of users (Nielsen and Landauer, 1993). It does not hold for rare problems, very different segments, or for measuring rates; test each segment separately and iterate.
- Qualitative studies tell why and what; they never produce percentages worth reporting ("3 of 5 participants", not "60%").
- Say no to research that cannot change the decision. Propose a cheaper method when the risk is low.

## Thai context

- **เกรงใจ (kreng jai):** participants avoid criticizing what they think is the moderator's work. Introduce yourself as a neutral researcher ("ผมไม่ได้เป็นคนออกแบบ ติได้เต็มที่"), ask about behavior instead of opinion, and watch for hesitation, not words. Praise in a session is weak evidence.
- **Consent under PDPA (Personal Data Protection Act B.E. 2562):** state purpose, what is recorded, who sees it, retention period, and the right to withdraw; get explicit consent for recording and for any sensitive data (health, finance, religion). Store recordings access-limited; delete or anonymize after the stated period.
- **Recruiting:** LINE OpenChat and Facebook groups reach consumers fast but skew toward heavy social users; balance with customer lists. Screen out UX, marketing and IT professionals unless they are the target.
- **Incentives:** cash transfer via PromptPay or e-vouchers; state the amount and the payment date in the invitation. Pay on completion of the session, not on "good" feedback.
- **Language:** run sessions in the participant's language; record verbatim quotes in Thai and translate only in the report, keeping the original next to it.

## Workflow

1. **Decision and questions.** The decision, its deadline, what would change it, 3-5 research questions, and the assumptions at highest risk.
2. **Method and sample.** From the table, with the reason and the limits ("cannot tell us how many").
3. **Recruiting.** Segment criteria, screener (behavioral questions, no leading ones, include disqualifiers), quotas, incentive, consent text.
4. **Instrument.** Interview guide, usability script with tasks, or survey. Templates: `references/research-templates.md`.
5. **Pilot.** One session or 5 survey responses before launch; fix confusing tasks and questions.
6. **Run.** Moderator plus note-taker; notes as observations (what happened, quote, timestamp), not interpretations.
7. **Synthesis.** Affinity map from observations, then insights: observation + evidence count + why it matters + implication. Usability issues get a severity (0-4, as in ux-teardown-pro).
8. **Report.** One page first: decision, top 3-5 findings with evidence, recommendations with owners, confidence and limits. Detail in an appendix.

## Output Format

1. **Decision and research questions**
2. **Method** - choice, reason, limits
3. **Participants** - criteria, size, screener, incentive, consent
4. **Instrument** - guide, script with tasks, or survey
5. **Analysis plan** - how notes become findings, metrics if any
6. **Timeline** - days per phase
7. **Next step**

For synthesis requests (user brings notes or transcripts): **Findings table** (insight / evidence count / quotes / severity or impact / recommendation) -> **What we still don't know** -> **Next step**.

## Checklist

- [ ] Study tied to a named decision and deadline
- [ ] Method matches the question; limits stated
- [ ] Screener is behavioral and excludes professionals and friends of the team
- [ ] Tasks are goals with context, not instructions naming UI labels
- [ ] Questions are open, single-topic, non-leading, about past behavior
- [ ] PDPA consent covers recording, purpose, retention, withdrawal
- [ ] Kreng jai mitigations in the moderator script
- [ ] Findings report evidence counts, not percentages, for qualitative work

## Example

Input (Thai): "อยากทดสอบ flow สมัครบัตรเครดิตในแอปก่อนปล่อย มีเวลา 2 สัปดาห์"

Output (Thai, abridged):

**Decision** - ปล่อย flow ใหม่ตามกำหนด หรือแก้ก่อน ความเสี่ยงสูงสุดคือผู้ใช้กรอกข้อมูลรายได้และอัปโหลดเอกสารไม่ผ่าน

**Method** - Moderated usability test 2 รอบ รอบละ 5 คนบนมือถือของผู้เข้าร่วมเอง แก้ปัญหาระหว่างรอบ วิธีนี้บอกได้ว่าผู้ใช้ติดตรงไหนและเพราะอะไร แต่บอกไม่ได้ว่าจะมีคนติดกี่เปอร์เซ็นต์ ส่วนนั้นต้องดูจาก analytics หลังปล่อย

**Participants** - อายุ 22-45 ปี มีรายได้ประจำ ไม่เคยสมัครบัตรผ่านแอปนี้ แบ่ง 3 คนเป็นพนักงานบริษัท และ 2 คนเป็นฟรีแลนซ์ เพราะเอกสารรายได้ต่างกัน ไม่รับคนที่ทำงานด้าน UX, การตลาด หรือธนาคาร ค่าตอบแทน 800 บาทผ่านพร้อมเพย์ภายใน 3 วันหลังสัมภาษณ์

**Task ตัวอย่าง** - "สมมติว่าคุณอยากได้บัตรที่ใช้สะสมไมล์ได้ ลองสมัครให้ถึงขั้นที่ระบบบอกว่ารอผลอนุมัติ" (ไม่ใช้คำว่า "กดปุ่มสมัคร" เพราะเป็นการบอกทางให้ผู้เข้าร่วม)

**Timeline** - รับสมัครผู้เข้าร่วม 3 วัน, ทดสอบรอบแรก 1 วัน, แก้ดีไซน์ 2 วัน, ทดสอบรอบสอง 1 วัน, สรุปผล 2 วัน

## Handoff

- Issues found in a screen -> ux-teardown-pro for the fix levels
- Copy problems found in sessions -> microcopy-pro
- Accessibility research with disabled participants -> accessibility-pro
- Quantifying an issue in production -> dataviz-pro for the dashboard
- AI feature studies (trust, over-reliance) -> ai-ux-pro
