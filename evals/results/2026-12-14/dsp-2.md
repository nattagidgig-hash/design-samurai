ให้รวมทั้ง 3 ชื่อเป็นคอมโพเนนต์เดียว `Button` แล้วแยกความต่างด้วย Variant property ตามรูปแบบ `Base / Purpose / Size / State` ส่วน `Rectangle 234` ถ้าเป็นสี่เหลี่ยมที่วาดเป็นปุ่ม ให้แทนด้วย Instance ของ `Button` เลย ไม่ต้องเปลี่ยนชื่ออย่างเดียว

**Assumptions** - Web, Light + Dark, ทั้ง 3 ชิ้นเป็นปุ่มหลัก (Primary) ของหน้าจอ ขนาดเดาจาก Height ของแต่ละชิ้น: 48px = L, 40px = M, 32px = S

## Audit

| Finding | Evidence | Severity | Action |
| --- | --- | --- | --- |
| ปุ่มเดียวกันมี 3 ชื่อ | `Button-final-v2`, `Blue Button`, `Rectangle 234` | High | รวมเป็น Component Set `Button` ชุดเดียว |
| มี Version อยู่ในชื่อ | `-final-v2` | High | ลบออก ให้ Version History ของ Figma และ Library changelog ทำหน้าที่นี้ |
| ตั้งชื่อตามสี | `Blue` | High | เปลี่ยนเป็นหน้าที่ (`Primary`) เพราะถ้า Rebrand หรือเปิด Dark mode สีเปลี่ยน แต่ชื่อยังบอกว่าฟ้า |
| ตั้งชื่อตามรูปทรง / เป็น Layer ที่ไม่ใช่ Component | `Rectangle 234` | High | Detach ไม่ได้ช่วย ให้ Swap เป็น Instance ของ `Button` แล้วลบ Rectangle |
| Fill น่าจะเป็น Hex ตรง ๆ | ชื่อ `Blue Button` บอกว่าเลือกจากสี ไม่ใช่ Variable | High | ผูก Fill กับ `color/bg/fill`, Text กับ `color/text/on-fill` |
| State ไม่ครบ | ไม่มีชื่อไหนบอก State | High | เพิ่ม Default, Hover, Focus-visible, Active, Disabled, Loading |

## Naming

Convention: `Base / Purpose / Size / State`

- **Base** - ชนิดคอมโพเนนต์: `Button`
- **Purpose** - หน้าที่: `Primary`, `Secondary`, `Ghost`, `Danger`
- **Size** - `S` (32px), `M` (40px), `L` (48px)
- **State** - `Default`, `Hover`, `Focus-visible`, `Active`, `Disabled`, `Loading`

| Before | After | Reason |
| --- | --- | --- |
| `Button-final-v2` | `Button / Primary / L / Default` | มี Version ในชื่อ ไม่บอกหน้าที่ |
| `Blue Button` | `Button / Primary / M / Default` | ตั้งชื่อตามสี พังเมื่อ Rebrand หรือ Dark mode |
| `Rectangle 234` | Instance ของ `Button / Primary / M / Default` | ตั้งชื่อตามรูปทรง และไม่ได้เป็น Component จึงไม่รับการแก้ไขจาก Main component |

ถ้าทั้ง 3 ชิ้นสูงเท่ากัน ให้เหลือ Size เดียว อย่าสร้าง L กับ M แยกกันเพื่อเก็บความต่างที่ไม่ได้ตั้งใจ

### ตั้งใน Figma อย่างไร

ใช้ Component Set เดียวชื่อ `Button` แล้วให้แต่ละส่วนของ Convention เป็น Variant property ไม่ใช่ Component แยกกัน

| Property | Type | Values |
| --- | --- | --- |
| `Purpose` | Variant | Primary, Secondary, Ghost, Danger |
| `Size` | Variant | S, M, L |
| `State` | Variant | Default, Hover, Focus-visible, Active, Disabled, Loading |
| `Label` | Text | Save changes |
| `Icon leading` | Boolean + Instance swap | Lucide icon, ปิดเป็นค่าเริ่มต้น |

