# AI Interface Patterns - Detailed Specs

## Prompt input

- Multi-line textarea, grows to 6-8 lines then scrolls. Enter sends, Shift+Enter new line on desktop; on mobile Enter inserts a line and a Send button sends.
- Thai IME: do not send on Enter while composition is active (`event.isComposing` true). Thai keyboards commit characters through composition on some platforms; sending mid-composition loses the last syllable.
- Context chips above the input show attached files, selected text, the current page or data scope; each removable.
- Attachments: show type, name, size, upload progress, and a clear error for unsupported types or sizes before sending.
- Placeholder suggests a task, not "Ask anything": "สรุปเอกสารนี้ หรือถามเรื่องในสัญญา".
- Starter prompts: 3-4, specific to the user's data and role, each completes in one tap.

## Waiting and streaming

| Phase | Spec |
| --- | --- |
| 0-300ms | Optimistically show the user's message; no indicator yet |
| 300ms to first token | Placeholder row with a subtle shimmer (reduced motion: static); label "กำลังคิด" only if waiting exceeds 1s |
| Over 3s before first token | Show elapsed time or the current step |
| Streaming | Render tokens in chunks per animation frame, not per token, to avoid jank; Markdown rendered incrementally without reflowing earlier content |
| Auto-scroll | Follow the stream until the user scrolls up; then show "Jump to latest" |
| Stop | Visible during the whole generation; stopping keeps partial output labeled "หยุดแล้ว" |

Accessibility: do not stream into a live region token by token (screen readers will stutter). Announce "กำลังสร้างคำตอบ" once, then announce completion and let the user read the message. Provide a setting to show full responses only when complete.

## Reasoning and agent steps

- Steps are real tool calls or phases, named in user terms: "ค้นหาในฐานความรู้: นโยบายคืนเงิน" (3 results), "อ่านไฟล์ invoice-0425.pdf".
- Collapsed by default after completion into one line ("ใช้ 4 ขั้นตอน, 12 วินาที"), expandable.
- Long-running agents: a task card with status (queued, running, waiting for you, done, failed), current step, elapsed time, Cancel, and a notification when done. The user can leave the page.
- Activity log: every action the agent took, with timestamps and the data it touched, available after completion.

## Approval gates

Require approval when the action is irreversible, costs money, contacts another person, publishes, deletes, changes permissions, or touches data outside the stated scope.

Approval card contains:
1. Action in plain words: "ส่งอีเมลถึงลูกค้า 48 ราย"
2. Exact target and payload preview (recipients, amount, diff of the change)
3. Reversibility: "ยกเลิกไม่ได้หลังส่ง" or "ย้อนกลับได้ภายใน 30 วัน"
4. Buttons: `Approve and send` (verb repeats the action), `Edit`, `Cancel`. Default focus on Edit or Cancel, never on Approve for destructive actions.
5. Optional "Always allow this action for this task" with clear scope; never global by default.

## Citations and sources

- Inline numbered markers right after the supported claim, linking to a source panel; hovering or focusing shows the source title and the quoted passage.
- Source list shows title, domain or document name, date, and the exact snippet used.
- When no source supports a claim, the UI must not imply one. If the system cannot cite, label the answer "ไม่มีแหล่งอ้างอิง ควรตรวจสอบก่อนใช้งาน".
- For internal documents, deep-link to the page or paragraph.

## Confidence and uncertainty

- Prefer specific signals over a generic percentage: "ไม่พบข้อมูลนี้ในเอกสาร", "พบ 2 ข้อมูลที่ขัดกัน", "ตัวเลขนี้คำนวณจากข้อมูลเดือน ต.ค. เท่านั้น".
- Show a numeric confidence only if it is calibrated and the user can act on it (classification queues, extraction fields). Highlight low-confidence fields for review rather than showing numbers everywhere.
- Never style uncertain output as authoritative (big bold numbers, green checkmarks) without a source.

## Generated content review

- Diff view for edits to existing content (inline insertions and deletions), accept or reject per change and all at once.
- Variations: 2-4 side by side for creative output, each with its own actions; remember the prompt that made them.
- Applying output: Undo available for at least one step and visible in a toast with `Undo` for 8-10s.
- Generated images and media: visible "สร้างด้วย AI" label in the UI where it is displayed, plus provenance metadata (C2PA Content Credentials) when exporting, if supported by the stack.

## Errors, refusals, limits

| Case | Copy pattern |
| --- | --- |
| Network / timeout | "ตอบไม่สำเร็จเพราะการเชื่อมต่อหลุด ข้อความของคุณยังอยู่" + `ลองอีกครั้ง` |
| Context too long | "เอกสารยาวเกินที่ระบบอ่านได้ในครั้งเดียว (เกิน 200 หน้า) ลองเลือกเฉพาะบทที่ต้องการ" |
| Policy refusal | One sentence on what cannot be done, one on what can: "ช่วยเขียนรีวิวปลอมไม่ได้ แต่ช่วยร่างข้อความขอรีวิวจากลูกค้าจริงได้" |
| Quota | "ใช้ครบ 50 ข้อความของวันนี้แล้ว จะรีเซ็ตเวลา 00:00 น." + upgrade or wait option |
| Low-quality result | Retry with a different approach, edit prompt, or report; never only "Try again" |

## Feedback

- Thumbs up / down on each response; down opens optional reason chips (ไม่ถูกต้อง, ไม่ตรงคำถาม, ไม่ปลอดภัย, อื่น ๆ) + free text.
- Feedback states what happens with it: "ใช้ปรับปรุงคุณภาพ ไม่แชร์กับผู้อื่น" or as per policy.
- Implicit signals (copy, apply, edit after apply, retry, stop) are often stronger than thumbs; design the analytics events with the UI.

## Disclosure and data

- First use and settings: what the AI can access, where processing happens, retention, training use, how to delete history.
- Label AI participants in conversations and AI-written messages sent to others ("ร่างด้วย AI, ตรวจโดย Narin").
- Sensitive inputs (ID numbers, health, financial): warn before sending to a model if the product does not need them, and redact in logs.
- Organizational admins: controls for enabling features, data scope, and audit logs.

## Voice and personality

- The assistant has a name only if it helps users refer to it; no human face or fake typing delays to simulate a person.
- Tone matches the product: neutral and concise for work tools. No apologies loops ("ขออภัยในความไม่สะดวก" every message), no emoji, no overclaiming ("ฉันมั่นใจ 100%").
