# Brief: Multi-language + Theme Switcher (ใช้ได้กับทุกโปรเจกต์)

Copy the block below and send it to any coding agent (Claude Code, Codex, Cursor, Gemini CLI). Fill in the bracketed parts, or delete lines that do not apply. If the agent has Design Samurai installed, it loads `i18n-theme-pro` from this brief.

```text
ปรับปรุงเว็บไซต์ในโปรเจกต์ปัจจุบัน [Stack: Astro / Next.js / HTML / อื่น ๆ]
โดยเพิ่มระบบ Multi-language และ Theme Switcher ให้พร้อมใช้งานจริง
ใช้ skill i18n-theme-pro จาก Design Samurai (https://github.com/nattagidgig-hash/design-samurai)

ก่อนเริ่มงาน
- อ่าน AGENTS.md, README.md และเอกสาร spec ของโปรเจกต์ [spec/SPEC.md]
- ตรวจสอบโครงสร้างและฟังก์ชันเดิมทั้งหมด รัน build และเทสต์เดิมก่อน แล้วบันทึกผลไว้
- รักษา Brand Identity, Mood & Tone และ Layout เดิม
- ห้ามเปลี่ยน Tech Stack โดยไม่จำเป็น

1. MULTI-LANGUAGE
- ปุ่ม TH / EN แบบข้อความ ด้านขวาของ Header ไม่ใช้ธงประเทศ แสดงภาษาที่ใช้อยู่ให้ชัด
- ภาษาเริ่มต้นเป็นไทย สลับได้ทันทีโดยไม่ reload จำภาษาที่เลือกไว้ใน localStorage
- แปลทุกข้อความ: Navigation, ทุก Section, Buttons, CTA, Form label, Placeholder,
  Validation และ Error, ข้อความที่สร้างจาก JavaScript, ข้อความสรุปสำหรับส่ง LINE,
  Image alt, Accessibility label, Page title และ Meta description
- ภาษาอังกฤษต้องเป็นธรรมชาติและเหมาะกับธุรกิจ รักษาน้ำเสียงของแบรนด์
- ห้ามเปลี่ยนราคา สกุลเงิน ข้อมูลธุรกิจ เบอร์โทร ลิงก์
- แยกข้อความไว้ใน dictionary ต่อภาษา (i18n/th.json, en.json) เพิ่มภาษาใหม่ได้ด้วยไฟล์เดียว
- document.documentElement.lang ต้องตรงกับภาษาที่เลือก

2. THEME (LIGHT / DARK)
- ปุ่มเดียว ไอคอน Sun / Moon จาก Lucide วางข้างปุ่มภาษา
- เปิดครั้งแรกใช้ค่า prefers-color-scheme ถ้าผู้ใช้เลือกเองให้ใช้ค่าที่ผู้ใช้เลือก และจำไว้ใน localStorage
- ห้ามมีจอกะพริบเป็นสีผิดตอนโหลด, ต้องใช้งานได้แม้ localStorage ถูกบล็อก, รองรับ prefers-reduced-motion
- ใช้ data-theme="light|dark" บน <html> และ Semantic Design Tokens ผ่าน CSS Variables
- ปรับสีทุกองค์ประกอบ: Background, Surface, Card, Text, Border, Button, Input, Nav, Footer,
  Icons, Shadows, Hover/Active/Focus/Disabled, Error/Success
- Dark Mode ออกแบบจากสีและบุคลิกของแบรนด์ ห้ามใช้ filter: invert() ห้ามกลับสีภาพถ่ายและโลโก้

3. UI / UX
- Desktop: มุมขวาของ Header เว้นระยะจาก Navigation ให้เหมาะสม
- Mobile: เข้าถึงปุ่มได้ง่าย ไม่บังโลโก้หรือ CTA ไม่มี horizontal overflow พื้นที่กดอย่างน้อย 44 x 44 px
- Keyboard ได้ครบ, Focus visible, aria-label ตามภาษาปัจจุบัน, aria-pressed, contrast ผ่าน WCAG 2.2 AA

4. TECHNICAL
- [Static / SSR] + Vanilla JavaScript หรือ state ของ framework เดิม
- ไม่เพิ่ม Backend, Database, Translation API, API Key หรือค่าใช้จ่ายรายเดือน
- หลีกเลี่ยง dependency ที่ไม่จำเป็น และต้องใช้งาน offline ได้
- [ถ้ามี] รักษาการ export เป็น HTML ไฟล์เดียว และปรับ [tools/export.mjs, tools/tokens.mjs] ให้รองรับระบบใหม่
- การสลับภาษาและ Theme ต้องไม่ล้างค่าที่ผู้ใช้กรอกหรือเลือกไว้ และต้องไม่กระทบกันเอง
- รักษาฟังก์ชันเดิมทั้งหมด และทำ Component ให้นำกลับไปใช้ซ้ำได้

5. TESTING
- ทดสอบครบ 4 สถานะ (TH/EN x Light/Dark) ที่ความกว้าง 320, 375, 390, 768, 1024, 1440 px
- ไม่มีข้อความตกหล่น ไม่มี translation key แสดงบนหน้า ภาษาอังกฤษไม่ทำ layout เสีย
- Refresh แล้วยังจำค่าได้, storage ถูกบล็อกแล้วยังใช้ได้, ปิด JavaScript แล้วยังอ่านเนื้อหาไทยได้
- ไม่มี console error, build ผ่าน, ไฟล์ที่ export ยังสลับภาษาและ theme ได้
- เพิ่ม automated tests และปรับเทสต์เดิมให้เข้ากับโครงสร้างใหม่ ห้ามลบเทสต์เพียงเพื่อให้ผ่าน

6. DELIVERABLES
- Source code, translation files, LanguageSwitcher, ThemeSwitcher, design tokens ที่อัปเดต,
  automated tests, HTML demo สำหรับส่งลูกค้า, README และ SPEC ที่อัปเดต
- รายงานผลการทดสอบตามจริง: อะไรผ่าน อะไรยังไม่ได้ทดสอบ เพราะอะไร
- ถ้าพบปัญหาให้แก้แล้วทดสอบซ้ำจนผ่าน
- ยังไม่ต้อง Deploy หรือ Publish
```

## How the skill maps the brief

| Brief section | Where it is implemented |
| --- | --- |
| 1 Multi-language | `assets/kit/prefs.js`, `references/i18n.md`, `check-i18n.mjs` |
| 2 Theme | `assets/kit/prefs-init.js`, `references/theme.md`, Samurai `tokens.css` |
| 3 UI / UX | `assets/kit/switchers.html`, `switchers.css`, layout-pro for header breakpoints |
| 4 Technical | `references/framework-recipes.md`, `assets/kit/demo/build.mjs` for export |
| 5 Testing | `assets/kit/prefs.spec.ts`, `references/testing.md` |
| 6 Deliverables | SKILL.md Output Format and the report format in `references/testing.md` |
