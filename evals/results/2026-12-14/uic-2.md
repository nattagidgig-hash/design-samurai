**Decision** - `Input / Phone` สำหรับเบอร์ไทย: Size L (48px) บนมือถือ, Size M (40px) บนเดสก์ท็อป, `type="tel"` + `autocomplete="tel-national"` รับได้ทั้ง `0812345678`, `081-234-5678` และ `+66 81 234 5678` แล้ว normalize เอง จัดรูปแบบเป็น `081-234-5678` ตอน blur (ไม่จัดระหว่างพิมพ์) และเก็บค่าเป็น E.164 `+66812345678`

Assumed: Web responsive, Light + Dark, ฟอร์มที่ต้องการเบอร์มือถือไทย (เช่น สมัครสมาชิก หรือส่ง OTP) ถ้ารับเบอร์บ้านด้วยหรือต้องรองรับหลายประเทศ ให้ดูหัวข้อ Variant ท้าย Spec

## 1. Anatomy

| # | Part | Required | หมายเหตุ |
| --- | --- | --- | --- |
| 1 | Label | ใช่ | "เบอร์โทรศัพท์มือถือ" อยู่เหนือช่องเสมอ ไม่ใช้ placeholder แทน label |
| 2 | Field container | ใช่ | border + surface |
| 3 | Leading icon `phone` | ไม่ | Lucide, ใช้เมื่อฟอร์มมีหลาย field ที่ต้องแยกด้วยสายตา |
| 4 | Value / Placeholder | ใช่ | placeholder เป็นตัวอย่าง `081-234-5678` |
| 5 | Trailing status icon | ตาม state | `loader-circle` (Validating), `circle-check` (Verified) |
| 6 | Helper text | แนะนำ | บอกว่าใช้เบอร์ทำอะไร เช่น "ใช้รับรหัส OTP" |
| 7 | Error message | ตาม state | แทนที่ helper ในตำแหน่งเดิม ไม่ดัน layout เพิ่ม |

## 2. Spec

| Property | Size M (desktop) | Size L (mobile) |
| --- | --- | --- |
| Height | 40px | 48px |
| Padding X | 12px (`space-12`) | 16px (`space-16`) |
| Radius | `radius-md` 8px | `radius-md` 8px |
| Value font | 14px / 400 (`font-size-sm`) | 16px / 400 (`font-size-md`) ต่ำกว่านี้ iOS Safari จะ zoom ตอน focus |
| Value feature | `font-variant-numeric: tabular-nums` | เหมือนกัน |
| Leading icon | 16px, stroke 1.5px, gap 8px | 18px, stroke 1.5px, gap 8px |
| Trailing icon | 16px, gap 8px | 18px, gap 8px |
| Label | 14px / 500, margin-bottom 8px (`space-8`), line-height 1.45 | เหมือนกัน |
| Helper / Error | 14px / 400, margin-top 4px (`space-4`), line-height 1.7 (Thai body) | เหมือนกัน |
| Width | 240-320px (พอสำหรับ 12 ตัวอักษร + icon), ไม่เต็มบรรทัดบนเดสก์ท็อป | เต็มความกว้าง, ขอบข้าง 16px |
| Hit area | ทั้ง container + label คลิกแล้ว focus ช่อง (24 x 24 ผ่าน WCAG 2.5.8) | 48px สูง ผ่าน 44pt iOS / 48dp Android |

### Input attributes

| Attribute | ค่า | เหตุผล |
| --- | --- | --- |
| `type` | `tel` | เปิด keypad ตัวเลขบนมือถือ, ไม่ใช้ `number` (ตัด 0 นำหน้า, มีปุ่มลูกศร, รับ `e`) |
| `inputmode` | `tel` | ระบุซ้ำให้ชัด รวม `+` บน keypad |
| `autocomplete` | `tel-national` | browser เติม `0812345678` ตรงรูปแบบไทย (WCAG 1.3.5) ถ้าใช้ `tel` จะได้ `+66...` ซึ่งระบบต้อง normalize ได้อยู่แล้ว |
| `name` | `phone` | ให้ password manager / autofill จับคู่ได้ |
| `maxlength` | ไม่ใส่ | ตัดค่าที่ paste มาแบบเงียบ ๆ เช่น `+66 81 234 5678` (16 ตัว) ใช้ validation แทน |
| `pattern` | ไม่ใส่ | ข้อความ error ของ browser เป็นภาษาเครื่อง ใช้ข้อความของเราเอง |
| `required` / `aria-required` | ตามฟอร์ม | ถ้า optional ให้เขียน "(ไม่บังคับ)" ต่อท้าย label |

