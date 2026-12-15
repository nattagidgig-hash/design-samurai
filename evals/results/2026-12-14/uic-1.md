**Decision** - ปุ่มชำระเงินคือ Primary action เดียวของหน้า checkout: Size L สูง 48px, Variant Primary, เต็มความกว้างใน bottom bar ที่ติดขอบล่างจอ (sticky) ไม่ใช้ XL 56px เพราะสูงเกินไปบนมือถือ และกินพื้นที่สรุปยอดที่ผู้ใช้ต้องเห็นก่อนกดจ่าย

Assumed: Mobile web และแอป, Light + Dark, label ภาษาไทย

## Spec

| Part | ค่า |
| --- | --- |
| Height | 48px (Size L) |
| Width | เต็มความกว้าง ลบ margin ซ้ายขวา 16px |
| Font / weight | 16px / 600, line-height 1.45 (เผื่อสระบนและวรรณยุกต์ภาษาไทย) |
| Padding X | 20px ซ้ายเท่าขวา, padding แนวตั้งมาจาก height ไม่ตั้งแยก |
| Radius | `radius-md` 8px |
| Icon (ถ้ามี) | `lock` 18px ด้านหน้า label, gap 8px |
| Bottom bar | padding 16px ซ้ายขวาและบน, ล่าง `16px + env(safe-area-inset-bottom)` เพื่อไม่ทับ home indicator ของ iOS |
| Hit area | 48px สูงอยู่แล้ว ผ่าน iOS 44pt (Apple HIG), Android 48dp (Material), WCAG 2.5.5 44px และ 2.5.8 24px |

- ปุ่มอื่นบนหน้าเดียวกัน (ใช้โค้ดส่วนลด, แก้ที่อยู่) ใช้ Size M 40px Variant Secondary หรือ Ghost ห่างลงหนึ่งขนาด ถ้าทุกปุ่มเป็น L ปุ่มจ่ายเงินจะไม่เด่น
- ใส่ยอดรวมใน label หรือแถวเหนือปุ่ม เช่น "ชำระเงิน ฿1,290" เพื่อให้ผู้ใช้เห็นยอดตอนตัดสินใจ

## Tokens

| Part | Token | Light | Dark |
| --- | --- | --- | --- |
| Fill | `color-bg-fill` | #2563EB | #60A5FA |
| Fill Hover | `color-bg-fill-hover` | #1D4ED8 | #93C5FD |
| Fill Active | `color-bg-fill-active` | #1E40AF | #BFDBFE |
| Label | `color-text-on-fill` | #FFFFFF | #020617 |
| Icon | `color-icon-on-fill` | #FFFFFF | #020617 |
| Focus ring | `color-border-focus` | #2563EB | #60A5FA |
| Disabled fill / label | `color-bg-disabled` / `color-text-disabled` | #F1F5F9 / #94A3B8 | #1E293B / #64748B |

Contrast: label บน fill 5.17:1 (Light) / 7.93:1 (Dark) ผ่าน 4.5:1 ของ WCAG 1.4.3; Hover 6.70 / 11.19, Active 8.72 / 14.20; focus ring บน `color-bg` 5.17 / 7.02 ผ่าน 3:1

## States

| State | Visual (tokens) | Behavior |
| --- | --- | --- |
| Default | `color-bg-fill` + `color-text-on-fill` | - |
| Hover | `color-bg-fill-hover`, 150ms `easing-standard` | เฉพาะ `@media (hover: hover)` บนมือถือไม่ใช้ |
| Focus-visible | ring 2px `color-border-focus`, offset 2px | คีย์บอร์ดภายนอกเท่านั้น, ห้ามโดน `overflow` ของ bottom bar ตัด (WCAG 2.4.7, 2.4.11) |
| Active | `color-bg-fill-active`, scale 0.98, 100ms | เป็น touch feedback แทน hover |
| Loading | spinner แทน icon `lock`, label เป็น "กำลังชำระเงิน...", ล็อกความกว้าง | `aria-busy="true"`, ไม่รับการกดซ้ำ (กันตัดเงินสองครั้ง), แจ้งผลผ่าน live region |
| Disabled | `color-bg-disabled` + `color-text-disabled` | หลีกเลี่ยง: ให้กดได้แล้วเลื่อนไปยังช่องที่ขาดพร้อม error ถ้าจำเป็นต้องใช้ ให้ใช้ `aria-disabled="true"` และบอกเหตุผลเหนือปุ่ม เช่น "เลือกวิธีชำระเงินก่อน" |

## Accessibility

- ใช้ `<button type="submit">` จริง, ชื่อที่อ่านออกเสียงรวมยอดเงิน: "ชำระเงิน 1,290 บาท"
- Enter / Space กดได้, ลำดับ focus อยู่หลังฟอร์มทั้งหมด
- Sticky bar ต้องไม่บังช่องกรอกที่ได้ focus: เพิ่ม `scroll-padding-bottom` เท่าความสูง bar (WCAG 2.4.11 Focus Not Obscured)
- ห้าม truncate ด้วย ellipsis; label ยาวให้ขึ้น 2 บรรทัด และอย่าใส่ `overflow: hidden` ที่ label เพราะวรรณยุกต์จะถูกตัด

## Do / Dont

- Do: bottom bar sticky แสดง "ยอดรวม ฿1,290" ด้านบนและปุ่ม L เต็มความกว้างด้านล่าง ผู้ใช้กดได้ด้วยนิ้วโป้งโดยไม่ต้องเลื่อนกลับขึ้น
- Do: Loading ล็อกปุ่มทันทีที่กด จนกว่า payment gateway ตอบกลับ
- Dont: ใช้ XL 56px + radius 12px บนมือถือ ปุ่มสูงจนบัง order summary บนจอ 667px (iPhone SE)
- Dont: วางปุ่ม "ยกเลิกคำสั่งซื้อ" (Danger) ข้างปุ่มจ่ายเงินห่างน้อยกว่า 16px ให้แยกไปเป็น Ghost หรือ link ด้านบนของหน้า

## Next step

- ข้อความบนปุ่มและ error ของการชำระเงิน -> microcopy-pro
- Safe area และ sticky bar บนหลายขนาดจอ -> layout-pro
- สร้างจริงด้วย Next.js + shadcn/ui -> designer-to-code-pro