Figma จะแสดงชื่อ Variant เป็น `Purpose=Primary, Size=M, State=Default` ใน Layers panel ซึ่งตรงกับ `Button / Primary / M / Default` ใน Spec และในโค้ด (`<Button variant="primary" size="md">`)

### ห้ามใช้ในชื่อ

| ห้าม | ตัวอย่าง | ใช้แทน |
| --- | --- | --- |
| Version | `final`, `v2`, `new`, `copy` | Version History / Library changelog |
| สี | `Blue`, `Red` | `Primary`, `Danger` |
| รูปทรง | `Rectangle`, `Frame 12` | ชนิดคอมโพเนนต์ |
| หน้าจอ | `Home Button`, `Checkout CTA` | Purpose + Size; หน้าจอเป็นเรื่องของ Frame ไม่ใช่ Component |
| ภาษาไทย | `ปุ่มโอนเงิน` | ชื่อคอมโพเนนต์เป็นภาษาอังกฤษ, Label ในปุ่มเป็นภาษาของผลิตภัณฑ์ |

## Token ที่ปุ่มต้องผูก

| Part | Token (Figma Variable) |
| --- | --- |
| Fill / Default | `color/bg/fill` |
| Fill / Hover | `color/bg/fill/hover` |
| Fill / Active | `color/bg/fill/active` |
| Fill / Disabled | `color/bg/disabled` |
| Label, Icon | `color/text/on-fill`, `color/icon/on-fill` |
| Label / Disabled | `color/text/disabled` |
| Focus ring | `color/border/focus` (3:1 ตาม WCAG 1.4.11) |
| Radius | `radius-md` 8 (M, L), `radius-sm` 6 (S) |

Label บนปุ่มต้องได้ 4.5:1 (WCAG 1.4.3) ใน Light และ Dark ชุด Token ของ Samurai ผ่านคู่นี้ทั้ง 2 mode แล้ว (`references/token-tables.md`)

## ขั้นตอนย้าย (ไม่ให้ไฟล์ทีมพัง)

1. สร้าง Component Set `Button` ใหม่ใน Library พร้อม Variant ครบตามตารางด้านบน
2. Swap Instance ของ `Button-final-v2` และ `Blue Button` ทุกจุดไปเป็น Variant ใหม่ (Select matching layers หรือ plugin ค้นหา Instance)
3. ค้นหา Layer ที่ชื่อขึ้นต้นด้วย `Rectangle` ที่มี Text ซ้อนอยู่ แล้ว Swap เป็น Instance ทีละจุด ชิ้นไหนเป็นปุ่มจริงจะเห็นได้จากว่ามี Label อยู่ด้านบน
4. Component เก่าเก็บไว้ในหน้า `Deprecated` หนึ่ง Release พร้อม Description "ใช้ `Button` แทน" แล้วค่อยลบ
5. Publish Library พร้อม Changelog: "Merge `Button-final-v2`, `Blue Button` into `Button`"

## Checklist

- [ ] ไม่มี `final`, `v2`, `copy`, ชื่อสี หรือ `Rectangle` ในชื่อ Component
- [ ] ทุกปุ่มเป็น Instance ของ Component Set `Button` เดียว
- [ ] Fill, Text, Stroke ผูก Variable ทั้งหมด ไม่มี Hex
- [ ] มี State ครบ: Default, Hover, Focus-visible, Active, Disabled, Loading
- [ ] Size ที่ใช้จริงเท่านั้น (S 32 / M 40 / L 48)
- [ ] Component เก่าอยู่ในหน้า `Deprecated` หนึ่ง Release แล้วลบ

## Next step

- ต้องการ Spec ปุ่มครบทุก State พร้อม Keyboard และ ARIA สำหรับ Handoff: ใช้ ui-component-pro โดยให้ input ว่า "ทำ Spec `Button / Primary` ขนาด M และ L ครบทุก State ใช้ Token ของ design-system-pro"
- ถ้าไฟล์มีคอมโพเนนต์อื่นที่ชื่อปนแบบนี้ด้วย ส่งรายชื่อ Layer ทั้งหมดมา จะ Audit และทำตาราง Rename ให้ทั้งไฟล์
