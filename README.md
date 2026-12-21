# Design Samurai

**One Skill. One Cut. One Ship.**

Agent Skills pack สำหรับงานออกแบบ UX/UI ตั้งแต่วิเคราะห์หน้าจอ วาง Design System เขียน Spec ไปจนถึงส่งโค้ดจริง คำตอบออกมาเป็นภาษาไทยที่อ่านเป็นธรรมชาติ แต่ชื่อคอมโพเนนต์ Token และโค้ดยังเป็นภาษาอังกฤษตามมาตรฐานของวงการ

ใช้ได้กับ Claude Code, Codex, Cursor, Gemini CLI / Antigravity, Hermes และเครื่องมืออื่นที่รองรับมาตรฐาน [Agent Skills](https://agentskills.io)

## มีอะไรในแพ็กนี้

| Skill | ใช้เมื่อ |
| --- | --- |
| `design-system-pro` | สร้างหรือ audit Design System, Token (W3C DTCG), Light/Dark, Figma Variables, ตั้งชื่อคอมโพเนนต์ ควรเริ่มที่สกิลนี้ |
| `ui-component-pro` | Spec คอมโพเนนต์: ขนาด, State, Token ของแต่ละส่วน, คีย์บอร์ด, ARIA |
| `ux-teardown-pro` | วิเคราะห์หน้าจอจริงพร้อมหลักฐาน ให้คะแนนความรุนแรง และวิธีแก้ 3 ระดับ |
| `microcopy-pro` | ข้อความบนปุ่ม, error, empty state, permission prompt, UX writing ภาษาไทย |
| `motion-ux-pro` | Motion spec ที่มี Token, เวอร์ชัน reduced motion และโค้ด (CSS, View Transitions, Motion) |
| `designer-to-code-pro` | Figma เป็นโค้ดด้วย Next.js + Tailwind v4 + shadcn/ui, prompt สำหรับ AI coding tool, Figma MCP |
| `accessibility-pro` | ตรวจ WCAG 2.2 AA ทั้งจากดีไซน์และจากโค้ด รวมถึงการทดสอบ screen reader ภาษาไทย |
| `ai-ux-pro` | ออกแบบฟีเจอร์ AI: แชต, copilot, agent, streaming, citation, ขั้นตอนให้ผู้ใช้อนุมัติ |
| `layout-pro` | Grid, breakpoint, container query, fluid type, safe area, layout ของ dashboard |
| `dataviz-pro` | เลือกชนิดกราฟ, สีของข้อมูล, KPI card, dashboard ที่อ่านได้ในไม่กี่วินาที |
| `i18n-theme-pro` | เพิ่มปุ่มสลับภาษา TH/EN และ Light/Dark ให้เว็บที่มีอยู่แล้วทุก stack พร้อมชุดโค้ด, ตัวตรวจคำแปล และเทสต์ 4 สถานะ x 6 ความกว้าง |
| `ux-research-pro` | วางแผนรีเสิร์ช, screener, สคริปต์ usability test, แบบสอบถาม, สรุป insight ให้เหมาะกับผู้ใช้ไทย |

## สิ่งที่มาพร้อมแพ็ก

- **Token set พร้อมใช้** ใน `skills/design-system-pro/assets/tokens/` เป็นไฟล์ JSON ตามมาตรฐาน W3C DTCG 2025.10 แบ่งเป็น primitive, semantic (Light/Dark) และ base ทุกคู่สีที่ต้องผ่าน WCAG AA (58 คู่ x 2 โหมด) มีสคริปต์คำนวณ contrast ยืนยันแล้ว
- **tokens.css** สำหรับ Tailwind CSS v4 ที่เชื่อมกับตัวแปรของ shadcn/ui ไว้ให้แล้ว ใช้คลาสอย่าง `bg-fill`, `text-fg-muted`, `border-line-input`, `ring-focus` ได้ทันที
- **คู่มือ Thai typography** ครอบคลุมการเลือกฟอนต์, line height, การตัดคำ, การแสดงวันที่แบบ พ.ศ. และสกุลเงินบาท
- **CI** ตรวจ contrast, ตรวจว่ากฎกลางตรงกันทุกสกิล, ตรวจไม่ให้มี hex หรือ emoji หลุดเข้าไป และทดสอบตัวติดตั้ง

## ติดตั้ง

```bash
git clone https://github.com/nattagidgig-hash/design-samurai.git
cd design-samurai
./install.sh                         # ติดตั้งให้ทุก agent ในเครื่อง
./install.sh --only claude           # เฉพาะ Claude Code
./install.sh --project ~/my-app      # ติดตั้งเพิ่มลงในโปรเจกต์ (.claude/skills และ .agents/skills)
./install.sh --uninstall             # ถอนการติดตั้ง
```

| Agent | ตำแหน่งที่ติดตั้ง | วิธีเรียกใช้ |
| --- | --- | --- |
| Claude Code | `~/.claude/skills/` | `/design-system-pro ทำ token ให้แอปธนาคาร` หรือพิมพ์งานตรง ๆ แล้ว Claude จะเลือกสกิลเอง |
| Codex | `~/.agents/skills/` | `$design-system-pro ทำ token ให้แอปธนาคาร` |
| Gemini CLI / Antigravity | `~/.gemini/antigravity/skills/` | `/design-system-pro` หรือเลือกจาก Skills panel |
| Hermes | `~/.hermes/skills/` | พิมพ์งานตรง ๆ หรือ `/design-system-pro` |
| เครื่องมือที่ยังไม่รองรับ Skills | - | `Use skill design-system-pro from skills/design-system-pro/SKILL.md` แล้วตามด้วยงาน |

## ลำดับการใช้งานที่แนะนำ

1. `ux-teardown-pro` วิเคราะห์หน้าจอปัจจุบัน หาปัญหาที่รุนแรงที่สุดก่อน
2. `design-system-pro` วาง Token และหลักการตั้งชื่อ
3. `layout-pro` วาง grid และกำหนดพฤติกรรม responsive
4. `ui-component-pro` เขียน Spec คอมโพเนนต์ให้ครบทุก State
5. `microcopy-pro` เขียนข้อความบนหน้าจอ
6. `motion-ux-pro` ทำ motion ที่บอกผู้ใช้ว่าเกิดอะไรขึ้น
7. `accessibility-pro` ตรวจ WCAG 2.2 AA
8. `designer-to-code-pro` แปลงเป็นโค้ด แล้วใช้ `ux-teardown-pro` ตรวจเว็บที่เปิดใช้งานจริง

[แนวทางตัดสินใจออกแบบเว็บ](skills/layout-pro/references/web-design-decisions.md) อยู่ใน `layout-pro` ครอบคลุมขอบมน ลำดับความเด่น ปุ่ม ทิศทางการเลื่อน และการเล่นวิดีโอ

## ตรวจหน้าเว็บและประเมินสกิล

- [Visual QA](skills/ux-teardown-pro/references/visual-qa.md) ครอบคลุมภาพเต็มหน้าบนมือถือและเดสก์ท็อป เส้นทางใช้งาน คีย์บอร์ด และการตรวจซ้ำหลังแก้
- [Benchmark เว็บ 4 ประเภท](evals/web-benchmark.md) มีโจทย์ เกณฑ์ให้คะแนนจากหลักฐาน และวิธีเปรียบเทียบงานที่ใช้กับงานที่ไม่ใช้สกิล

`ai-ux-pro` และ `dataviz-pro` ใช้เมื่องานมีฟีเจอร์ AI หรือมีกราฟ/dashboard ส่วน `ux-research-pro` ใช้ก่อนออกแบบ (หาโจทย์) และหลังทำ prototype (ทดสอบกับผู้ใช้จริง)

## กฎของซามูไร

กฎทั้งหมดอยู่ใน `shared/samurai-rules.md` และถูกใส่ลงในทุกสกิลอัตโนมัติ สรุปสั้น ๆ คือ

- ตอบเป็นภาษาไทย แต่ชื่อคอมโพเนนต์ ชื่อ Token และโค้ดยังเป็นภาษาอังกฤษ
- ใช้โจทย์และแบรนด์เป็นจุดเริ่มต้น ตรวจ Accessibility และการใช้งาน แล้วใช้รูปแบบโปรเจกต์ก่อนเติมด้วยค่าเริ่มต้นของซามูไร
- ใช้หลักฐานรองรับข้อเท็จจริงและอธิบายเหตุผลของข้อเสนอออกแบบ ห้ามแต่งตัวเลข ผลลัพธ์ธุรกิจ รีวิว หรือแหล่งอ้างอิง
- เลือก emoji และไอคอนตามบริบท โดยใช้ Lucide เมื่อยังไม่มีชุดไอคอน ระบุชื่อสกิลที่ใช้ร่วมกัน

## สำหรับผู้พัฒนาแพ็ก

```bash
python3 scripts/tokens.py build   # แก้ JSON ของ token แล้วสร้างตาราง + CSS ใหม่ พร้อมตรวจ contrast
python3 scripts/sync.py           # อัปเดตกฎกลางในทุกสกิล และ mirror ไป .claude/skills, .agents/skills
python3 scripts/lint.py           # ตรวจ frontmatter, ความยาว, hex, emoji, ไฟล์อ้างอิง
python3 scripts/grade.py <skill> <case-id> answer.md   # ตรวจคำตอบจริงกับ evals/evals.json
```

รายละเอียดอยู่ใน `CONTRIBUTING.md` และประวัติการเปลี่ยนแปลงอยู่ใน `CHANGELOG.md`

## License

[MIT](LICENSE) - ใช้ แก้ไข และนำไปใช้เชิงพาณิชย์ได้ โดยต้องคงข้อความลิขสิทธิ์ในไฟล์ `LICENSE` ไว้