### Normalize และ Validation

| ขั้น | กฎ |
| --- | --- |
| 1. Clean | ตัดช่องว่าง, `-`, `(`, `)`, `.` ทิ้ง เก็บ `+` เฉพาะตัวแรก |
| 2. Country code | `+66` หรือ `66` นำหน้า 9 หลัก -> แทนด้วย `0` |
| 3. Mobile | `^0[689]\d{8}$` (10 หลัก ขึ้นต้น 06, 08, 09) |
| 4. Landline (ถ้ารับ) | `^0[2-7]\d{7}$` (9 หลัก) |
| 5. Display | Mobile `0XX-XXX-XXXX`, Bangkok `02-XXX-XXXX`, ต่างจังหวัด `0XX-XXX-XXX` |
| 6. Store / API | E.164 `+66XXXXXXXXX` |

- Validate on blur, re-validate ทุก input หลังเกิด error ครั้งแรก เพื่อให้ error หายทันทีที่แก้ถูก
- ไม่ validate ช่องว่างระหว่างที่ผู้ใช้ยังพิมพ์ และไม่ขึ้น error "กรอกเบอร์" แค่เพราะ Tab ผ่านช่องว่างครั้งแรก ให้ขึ้นตอน submit
- ไม่บล็อกการพิมพ์ตัวอักษรด้วย `keydown` (screen reader อ่านว่าพิมพ์แล้วแต่ไม่มีอะไรเกิดขึ้น) รับไว้แล้วแจ้ง error ตอน blur
- จัดรูปแบบตอน blur เท่านั้น การใส่ `-` ระหว่างพิมพ์ทำให้ caret กระโดดเวลาแก้ตัวเลขกลางเบอร์

## 3. Tokens

| Part | Token | Light | Dark |
| --- | --- | --- | --- |
| Label | `color-text` | #0F172A | #F8FAFC |
| Container fill | `color-bg-surface` | #FFFFFF | #1E293B |
| Border (Default) | `color-border-input` | #64748B | #94A3B8 |
| Value text | `color-text` | #0F172A | #F8FAFC |
| Placeholder | `color-text-muted` | #475569 | #94A3B8 |
| Leading icon | `color-icon-muted` | #64748B | #94A3B8 |
| Helper text | `color-text-muted` | #475569 | #94A3B8 |
| Focus ring | `color-border-focus` | #2563EB | #60A5FA |
| Error border | `color-border-error` | #DC2626 | #F87171 |
| Error fill (optional) | `color-bg-error` | #FEF2F2 | #450A0A |
| Error text + icon | `color-text-error` | #B91C1C | #F87171 |
| Verified icon + text | `color-text-success` | #15803D | #4ADE80 |
| Disabled fill | `color-bg-disabled` | #F1F5F9 | #1E293B |
| Disabled text / border | `color-text-disabled` / `color-border` | #94A3B8 / #E2E8F0 | #64748B / #334155 |
| Read-only fill | `color-bg-subtle` | #F8FAFC | #020617 |

### Contrast (จาก token-tables.md ของ design-system-pro)

| Pair | Target | Light | Dark |
| --- | --- | --- | --- |
| `color-text` on `color-bg-surface` | 4.5:1 (1.4.3) | 17.85 | 13.98 |
| `color-text-muted` on `color-bg-surface` (placeholder, helper) | 4.5:1 (1.4.3) | 7.58 | 5.71 |
| `color-border-input` on `color-bg-surface` | 3:1 (1.4.11) | 4.76 | 5.71 |
| `color-border-focus` on `color-bg-surface` | 3:1 (2.4.13) | 5.17 | 5.75 |
| `color-border-error` on `color-bg-surface` | 3:1 (1.4.11) | 4.83 | 5.29 |
| `color-text-error` on `color-bg-surface` | 4.5:1 (1.4.3) | 6.47 | 5.29 |
| `color-text-error` on `color-bg-error` | 4.5:1 (1.4.3) | 5.91 | 5.84 |
| `color-text-success` on `color-bg-surface` | 4.5:1 (1.4.3) | 5.02 | 8.40 |
| `color-icon-muted` on `color-bg-surface` | 3:1 (1.4.11) | 4.76 | 5.71 |

