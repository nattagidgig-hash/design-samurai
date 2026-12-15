ใช้ 3 Collection ซ้อนกันเป็น 2 แกน: **Brand** (Brand A, Brand B) กับ **Semantic** (Light, Dark) ทั้งสองแกนสลับกันได้อิสระ ได้ครบ 4 แบบ (A-Light, A-Dark, B-Light, B-Dark) โดยที่ชื่อ Token ที่คอมโพเนนต์ใช้ไม่เปลี่ยนเลย

**Assumptions** - Web, Light + Dark, 2 แบรนด์ต่างกันแค่สี (radius และ font เหมือนกัน), Brand A = ชุด default `blue`, Brand B = `violet` เป็นตัวอย่าง (เปลี่ยนเป็นสีจริงได้ แต่ต้องวัด contrast ใหม่), Figma แผนที่มีหลาย Mode ต่อ Collection (แผน Starter ได้ 1 Mode เท่านั้น)

## 1. โครงสร้าง Collection

| Collection | Modes | เนื้อหา | Publish / Scope |
| --- | --- | --- | --- |
| `Primitives` | 1 (`Value`) | Ramp ดิบทุกสี: `gray/*`, `blue/*`, `violet/*`, `red/*`, `green/*`, `amber/*` + space, radius | Hide from publishing, ปิดทุก Scope เพื่อไม่ให้ดีไซเนอร์หยิบค่าดิบ |
| `Brand` | `Brand A`, `Brand B` | Ramp กลาง `brand/50` ถึง `brand/950` ที่ alias ไป `blue/*` หรือ `violet/*` | Publish (ต้อง publish เพื่อให้ไฟล์ที่ใช้ library สลับ Mode ได้) แต่ปิดทุก Scope จึงไม่โผล่ใน picker |
| `Semantic` | `Light`, `Dark` | `color/bg/fill`, `color/text/muted` ฯลฯ alias ไป `Brand` และ `Primitives` | Publish, ตั้ง Scope ตามตารางข้อ 4 |

ทิศทางเดียวเท่านั้น: `Semantic` -> `Brand` -> `Primitives` คอมโพเนนต์และ layer ผูกกับ `Semantic` อย่างเดียว ห้ามผูก `Brand` หรือ `Primitives` ตรง

ทำไมไม่ใส่ 4 Mode (`A Light`, `A Dark`, `B Light`, `B Dark`) ไว้ใน Collection เดียว:
- เพิ่มแบรนด์ที่ 3 ต้องเพิ่ม 2 Mode และกรอกค่าใหม่ทั้ง Collection (~40 ตัว x 2) แทนที่จะเพิ่ม 1 Mode ใน `Brand` (~11 ตัว)
- Mode ต่อ Collection มีเพดานตามแผน Figma แบบ 2 แกนใช้ 2 Mode ต่อ Collection เท่านั้น
- ข้อยกเว้น: ถ้าแบรนด์ต่างกันทั้ง radius และ font ให้เพิ่ม Number variable (`brand/radius/control`) และ String variable (`brand/font/display`) ไว้ใน `Brand` collection เดียวกัน ไม่ต้องแยก Collection ใหม่

## 2. Brand collection - ค่าต่อ Mode

