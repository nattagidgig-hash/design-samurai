**Assumptions** - Mobile app (iOS/Android) + Web, Light + Dark, UI ภาษาไทยเป็นหลักและสลับเป็นอังกฤษได้ ยังไม่ได้ให้ hex ของแบรนด์ จึงตั้งน้ำเงินเข้ม `navy.800` (#173069) เป็นค่าชั่วคราว ถ้ามี hex จริงให้วางแทน step ที่ใกล้ที่สุดแล้ววัด contrast ซ้ำ

## 1. Audit

ยังไม่มีไฟล์ จึงเป็น Assumed audit จากปัญหาที่เจอบ่อยในแอปธนาคาร

| Finding | Evidence | Severity | Action |
| --- | --- | --- | --- |
| น้ำเงินแบรนด์หลายเฉด | ปุ่มหลัก, header, link ใช้ hex คนละค่า | High | รวมเป็น ramp `navy.50`-`navy.950` แล้วผูกผ่าน semantic token เท่านั้น |
| Hover ของปุ่มน้ำเงินเข้มมองไม่เห็น | Hover ทำให้เข้มขึ้นอีก ห่างกันแค่ 1.20:1 | Medium | Light mode ให้ Hover สว่างขึ้น 1 step (`navy.700`) |
| ไม่มี Focus-visible | ปุ่มโอนเงิน, ช่องกรอกจำนวนเงิน | High | `color-border-focus` ring 2px + offset 2px (WCAG 2.4.7, 2.4.13) |
| ยอดเงินบอกเข้า/ออกด้วยสีอย่างเดียว | เขียว = เงินเข้า, แดง = เงินออก | High | ใส่เครื่องหมาย + / - และข้อความกำกับ (WCAG 1.4.1) |
| ตัวเลขยอดเงินไม่ตรงหลัก | ใช้ proportional numerals | Medium | `font-variant-numeric: tabular-nums` ทุกคอลัมน์เงิน |
| วรรณยุกต์ไทยโดนตัดบนปุ่ม | line-height 1 + `overflow: hidden` | High | ปุ่มและหัวข้อไทยใช้ `line-height-thai-heading` (1.45) |

## 2. Tokens

### Brand ramp (Primitive)

Ramp ไล่ใน OKLCH แล้วแปลงเป็น sRGB ค่า contrast ด้านล่างคำนวณจริงตามสูตร WCAG 2.2 relative luminance

| Primitive | Hex | กับ white | กับ `gray.950` |
| --- | --- | --- | --- |
| `navy.50` | #EEF3FB | 1.11 | 18.11 |
| `navy.100` | #D9E3F5 | 1.29 | 15.62 |
| `navy.200` | #B6C9EC | 1.67 | 12.06 |
| `navy.300` | #8AA8DF | 2.40 | 8.40 |
| `navy.400` | #5B82CC | 3.81 | 5.29 |
| `navy.500` | #3A63B4 | 5.80 | 3.48 |
| `navy.600` | #284C99 | 8.13 | 2.48 |
| `navy.700` | #1E3C80 | 10.43 | 1.93 |
| `navy.800` (brand) | #173069 | 12.63 | 1.60 |
| `navy.900` | #0F2352 | 15.19 | 1.33 |
| `navy.950` | #0A1838 | 17.49 | 1.15 |

### Brand mapping

- Light: `color-bg-fill` -> `navy.800` ตัวอักษรขาวได้ 12.63:1 ผ่าน 4.5:1 สบาย
- Dark: `navy.800` บนพื้น `gray.900` ได้แค่ 1.41:1 ปุ่มจะหายไปกับพื้น จึงใช้ `navy.300` และเปลี่ยน `color-text-on-fill` เป็น `gray.950` ได้ 8.40:1
- Hover ใน Light ไปทางสว่าง (`navy.700`, 10.43:1) เพราะสีเข้มอยู่แล้ว ถ้าเข้มขึ้นอีกจะต่างจาก Default แค่ 1.20:1

### Semantic color (เปลี่ยนเฉพาะ token ที่เกี่ยวกับแบรนด์ ที่เหลือใช้ default set)

| Token | Light | Dark | Primitive (L / D) | Job |
| --- | --- | --- | --- | --- |
| `color-bg-fill` | #173069 | #8AA8DF | navy.800 / navy.300 | ปุ่มหลัก เช่น โอนเงิน / Transfer |
| `color-bg-fill-hover` | #1E3C80 | #B6C9EC | navy.700 / navy.200 | Hover ปุ่มหลัก |
| `color-bg-fill-active` | #0F2352 | #D9E3F5 | navy.900 / navy.100 | Pressed |
| `color-text-on-fill` | #FFFFFF | #020617 | white / gray.950 | ตัวอักษรบนปุ่มหลักและปุ่ม Danger |
| `color-icon-on-fill` | #FFFFFF | #020617 | white / gray.950 | ไอคอนบนปุ่มหลัก |
| `color-text-link` | #284C99 | #8AA8DF | navy.600 / navy.300 | ลิงก์ในเนื้อหา |
| `color-border-focus` | #284C99 | #8AA8DF | navy.600 / navy.300 | Focus ring |
| `color-bg-info` | #EEF3FB | #0A1838 | navy.50 / navy.950 | Banner แจ้งข้อมูล |
| `color-text-info` | #1E3C80 | #8AA8DF | navy.700 / navy.300 | ข้อความและไอคอน info |
| `color-data-1` | #284C99 | #5B82CC | navy.600 / navy.400 | กราฟ series หลัก |
| `color-bg` | #FFFFFF | #0F172A | white / gray.900 | พื้นหน้าจอ (ไม่ย้อมน้ำเงิน เพื่อให้ปุ่มแบรนด์เด่น) |
| `color-text-success` | #15803D | #4ADE80 | green.700 / green.400 | ยอดเงินเข้า (คู่กับ +) |
| `color-text-error` | #B91C1C | #F87171 | red.700 / red.400 | ยอดเงินออก, error (คู่กับ -) |

### Contrast proof

| Pair | Target | Light | Dark |
| --- | --- | --- | --- |
| `color-text-on-fill` on `color-bg-fill` | 4.5:1 (1.4.3) | 12.63 | 8.40 |
| `color-text-on-fill` on `color-bg-fill-hover` | 4.5:1 (1.4.3) | 10.43 | 12.06 |
| `color-text-on-fill` on `color-bg-fill-active` | 4.5:1 (1.4.3) | 15.19 | 15.62 |
| `color-text-link` on `color-bg` | 4.5:1 (1.4.3) | 8.13 | 7.44 |
| `color-text-link` on `color-bg-subtle` / `-surface` | 4.5:1 (1.4.3) | 7.77 | 6.09 |
| `color-border-focus` on `color-bg-surface-raised` | 3:1 (2.4.13) | 8.13 | 5.17 |
| `color-text-info` on `color-bg-info` | 4.5:1 (1.4.3) | 9.36 | 7.29 |
| `color-data-1` on `color-bg-surface` | 3:1 (1.4.11) | 8.13 | 3.84 |
| `color-text-success` / `-error` on `color-bg-surface` | 4.5:1 (1.4.3) | 5.02 / 6.47 | 8.40 / 5.29 |

### Non-color scales (ใช้ default set ตามนี้)

| กลุ่ม | ค่า | หมายเหตุสำหรับแอปธนาคาร |
| --- | --- | --- |
| Space | 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 | Padding ขอบจอมือถือ `space-16`, ระหว่างการ์ด `space-12` |
| Radius | `xs` 4, `sm` 6, `md` 8, `lg` 12, `xl` 16, `2xl` 24, `full` | ปุ่ม `radius-md`, การ์ดบัญชี `radius-xl` |
| Type | 12, 14, 16, 18, 20, 24, 30, 36, 48 | ยอดคงเหลือ `font-size-3xl` / `font-weight-semibold` |
| Motion | `duration-fast` 150, `base` 200, `moderate` 300 | Sheet ยืนยันการโอนใช้ `duration-moderate` + `easing-enter` |
| Elevation | `shadow-sm/md/lg` | Dark mode ใช้ `color-bg-surface-raised` + `color-border` แทนเงา |

## 3. Typography ไทย + อังกฤษ

| Token / Style | ไทย (`:lang(th)`) | English | เหตุผล |
| --- | --- | --- | --- |
| `font-family-sans` | IBM Plex Sans Thai | IBM Plex Sans Thai (Latin ในชุดเดียวกัน) | x-height ไทยกับละตินออกแบบมาคู่กัน |
| Body | 16px / 1.7 | 16px / 1.5 | วรรณยุกต์และสระบนต้องมีที่ |
| Heading, Button, Tab | 1.45 | 1.2-1.35 | 1.2 ตัดวรรณยุกต์บรรทัดที่สอง |
| ขนาดเล็กสุด | 14px | 12px (เฉพาะตัวเลขและ label ละติน) | ไทย 12px อ่านไม่ออกบนจอความละเอียดปกติ |
| Letter spacing | 0 | 0 | ติดลบแล้ววรรณยุกต์ชนกัน |
| ยอดเงิน | `font-family-sans` + `tabular-nums` | เหมือนกัน | หลักตัวเลขตรงกันในรายการเดินบัญชี |

- ตั้ง `lang="th"` หรือ `lang="en"` ที่ `<html>` ตามภาษาที่เลือก `tokens.css` มี `:lang(th)` สลับ line height ให้อัตโนมัติ ไม่ต้องทำ token แยกภาษา
- Figma: สร้าง text style แยก `Body / M / TH` (line height 1.7) และ `Body / M / EN` (1.5) อย่า override ทีละ layer
- เผื่อความยาว: label ไทยยาวกว่าอังกฤษราว 1.2-1.4 เท่า ทดสอบปุ่มและ tab ด้วยคำจริงที่ยาวที่สุด เช่น "ชำระค่าบริการ" กับ "Pay bills"
- เงินและวันที่: `Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' })` -> ฿1,250.00; วันที่ `th-TH` ได้ พ.ศ. (12 ธ.ค. 2569) ส่วนโหมดอังกฤษใช้ `en-GB` ได้ ค.ศ. อย่าผสม พ.ศ. กับ ค.ศ. ในหน้าเดียว; เวลาไทย "14:30 น."

## 4. Naming

Convention: `Base / Purpose / Size / State` ชื่อเป็นอังกฤษเสมอ ไม่ผูกกับภาษา สี หรือหน้าจอ

| Before | After | Reason |
| --- | --- | --- |
| `ปุ่มโอนเงิน` | `Button / Primary / L / Default` | ชื่อเป็นภาษาไทยและผูกกับหน้าจอ |
| `Navy Button` | `Button / Primary / M / Default` | ตั้งตามสี เปลี่ยนแบรนด์แล้วชื่อผิด |
| `btn-transfer-final-v2` | `Button / Primary / L / Default` | มีเวอร์ชันในชื่อ |
| `Rectangle 88` | `Card / Account / Default` | ตั้งตามรูปทรง |
| `Balance big text` | `Text / Amount / XL` | ไม่บอกหน้าที่ใน system |
| `input-amount-red` | `Input / Amount / L / Error` | สีไม่ใช่ state |
| `Home Banner` | `Banner / Info / Default` | ตั้งตามหน้าจอ |
| `Popup confirm OTP` | `Dialog / Confirm / M / Default` | ใช้คำไม่ตรงกับ component |
| `tag-success` | `Badge / Success / S / Default` | Base ไม่ตรงชื่อ component |

## 5. Core 5

| Component | Variants / Sizes | Tokens หลัก | Do | Dont |
| --- | --- | --- | --- | --- |
| Button | Primary, Secondary, Danger, Ghost / S 32, M 40, L 48px | `color-bg-fill`, `-hover`, `-active`, `color-text-on-fill`, `color-border-focus` | ปุ่มยืนยันโอนเงินใช้ L 48px เต็มความกว้าง | ใช้ Primary 2 ปุ่มในหน้าเดียว |
| Input | Default, Amount, OTP / M 40, L 48px | `color-border-input` (3:1), `color-border-error`, `color-text-error` | ช่องจำนวนเงินใช้ `inputmode="decimal"` + `tabular-nums` | บอก error ด้วยกรอบแดงอย่างเดียว ไม่มีข้อความ |
| Card | Account, Transaction, Promo | `color-bg-surface`, `color-border`, `radius-xl`, `space-16` | ซ่อน/แสดงเลขบัญชีด้วยปุ่มไอคอน Lucide `Eye` / `EyeOff` พร้อม `aria-label` | ใช้พื้นการ์ดเป็น `color-bg-fill` ทั้งใบใน Dark mode |
| Badge | Success, Warning, Error, Info, Neutral / S | `color-bg-success` + `color-text-success` เป็นต้น | ใส่ข้อความเสมอ เช่น "สำเร็จ" / "Completed" | ใช้จุดสีอย่างเดียว (1.4.1) |
| Dialog | Confirm, Danger / M | `color-bg-surface-raised`, `color-bg-overlay`, `shadow-lg` | สรุปยอด ผู้รับ ค่าธรรมเนียม ก่อนกดยืนยัน | ปิด dialog ยืนยันโอนเงินเมื่อแตะ overlay |

ทุกตัวต้องมี Default, Hover, Focus-visible, Active, Disabled และ Loading (Button) / Error (Input) / Selected (Card ที่เลือกบัญชี) Touch target ขั้นต่ำ 24px (WCAG 2.5.8) แต่แอปธนาคารแนะนำ 44px ขึ้นไปตาม Apple HIG

## 6. Patterns

| Pattern | โครง | ตัวอย่าง |
| --- | --- | --- |
| Empty | title + reason + one action | "ยังไม่มีรายการ" / "รายการโอนจะแสดงที่นี่" / ปุ่ม "โอนเงิน" |
| Error | what + why + next step | "โอนเงินไม่สำเร็จ ยอดเงินคงเหลือไม่พอ เติมเงินหรือแก้จำนวนเงิน" |
| Loading | Skeleton สำหรับยอดเงินและรายการ, spinner ในปุ่มระหว่างโอน | ห้ามจอว่างนานเกิน 300ms; ปุ่มที่กำลังโหลดต้อง Disabled เพื่อกันโอนซ้ำ |

## 7. Delivery

1. เพิ่ม ramp `navy` ใน `skills/design-system-pro/assets/tokens/primitives.tokens.json` (ค่าจากตาราง Brand ramp)
2. เปลี่ยน alias ใน `semantic.light.tokens.json` และ `semantic.dark.tokens.json` เช่น

   ```json
   "fill": { "$type": "color", "$value": "{color.navy.800}" }
   ```

3. รัน `python3 scripts/tokens.py build` ซึ่งสร้าง `tokens.css` กับ `references/token-tables.md` ใหม่ และจะ fail ถ้าคู่สีใดต่ำกว่าเกณฑ์ WCAG
4. Figma: import ด้วย Tokens Studio (อ่าน DTCG ได้) แยก collection Primitives (ซ่อนจากการ publish) และ Semantic (Light, Dark) ตั้งชื่อ `color/bg/fill` และใส่ Code syntax `var(--ds-color-bg-fill)`
5. iOS/Android: Style Dictionary v4 อ่าน DTCG ได้โดยตรง ตั้ง 1 platform ต่อ output และ 1 source set ต่อ mode

## 8. Governance

- Token ใหม่ต้องมี Job, ค่า Light + Dark, คู่ contrast ที่ผ่าน และใช้งานจริงอย่างน้อย 2 ที่ เช่น ยังไม่ต้องสร้าง `color-text-credit` ใช้ `color-text-success` คู่กับเครื่องหมาย + ไปก่อน
- Component ใหม่ต้องใช้ใน 3 หน้าจอขึ้นไป
- Rename เก็บชื่อเก่าเป็น alias 1 release แล้วลบ
- ตรวจรายเดือน: hex ในโค้ดนอกไฟล์ token (`grep -E '#[0-9A-Fa-f]{6}'`) และ instance ที่ถูก detach

## Checklist

- [x] ไม่มี hex นอกตาราง token
- [x] ทุก semantic token มีค่า Light และ Dark
- [x] Contrast รายงานเป็นตัวเลข: ตัวอักษร 4.5:1, focus และ data 3:1
- [x] Space ตาม 4px grid, radius ล็อกตามขนาด
- [x] ไทย line height 1.7 body / 1.45 heading และปุ่ม
- [x] ชื่อตาม `Base / Purpose / Size / State`
- [x] Core 5 ครอบคลุม Focus-visible, Disabled, Error
- [ ] วาง hex แบรนด์จริงแทน `navy.800` แล้วรัน `python3 scripts/tokens.py check`

## Next step

ส่งต่อให้ **ui-component-pro**: "ทำ Spec `Button / Primary / L` สำหรับปุ่มยืนยันโอนเงิน ใช้ token ชุดนี้ (`color-bg-fill` = `navy.800` / `navy.300`) ครบทุก State รวม Loading ที่กันกดซ้ำ ทั้ง label ไทย 'ยืนยันการโอน' และอังกฤษ 'Confirm transfer'" ส่วนข้อความ error และ empty state สองภาษาให้ **microcopy-pro** ช่วยเขียน 3 เวอร์ชันพร้อมแผนทดสอบ
