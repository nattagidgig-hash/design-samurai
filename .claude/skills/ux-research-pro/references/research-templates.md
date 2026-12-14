# Research Templates

## Screener (behavioral, 5-8 questions)

Rules: ask what people did, not what they are; hide the study topic among options; put disqualifiers early; no yes/no questions that reveal the "right" answer.

| # | Question | Accept | Reject |
| --- | --- | --- | --- |
| 1 | ทำงานในสายงานใดต่อไปนี้ (เลือกได้หลายข้อ): การตลาด / ออกแบบ UX/UI / ไอที / การเงินการธนาคาร / ค้าปลีก / อื่น ๆ | ค้าปลีก, อื่น ๆ | การตลาด, UX/UI, ไอที (ตามโจทย์) |
| 2 | ใน 3 เดือนที่ผ่านมา คุณจองที่พักออนไลน์กี่ครั้ง: 0 / 1-2 / 3-5 / มากกว่า 5 | 1-2, 3-5 | 0 |
| 3 | ครั้งล่าสุดที่จอง ใช้ช่องทางใด (แอปหรือเว็บ ระบุชื่อ) | Mix per quota | - |
| 4 | เคยเข้าร่วมการสัมภาษณ์หรือทดสอบแอปภายใน 6 เดือนที่ผ่านมาหรือไม่ | ไม่เคย | เคย |
| 5 | ใช้มือถือรุ่นใด (iOS / Android) | Quota 50/50 | - |
| 6 | Open-ended articulation check: "เล่าการจองที่พักครั้งล่าสุดให้ฟังสั้น ๆ" | Clear, specific | One word |

## Consent (PDPA) - minimum content

- Purpose of the study and who runs it
- What is recorded (screen, audio, face) and why
- Who will see raw recordings; that reports use anonymized quotes
- Retention period and deletion date
- Voluntary participation; can stop or withdraw data at any time without losing the incentive
- Contact for data requests
- Separate checkbox for recording, separate checkbox for using clips in internal presentations

## Interview guide (60 minutes)

| Part | Time | Content |
| --- | --- | --- |
| Warm-up | 5 min | Introduce as a neutral researcher, consent check, "ไม่มีคำตอบถูกหรือผิด เราทดสอบระบบ ไม่ได้ทดสอบคุณ" |
| Context | 10 min | Role, routine, tools used today for the job |
| Last time story | 25 min | "เล่าครั้งล่าสุดที่คุณ... ให้ฟังตั้งแต่ต้น" then probe: what happened next, what was hard, what did you do instead, what did it cost |
| Priorities | 10 min | Compare pains they mentioned; which would they fix first and why |
| Wrap-up | 5 min | "มีอะไรที่ควรถามแต่ยังไม่ได้ถามไหม", incentive, thanks |

Question rules:
- Past behavior over future intention: "ครั้งล่าสุดทำอย่างไร" beats "ถ้ามีฟีเจอร์นี้จะใช้ไหม" (people over-predict future use).
- One topic per question; open (อย่างไร, ทำไม, เล่าให้ฟัง) rather than closed (ใช่ไหม).
- Neutral probes: "เล่าเพิ่มอีกนิด", "ตอนนั้นคิดอะไรอยู่", silence for 3-5 seconds.
- Never pitch the solution during discovery interviews.

## Usability test script (45 minutes)

1. Intro (5 min): neutral role, think-aloud explanation with a short demo on an unrelated site, consent check.
2. Background (5 min): two questions about their current behavior.
3. Tasks (25 min): 4-6 tasks, easiest first.
4. Debrief (10 min): SEQ after each task, SUS at the end if benchmarking, "ส่วนไหนที่ทำให้ลังเลที่สุด".

Task writing:
- Goal + context + end state: "คุณมีงบไม่เกิน 2,000 บาทต่อคืน อยากพักเชียงใหม่ 12-14 ธ.ค. กับเพื่อน 1 คน ลองหาที่พักและไปให้ถึงหน้าชำระเงิน"
- Never use UI labels from the screen ("กดปุ่มจอง" tells them where to go).
- Define success criteria before the session (reached payment page with correct dates and guests).

Moderator rules: do not help unless the participant is stuck for 2 minutes or asks to stop; answer questions with questions ("คุณคิดว่าน่าจะเป็นอะไร"); note hesitation, backtracking, misclicks, and verbatim quotes with timestamps.

## Metrics

| Metric | How | Notes |
| --- | --- | --- |
| Task success | Binary per task against predefined criteria | Report as "4 of 5" in qualitative rounds |
| Time on task | From task read to success | Use geometric mean or median; skip in think-aloud sessions |
| SEQ | "งานนี้ยากหรือง่ายแค่ไหน" 1-7 after each task | Average around 5.5 in published benchmarks |
| SUS | 10 standard items, 1-5 scale. Odd items: score - 1. Even items: 5 - score. Sum x 2.5 = 0-100 | Average around 68; use a validated Thai translation and keep item wording fixed |
| Error rate | Errors per task | Define what counts as an error first |

## Survey rules

- Start from the decision and the analysis plan; every question maps to a research question.
- One concept per question; balanced scales with a midpoint and "ไม่แน่ใจ / ไม่เกี่ยวข้อง" when valid.
- Randomize option order (except ordinal scales); avoid grids longer than 5 rows on mobile.
- Screen with behavior, not identity; add one attention check for paid panels.
- Margin of error at 95% confidence: about +/-10% with 100 responses, +/-5% with 385 (large populations, simple random sample). Convenience samples (social media) do not support population claims.
- Keep under 10 minutes; show progress; Thai first with English only if the audience is bilingual.

## Synthesis

1. Export observations to one board: one sticky per observation (participant ID, timestamp, quote or behavior).
2. Cluster bottom-up; name clusters with full sentences ("ผู้ใช้ไม่แน่ใจว่าราคารวมค่าธรรมเนียมแล้ว"), not topics ("ราคา").
3. Count participants per cluster, not stickies.
4. Write insights: **Observation** -> **Evidence** (n of N, quotes) -> **Why it matters** (link to the decision or metric) -> **Recommendation**.
5. Rate confidence: high (consistent across segments and methods), medium, low (one segment or one method).

## One-page report

| Section | Content |
| --- | --- |
| Decision | What the team must decide and by when |
| What we did | Method, participants, dates (one line) |
| Findings | Top 3-5, each with evidence count and one quote |
| Recommendations | Action, owner, priority |
| Confidence and limits | What this study cannot tell |
| Appendix | Full issue list with severity, clips, raw notes link |