| Variable | Brand A | Brand B |
| --- | --- | --- |
| `brand/50` | `blue/50` (#EFF6FF) | `violet/50` (#F5F3FF) |
| `brand/200` | `blue/200` (#BFDBFE) | `violet/200` (#DDD6FE) |
| `brand/300` | `blue/300` (#93C5FD) | `violet/300` (#C4B5FD) |
| `brand/400` | `blue/400` (#60A5FA) | `violet/400` (#A78BFA) |
| `brand/600` | `blue/600` (#2563EB) | `violet/600` (#7C3AED) |
| `brand/700` | `blue/700` (#1D4ED8) | `violet/700` (#6D28D9) |
| `brand/800` | `blue/800` (#1E40AF) | `violet/800` (#5B21B6) |
| `brand/950` | `blue/950` (#172554) | `violet/950` (#2E1065) |

ใส่ครบ 50-950 (11 step) แม้บาง step ยังไม่มี Semantic ใช้ เพื่อให้แบรนด์ใหม่เติมช่องเดิมได้ทันที

## 3. Semantic collection - Token ที่ผูกกับแบรนด์

Token ที่ไม่อยู่ในตารางนี้ (`color/bg`, `color/text`, `color/border/input`, สถานะ success/warning/error และ `color/data/*`) alias ไป `Primitives` ตรง จึงเหมือนกันทั้ง 2 แบรนด์ ค่าเต็มอยู่ใน `skills/design-system-pro/references/token-tables.md`

| Token (Figma) | Light | Dark | Job |
| --- | --- | --- | --- |
| `color/bg/fill` | `brand/600` | `brand/400` | Primary button fill, selected control |
| `color/bg/fill/hover` | `brand/700` | `brand/300` | Primary hover |
| `color/bg/fill/active` | `brand/800` | `brand/200` | Primary pressed |
| `color/text/on-fill` | `white` | `gray/950` | Text บน `color/bg/fill` |
| `color/icon/on-fill` | `white` | `gray/950` | Icon บน `color/bg/fill` |
| `color/text/link` | `brand/700` | `brand/300` | Inline link |
| `color/border/focus` | `brand/600` | `brand/400` | Focus ring |

- สี Info (`color/bg/info`, `color/text/info`) และ `color/data/1` คงเป็น `blue/*` ทั้ง 2 แบรนด์ เพื่อไม่ให้ความหมายของสถานะและกราฟเปลี่ยนตามแบรนด์ ถ้าต้องการให้ตามแบรนด์ ให้ alias ไป `brand/*` แล้ววัด contrast ซ้ำ
- `color/text/on-fill` ใน Dark ใช้ `gray/950` เพราะ `white` บน `brand/400` ของ Brand B ได้แค่ 2.72:1 ไม่ผ่าน 4.5:1

### Contrast proof - Brand B (Brand A ผ่านแล้วใน token-tables.md)

| Pair | Target | Light | Dark |
| --- | --- | --- | --- |
| `color-text-on-fill` on `color-bg-fill` | 4.5:1 (1.4.3) | 5.70 | 7.41 |
| `color-text-on-fill` on `color-bg-fill-hover` | 4.5:1 (1.4.3) | 7.10 | 10.93 |
| `color-text-on-fill` on `color-bg-fill-active` | 4.5:1 (1.4.3) | 8.98 | 14.53 |
| `color-text-link` on `color-bg` | 4.5:1 (1.4.3) | 7.10 | 9.67 |
| `color-text-link` on `color-bg-surface` | 4.5:1 (1.4.3) | 7.10 | 7.92 |
| `color-text-link` on `color-bg-surface-raised` | 4.5:1 (1.4.3) | 7.10 | 6.72 |
| `color-border-focus` on `color-bg` | 3:1 (2.4.13) | 5.70 | 6.56 |
| `color-border-focus` on `color-bg-surface` | 3:1 (2.4.13) | 5.70 | 5.38 |
| `color-border-focus` on `color-bg-surface-raised` | 3:1 (2.4.13) | 5.70 | 4.56 |

ผ่านทุกคู่ ข้อควรระวังเมื่อเปลี่ยนเป็นสีจริง: ถ้าใช้ `teal` เป็น Brand B, `white` บน `teal/600` ได้แค่ 3.74:1 ต้องปรับ ramp ของแบรนด์นั้นจน step 600 ผ่าน 4.5:1 ก่อน ห้ามแก้ที่ Semantic เพราะ Semantic ต้องใช้ mapping เดียวกันทุกแบรนด์

## 4. ขั้นตอนตั้งค่าใน Figma

1. สร้าง `Primitives` (1 Mode) ใส่ ramp ทุกสี ตั้ง **Hide from publishing** และเอาทุก Scope ออก
2. สร้าง `Brand` เปลี่ยนชื่อ Mode แรกเป็น `Brand A` เพิ่ม `Brand B` แล้วสร้าง `brand/50`-`brand/950` เป็น alias (คลิกขวาที่ค่า > Create alias) ไปยัง `Primitives` ตามตารางข้อ 2 เอาทุก Scope ออก
3. สร้าง `Semantic` Mode `Light` และ `Dark` ทุกค่าเป็น alias ห้ามมี hex ใน Collection นี้
4. ตั้ง Scope และ Code syntax ทุกตัว

   | กลุ่ม | Scope | Code syntax (Web) |
   | --- | --- | --- |
   | `color/bg/*` | Frame, Shape fill | `var(--ds-color-bg-fill)` |
   | `color/text/*` | Text fill | `var(--ds-color-text-muted)` |
   | `color/border/*` | Stroke | `var(--ds-color-border-input)` |
   | `color/icon/*` | Shape fill, Stroke | `var(--ds-color-icon)` |
   | `space/*` | Gap, Padding | `var(--ds-space-16)` |
   | `radius/*` | Corner radius | `var(--ds-radius-md)` |

5. ตั้ง Mode default ที่หน้า Page หรือ Frame บนสุด: `Brand` = `Brand A`, `Semantic` = `Light` Frame ลูกจะสืบทอด Mode ลงไป
6. ทดสอบ: วางหน้าจอเดียวกัน 4 ชุด แล้วสลับ Mode ที่ Frame (Layer panel > Appearance > ไอคอน Mode) ให้ครบ A-Light, A-Dark, B-Light, B-Dark ถ้ามีจุดไหนไม่เปลี่ยน แปลว่า layer นั้นใช้ hex หรือผูกกับ `Primitives` ตรง
7. Publish library คอมโพเนนต์ชุดเดียว ไม่มี `Button-Dark` หรือ `Button-BrandB`

## 5. Elevation ใน Dark

เงาหายบนพื้นมืด Card และ Dialog ใน Dark ใช้ `color/bg/surface-raised` (`gray/750`) + `color/border` แทน `shadow-md` เปลี่ยนที่ Semantic ไม่ต้องสร้าง variant ใหม่

## 6. Naming - ก่อนและหลัง

| Before | After | Reason |
| --- | --- | --- |
| `Blue/Primary` (variable) | `color/bg/fill` | ตั้งชื่อตามสี Brand B ไม่ใช่สีน้ำเงิน |
| `Dark/Background` | `color/bg` + Mode `Dark` | Dark เป็น Mode ไม่ใช่ชื่อ |
| `BrandB/Button` | `color/bg/fill` + Mode `Brand B` | แบรนด์เป็น Mode ไม่ใช่ชื่อ |
| `Button-Dark` | `Button / Primary / M / Default` | คอมโพเนนต์เดียวทุก Mode |
| `Button BrandB final` | `Button / Primary / M / Default` | มีแบรนด์และเวอร์ชันในชื่อ |
| `Text Gray 2` | `color/text/muted` | ตั้งตามหน้าที่ |
| `Focus Blue` | `color/border/focus` | สี focus เปลี่ยนตามแบรนด์ |
| `Card BG Dark` | `color/bg/surface` + Mode `Dark` | Mode จัดการให้ |

## 7. ฝั่งโค้ดและ Git

- Git เป็น source of truth, Figma เป็นผู้ใช้ Tokens Studio for Figma อ่านและเขียน DTCG JSON ได้
- ไฟล์ DTCG ตามแกน: `primitives.tokens.json`, `brand.a.tokens.json`, `brand.b.tokens.json`, `semantic.light.tokens.json`, `semantic.dark.tokens.json` build รวม primitives + 1 brand + 1 semantic ต่อ target
- CSS ใช้ 2 attribute อิสระต่อกัน:

```css
:root, [data-brand="a"] { --ds-brand-600: var(--ds-blue-600); /* ... */ }
[data-brand="b"]        { --ds-brand-600: var(--ds-violet-600); /* ... */ }

:root               { --ds-color-bg-fill: var(--ds-brand-600); }
[data-theme="dark"] { --ds-color-bg-fill: var(--ds-brand-400); }
```

```html
<html data-brand="b" data-theme="dark">
```

- Repo นี้ยังมีแค่ `semantic.light` และ `semantic.dark` ที่ชี้ `blue/*` ตรง จะรองรับ Brand B ต้องเพิ่ม ramp `violet` ใน `skills/design-system-pro/assets/tokens/primitives.tokens.json` เพิ่มไฟล์ brand แล้วรัน `python3 scripts/tokens.py build` ซึ่งจะ fail ถ้าคู่ใดต่ำกว่าเกณฑ์ WCAG

## 8. Governance

- Token ใหม่ใน `Semantic` ต้องมีค่าครบ Light + Dark และผ่าน contrast ใน**ทุกแบรนด์** (2 แบรนด์ x 2 Mode = 4 ชุด)
- แบรนด์ใหม่ = เพิ่ม 1 Mode ใน `Brand` + ส่งตาราง contrast แบบข้อ 3 ห้ามแตะ `Semantic`
- เปลี่ยนชื่อ variable เก็บ alias ชื่อเก่าไว้ 1 release แล้วลบ

## Checklist

- [ ] `Primitives` ซ่อนจาก publishing และไม่มี Scope
- [ ] `Brand` publish แต่ไม่มี Scope, มี `brand/50`-`brand/950` ครบทั้ง 2 Mode
- [ ] `Semantic` ไม่มี hex, ทุกตัวมีค่า Light และ Dark
- [ ] ทุก variable ใน `Semantic` มี Scope และ Code syntax
- [ ] Contrast ผ่านทั้ง 4 ชุด: text 4.5:1, focus, input border และ icon 3:1
- [ ] หน้าทดสอบ 4 ชุดสลับ Mode แล้วไม่มี layer ค้างสีเดิม
- [ ] ไม่มีคอมโพเนนต์ชื่อ `-Dark` หรือ `-BrandB`

## Next step

- **ui-component-pro**: "ทำ Spec `Button / Primary` ทุก State โดยใช้ `color/bg/fill`, `color/bg/fill/hover`, `color/bg/fill/active`, `color/border/focus` ทดสอบทั้ง Brand A/B x Light/Dark"
- **designer-to-code-pro**: ถ้าจะต่อ Tailwind v4 + shadcn/ui ให้ส่ง `skills/design-system-pro/assets/tokens.css` พร้อมโครง `data-brand` / `data-theme` จากข้อ 7
