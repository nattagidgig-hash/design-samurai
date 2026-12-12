# Thai UX Writing Guide

## Register

| Context | Register | Example |
| --- | --- | --- |
| Buttons, tabs, menu items | Bare verb phrase, no particles, no pronoun | `ดูรายละเอียด`, `เพิ่มลงตะกร้า` |
| Labels, headings | Noun phrase | `ที่อยู่จัดส่ง`, `วิธีชำระเงิน` |
| Helper, error, toast | Neutral polite, คุณ only when needed for clarity | "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร" |
| Marketing, onboarding | Warmer, may address คุณ | "เริ่มจองที่พักแรกของคุณได้เลย" |
| Legal, finance, government | Formal, full terms | "ข้าพเจ้ายินยอมให้เปิดเผยข้อมูลส่วนบุคคล..." only where legally required |

Avoid in product UI: ครับ/ค่ะ/นะคะ on labels, กรุณา before every instruction (use it once, for requests that cost the user something), ทำการ + verb ("ทำการบันทึก" -> "บันทึก"), การ + verb as a button ("การชำระเงิน" is a heading, `ชำระเงิน` is a button).

## Translation traps

| English | Literal Thai (avoid) | Natural Thai |
| --- | --- | --- |
| Submit | ส่ง / ยื่น | Verb of the real outcome: `ส่งใบสมัคร`, `ยืนยันคำสั่งซื้อ` |
| Sign in / Log in | ลงชื่อเข้าใช้ / ล็อกอิน | Pick one product-wide; `เข้าสู่ระบบ` is most common |
| Account | บัญชี | Fine, but in banking it means bank account; use `บัญชีผู้ใช้` to disambiguate |
| Settings | การตั้งค่า | `ตั้งค่า` (shorter, standard on iOS and Android Thai) |
| Something went wrong | มีบางอย่างผิดพลาด | Say what: "บันทึกไม่สำเร็จ เพราะการเชื่อมต่อหลุด ลองอีกครั้ง" |
| You have no items | คุณไม่มีรายการ | "ยังไม่มีรายการ" + action |
| Are you sure? | คุณแน่ใจหรือไม่ | State the consequence: "ลบโปรเจกต์นี้? ไฟล์ 12 ไฟล์จะถูกลบถาวร" |
| Cancel (dialog) vs Cancel booking | ยกเลิก / ยกเลิก | Dialog dismiss: `ไม่ใช่ตอนนี้` or `ปิด`; destructive: `ยกเลิกการจอง` |

## Loanwords

Keep the form Thai users already read in apps: แอป, ล็อกอิน, โปรไฟล์, แชต, อีเมล, ลิงก์, คลิก, ดาวน์โหลด, อัปเดต, อัปโหลด, แท็ก, โพสต์, แจ้งเตือน. Follow the Royal Society transliteration (อัปเดต, not อัพเดท; แอป, not แอพ; ลิงก์, not ลิ้งค์) unless the brand has a published style guide that differs.

## Formats

- Numbers: Arabic digits, comma thousands separator, "บาท" in sentences, ฿ in tables and price tags. Never mix in one view.
- Dates: Buddhist Era by default for Thai consumer products (12 ธ.ค. 2569); state CE clearly if the product uses it. Short months: ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.
- Time: 24-hour with น. in sentences ("14:30 น."); relative time for under 24 hours ("5 นาทีที่แล้ว").
- Phone: 08X-XXX-XXXX visual grouping, accept input without dashes.
- Names: one field `ชื่อ-นามสกุล` or two fields `ชื่อ` and `นามสกุล`; never require a middle name; allow Thai and Latin script.

## Punctuation and spacing

- Space separates sentences and clauses in Thai; no period at the end of a Thai sentence.
- Space between Thai and an English word or a number: "ส่ง OTP ไปที่ 081-234-5678 แล้ว".
- ๆ (mai yamok): the Royal Society style puts a space before and after it ("คนจองเยอะ ๆ ช่วงนี้"); many apps attach it ("เยอะๆ"). Pick one style and keep it product-wide.
- Avoid exclamation marks in errors; acceptable once in a success or celebration message.

## Length budget

| Component | English target | Thai target |
| --- | --- | --- |
| Button M | 2-3 words, about 20 chars | about 16 Thai chars |
| Tab, chip | 1-2 words, about 12 chars | about 10 Thai chars |
| Toast | 1 line, about 60 chars | about 45 Thai chars |
| Error under field | 1 line, about 70 chars | about 55 Thai chars |
| Push notification title | about 40 chars | about 30 Thai chars |

Thai characters counted include combining vowels and tone marks, which take no horizontal space; measure rendered width when the budget is tight.