ข้อสังเกต: ใน Dark `color-bg-disabled` มีค่าเท่ากับ `color-bg-surface` (#1E293B) Disabled จึงแยกจาก Default ด้วยสี fill ไม่ได้ ต้องอาศัย border `color-border` + ข้อความ `color-text-disabled` + เหตุผลใต้ช่อง หรือขอ token ใหม่จาก design-system-pro

## 4. States

| State | Visual (tokens) | Behavior |
| --- | --- | --- |
| Default (empty) | border 1px `color-border-input`, placeholder `color-text-muted`, helper ใต้ช่อง | - |
| Hover | ไม่เปลี่ยนสี, `cursor: text` | `@media (hover: hover)` เท่านั้น ระบบยังไม่มี `color-border-input-hover` ถ้าต้องการให้ขอจาก design-system-pro อย่าใช้ `color-border-focus` เพราะจะดูเหมือน Focus |
| Focus | ring 2px `color-border-focus` offset 0 (outline ทับ border), transition 150ms `easing-standard` | ช่องข้อความแสดง focus ทั้งจาก mouse และ keyboard, ห้าม `outline: none`, ห้ามถูก `overflow: hidden` ของ parent ตัด (WCAG 2.4.7, 2.4.11) |
| Filled | value `color-text` ในรูปแบบ `081-234-5678` | จัดรูปแบบตอน blur, ค่าที่ส่ง API เป็น `+66812345678` |
| Autofilled | ใช้ token เดิม, override `:autofill` background ของ browser ให้เป็น `color-bg-surface` | normalize ค่าที่ autofill มาทันที (event `input`) |
| Error - empty required | border `color-border-error`, fill `color-bg-error` (optional), icon `circle-alert` 16px + ข้อความ `color-text-error` | แสดงตอน submit, `aria-invalid="true"`, focus ย้ายไปช่องแรกที่ผิด |
| Error - invalid format | เหมือนด้านบน | แสดงตอน blur, ค่าที่พิมพ์ยังอยู่ครบ ไม่ล้างช่อง |
| Error + Focus | border `color-border-error` คงอยู่ + ring `color-border-focus` | error หายทันทีเมื่อค่าถูก (re-validate on input) |
| Validating (server) | trailing `loader-circle` 18px `color-icon-muted`, หมุนด้วย `easing-linear` | เมื่อต้องเช็คว่าเบอร์ซ้ำหรือไม่ ช่องยังแก้ได้, debounce 400ms หลังพิมพ์ครบ, ประกาศผลผ่าน live region `role="status"` ไม่ใช้ `aria-busy` บน input |
| Verified (optional) | trailing `circle-check` 18px + ข้อความ "ยืนยันเบอร์แล้ว" `color-text-success` | หลังยืนยัน OTP เท่านั้น ห้ามใช้สีเขียวอย่างเดียว (WCAG 1.4.1) |
| Read-only | fill `color-bg-subtle`, border `color-border`, text `color-text` | ยัง focus และ copy ได้ (`readonly`), มีลิงก์ "เปลี่ยนเบอร์" แยกเป็นปุ่ม |
| Disabled | fill `color-bg-disabled`, border `color-border`, text `color-text-disabled` | ใช้เมื่อไม่มีทางเลือกเท่านั้น ใส่เหตุผลใน helper เช่น "แก้ไขเบอร์ได้หลังยืนยันอีเมล" (`color-text-disabled` ได้รับยกเว้นเรื่อง contrast แต่เหตุผลต้องใช้ `color-text-muted`) |

ลำดับ priority เมื่อหลาย state ทับกัน: Disabled > Error > Validating > Verified > Filled > Default; Focus ซ้อนได้กับทุก state ยกเว้น Disabled

## 5. Content (ร่าง ให้ microcopy-pro เกลาต่อ)

| จุด | ข้อความ |
| --- | --- |
| Label | เบอร์โทรศัพท์มือถือ |
| Placeholder | 081-234-5678 |
| Helper | ใช้รับรหัส OTP เพื่อยืนยันตัวตน |
| Error - ว่าง | กรอกเบอร์โทรศัพท์มือถือ |
| Error - หลักไม่ครบ / เกิน | เบอร์มือถือมี 10 หลัก เช่น 081-234-5678 |
| Error - ไม่ใช่เบอร์มือถือ | เบอร์มือถือขึ้นต้นด้วย 06, 08 หรือ 09 |
| Error - มีตัวอักษร | ใส่เฉพาะตัวเลข เช่น 0812345678 |
| Error - ซ้ำ (server) | เบอร์นี้ใช้สมัครไว้แล้ว เข้าสู่ระบบแทน (เป็นลิงก์) |

- Error บอกว่าต้องแก้อย่างไรพร้อมตัวอย่าง (WCAG 3.3.3) ไม่ใช่แค่ "รูปแบบไม่ถูกต้อง"
- ข้อความ error ยาวได้ 2 บรรทัด wrap ไม่ใช้ ellipsis

## 6. Accessibility

| หัวข้อ | Spec |
| --- | --- |
| Element | native `<input type="tel">` + `<label for>` (accessible name มาจาก label) |
| Description | `aria-describedby="phone-helper"` ปกติ, เปลี่ยนเป็น `phone-error` เมื่อ error |
| Invalid | `aria-invalid="true"` เฉพาะเมื่อแสดง error อยู่ (WCAG 3.3.1, 4.1.2) |
| Keyboard | Tab เข้า/ออก, แก้ไขข้อความตามปกติ, ไม่ดัก key ใด ๆ, paste ได้เสมอ |
| Announcement | error ตอน blur อ่านผ่าน `aria-describedby` เมื่อกลับมา focus, error ตอน submit ใช้ error summary + focus ช่องแรกที่ผิด, ผล server check ผ่าน `role="status"` |
| Screen reader | VoiceOver อ่านเลข `0812345678` เป็นจำนวน ให้ display แบบมีขีดเพื่อให้อ่านทีละกลุ่ม |
| Redundant entry | ถ้ามีเบอร์ในโปรไฟล์แล้ว ให้ prefill ไม่ถามซ้ำ (WCAG 3.3.7) |
| Target | 48px (L) / 40px (M) + label คลิกได้ ผ่าน WCAG 2.5.8 |

### Variant ที่อาจต้องใช้

- `Input / Phone / Landline` - ใช้ regex เบอร์บ้านร่วมด้วย, label "เบอร์โทรศัพท์", error "เบอร์มี 9 หรือ 10 หลัก"
- `Input / Phone / International` - เพิ่ม country select (`+66` เป็นค่าเริ่มต้น) เป็น native `<select>` แยกต่างหากซ้ายมือ พร้อม `aria-label="รหัสประเทศ"`, `autocomplete="tel-country-code"` และช่องเบอร์เปลี่ยนเป็น `autocomplete="tel-national"`; ใช้ library เช่น libphonenumber ในการ validate แทน regex

## 7. Do / Dont

- **Do** รับ `+66 81 234 5678` ที่ผู้ใช้ copy มาจาก LINE แล้วแปลงเป็น `081-234-5678` ให้เอง
- **Do** เก็บค่าที่ผู้ใช้พิมพ์ไว้ครบเมื่อ error และบอกตัวอย่างที่ถูกต้องในข้อความ error
- **Dont** ใช้ `type="number"` - เลข 0 นำหน้าหาย และ scroll wheel บนเดสก์ท็อปเปลี่ยนค่าได้
- **Dont** ใส่ input mask `0__-___-____` ที่บังคับรูปแบบตั้งแต่ตัวแรก - paste ค่า `+66` ไม่ได้ และ screen reader อ่านขีดล่างทุกตัว

## Next step

- microcopy-pro: เกลาข้อความ label, helper และ error ทั้ง 5 แบบ พร้อมเวอร์ชันภาษาอังกฤษ
- design-system-pro: ตัดสินใจเรื่อง `color-border-input-hover` และ Disabled ใน Dark ที่ fill เท่ากับ surface
- designer-to-code-pro: สร้าง component ด้วย shadcn/ui `Input` + ฟังก์ชัน normalize/validate ตามตารางด้านบน
