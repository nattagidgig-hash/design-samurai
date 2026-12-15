ใช้ Dialog เข้าด้วย opacity + scale 0.96 -> 1 + translateY 8px -> 0 ที่ 300ms (`duration-moderate`, `easing-enter`) และให้ Scrim ค่อยๆ ปรากฏที่ 200ms ส่วนตอนปิดให้สั้นกว่าตอนเปิด คือ 200ms (`easing-exit`) เขียนด้วย CSS `@starting-style` บน `<dialog>` ได้เลยโดยไม่ต้องใช้ JavaScript

Assumed: เว็บ, ใช้ `<dialog>` แบบ native หรือ shadcn/ui `Dialog` และมี `tokens.css` จาก design-system-pro อยู่แล้ว

## 1. Purpose

Transition: บอกผู้ใช้ว่ามีชั้นใหม่ขึ้นมาทับหน้าเดิม หน้าเดิมยังอยู่ด้านหลัง และตอนนี้ต้องสนใจ Dialog ก่อน ใช้ Scrim บอกว่าหน้าเดิมถูกพักไว้ และใช้ scale กับ translateY บอกว่า Dialog ลอยขึ้นมาจากหน้าเดิม

## 2. Spec table

| Element | Trigger | Property (from -> to) | Duration | Easing | Delay | Interruptible |
| --- | --- | --- | --- | --- | --- | --- |
| Scrim (`::backdrop`) | เปิด | opacity 0 -> 1 | `duration-base` 200ms | `easing-enter` | 0 | ได้ ถ้ากด Esc ระหว่างที่ยังเล่นอยู่ จะเล่นย้อนกลับจากค่าปัจจุบัน |
| Dialog panel | เปิด | opacity 0 -> 1, scale 0.96 -> 1, translateY 8px -> 0 | `duration-moderate` 300ms | `easing-enter` | 0 | ได้ |
| Dialog panel | ปิด (Esc, ปุ่มปิด, คลิก Scrim) | opacity 1 -> 0, scale 1 -> 0.96 | `duration-base` 200ms | `easing-exit` | 0 | ได้ |
| Scrim | ปิด | opacity 1 -> 0 | `duration-base` 200ms | `easing-exit` | 0 | ได้ |
| Focus | เปิด | ย้าย focus เข้า Dialog ทันทีที่เปิด โดยไม่ต้องรอ animation จบ | 0ms | - | 0 | - |

กติกาที่ใช้
- Dialog ไม่เด้ง (ไม่มี spring) เพราะเป็นชั้นที่ขวางการทำงานของผู้ใช้ และไม่มีส่วนไหนเล่นนานเกิน 500ms
- ใช้แค่ `opacity` กับ `transform` ซึ่ง compositor จัดการเองได้ ไม่ต้องคำนวณ layout ใหม่
- ไม่ต้องเรียงเนื้อหาใน Dialog ให้โผล่ทีละชิ้น (stagger) เพราะเนื้อหาควรอ่านได้ทันทีที่ panel นิ่ง

## 3. Storyboard

| Frame | เวลา | Scrim opacity | Panel opacity | Panel scale | Panel translateY |
| --- | --- | --- | --- | --- | --- |
| 1 Start | 0ms | 0 | 0 | 0.96 | 8px |
| 2 Middle | 180ms (60%) | 1 (จบไปแล้วที่ 200ms) | ~0.93 | ~0.997 | ~0.6px |
| 3 End | 300ms | 1 | 1 | 1 | 0 |

`easing-enter` ชะลอความเร็วตอนท้าย จึงเคลื่อนไปได้ราว 90% ของระยะทั้งหมดตั้งแต่ช่วงกลางของ animation ผู้ใช้เลยเริ่มอ่านเนื้อหาได้ตั้งแต่ประมาณ 150ms

## 4. Versions

| | Ship (แนะนำ) | Showcase |
| --- | --- | --- |
| Panel | opacity + scale 0.96 -> 1 + translateY 8px -> 0, 300ms | ขยายออกมาจากปุ่มที่กด (transform-origin อยู่ที่ตำแหน่งปุ่ม หรือใช้ View Transition) 400ms `duration-slow`, `easing-standard` |
| Scrim | opacity 200ms | opacity + `backdrop-filter: blur(4px)` 200ms |
| เหมาะกับ | ทุก Dialog ในโปรดักต์ | วิดีโอเดโมหรือหน้า marketing เพราะ blur ทำให้เครื่อง Android ระดับกลางกระตุก และ 400ms ช้าเกินไปเมื่อต้องเปิดบ่อย |

## 5. Reduced motion

เงื่อนไข `prefers-reduced-motion: reduce` (เจตนาตาม WCAG 2.3.3)

| Property | Ship | Reduced motion |
| --- | --- | --- |
| Panel scale | 0.96 -> 1 | ไม่ scale (คงไว้ที่ 1) |
| Panel translateY | 8px -> 0 | ไม่เลื่อน (คงไว้ที่ 0) |
| Panel opacity | 300ms | fade 150ms (`duration-fast`) |
| Scrim opacity | 200ms | fade 150ms |
| ตอนปิด | 200ms | fade 150ms |

ยังต้องเก็บ fade ไว้ เพราะเป็นสัญญาณว่าสถานะเปลี่ยน ส่วนการบอกว่า Dialog เปิดอยู่ไม่ได้พึ่ง animation เลย เพราะใช้ `role="dialog"`, `aria-modal="true"` และ `aria-labelledby` ร่วมกับการย้าย focus แทน

## 6. Code

### A. Native `<dialog>` + CSS (ไม่ต้องใช้ library)

```html
<button type="button" id="open-delete">ลบโปรเจกต์</button>

<dialog id="confirm-delete" class="dialog" aria-labelledby="confirm-delete-title">
  <h2 id="confirm-delete-title">ลบโปรเจกต์นี้?</h2>
  <p>ไฟล์ทั้งหมดในโปรเจกต์จะถูกลบถาวร</p>
  <form method="dialog">
    <button value="cancel">ยกเลิก</button>
    <button value="confirm">ลบโปรเจกต์</button>
  </form>
</dialog>

<script>
  const dialog = document.getElementById("confirm-delete");
  document.getElementById("open-delete").addEventListener("click", () => dialog.showModal());
  // คลิก Scrim เพื่อปิด
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
</script>
```

```css
.dialog {
  /* Exit state: ค่าที่ใช้ตอนปิด */
  opacity: 0;
  transform: translateY(0) scale(0.96);
  transition:
    opacity var(--ds-duration-base) var(--ds-easing-exit),
    transform var(--ds-duration-base) var(--ds-easing-exit),
    overlay var(--ds-duration-base) var(--ds-easing-exit) allow-discrete,
    display var(--ds-duration-base) var(--ds-easing-exit) allow-discrete;
}

.dialog[open] {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition:
    opacity var(--ds-duration-moderate) var(--ds-easing-enter),
    transform var(--ds-duration-moderate) var(--ds-easing-enter),
    overlay var(--ds-duration-moderate) var(--ds-easing-enter) allow-discrete,
    display var(--ds-duration-moderate) var(--ds-easing-enter) allow-discrete;
}

@starting-style {
  .dialog[open] {
    opacity: 0;
    transform: translateY(8px) scale(0.96);
  }
}

/* Scrim */
.dialog::backdrop {
  background-color: var(--ds-color-bg-scrim);
  opacity: 0;
  transition:
    opacity var(--ds-duration-base) var(--ds-easing-exit),
    overlay var(--ds-duration-base) allow-discrete,
    display var(--ds-duration-base) allow-discrete;
}
.dialog[open]::backdrop {
  opacity: 1;
  transition-timing-function: var(--ds-easing-enter);
}
@starting-style {
  .dialog[open]::backdrop { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .dialog,
  .dialog[open],
  .dialog::backdrop {
    transform: none;
    transition-property: opacity, overlay, display;
    transition-duration: var(--ds-duration-fast);
  }
  @starting-style {
    .dialog[open] { transform: none; }
  }
}
```

- `@starting-style` กับ `transition-behavior: allow-discrete` ทำให้ animation เล่นได้ทั้งตอนที่ `<dialog>` สลับจาก `display: none` และตอนปิด เบราว์เซอร์ที่ยังไม่รองรับจะเปิดและปิด Dialog ทันทีโดยไม่มี animation ซึ่งถือเป็น fallback ที่ถูกต้อง
- `showModal()` จัดการ focus trap, ปิดด้วย Esc และทำให้หน้าเดิมเป็น `inert` ให้เอง
- `--ds-color-bg-scrim` เป็นชื่อตัวอย่าง ถ้าในระบบยังไม่มี token สำหรับ Scrim ให้เพิ่มใน `skills/design-system-pro/assets/tokens/*.tokens.json` ก่อน แล้วค่อยรัน `python3 scripts/tokens.py build`

### B. Next.js + shadcn/ui `Dialog` (Radix) + Tailwind v4

shadcn `Dialog` ใช้ `data-state="open|closed"` และ Radix รอให้ exit animation เล่นจบก่อนค่อยถอด element ออก จึงใช้ keyframes ได้เลย

```css
/* globals.css */
@keyframes dialog-in {
  from { opacity: 0; transform: translate(-50%, calc(-50% + 8px)) scale(0.96); }
}
@keyframes dialog-out {
  to { opacity: 0; transform: translate(-50%, -50%) scale(0.96); }
}
@keyframes fade-in  { from { opacity: 0; } }
@keyframes fade-out { to { opacity: 0; } }

[data-slot="dialog-content"][data-state="open"]   { animation: dialog-in var(--ds-duration-moderate) var(--ds-easing-enter); }
[data-slot="dialog-content"][data-state="closed"] { animation: dialog-out var(--ds-duration-base) var(--ds-easing-exit); }
[data-slot="dialog-overlay"][data-state="open"]   { animation: fade-in var(--ds-duration-base) var(--ds-easing-enter); }
[data-slot="dialog-overlay"][data-state="closed"] { animation: fade-out var(--ds-duration-base) var(--ds-easing-exit); }

@media (prefers-reduced-motion: reduce) {
  [data-slot="dialog-content"][data-state="open"]   { animation: fade-in var(--ds-duration-fast) linear; }
  [data-slot="dialog-content"][data-state="closed"] { animation: fade-out var(--ds-duration-fast) linear; }
}
```

- ให้ลบ class `data-[state=open]:animate-in zoom-in-95 ...` เดิมที่อยู่ใน `components/ui/dialog.tsx` ออก เพื่อไม่ให้ animation สองชุดชนกัน
- Keyframes ต้องรวม `translate(-50%, -50%)` ไว้ด้วย เพราะ shadcn จัด Dialog ไว้กลางจอด้วย transform ถ้าในโปรเจกต์ใช้วิธีจัดกลางแบบอื่น (เช่น grid) ให้ตัดส่วนนี้ออก
- ถ้าโปรเจกต์ใช้ `motion/react` อยู่แล้ว ให้ใส่ `MotionConfig reducedMotion="user"` ไว้ที่ root แล้วกำหนด `initial={{ opacity: 0, scale: 0.96, y: 8 }}` และ `transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}` ส่วน exit ใช้ `duration: 0.2, ease: [0.4, 0, 1, 1]`

## 7. Checklist

- [x] Purpose: บอกว่ามีชั้นใหม่ขึ้นมาทับหน้าเดิม และต้องสนใจ Dialog ก่อน
- [x] Duration และ easing ใช้ token ทั้งหมด และตอนปิด (200ms) สั้นกว่าตอนเปิด (300ms) ราว 33%
- [x] Animate แค่ `opacity` กับ `transform` (Showcase ใช้ `backdrop-filter` เป็นข้อยกเว้นที่ระบุเหตุผลไว้แล้ว)
- [x] ระบุ Reduced motion แยกทุก property: ตัด scale และ translateY ออก เหลือ fade 150ms
- [x] Animation ที่ขวางผู้ใช้ไม่เกิน 500ms และกดปิดระหว่างเล่นได้
- [x] ไม่ได้ใช้ animation บอกความหมายเพียงอย่างเดียว: มี `aria-modal`, `aria-labelledby` และการย้าย focus
- [ ] ทดสอบบน Android ระดับกลางที่ CPU throttling 4x ใน Chrome DevTools: ต้องไม่มี long task และได้ 60fps
- [ ] เปิด Paint flashing แล้วต้องเห็นว่ามีแค่ Dialog กับ Scrim ที่ repaint

## 8. Next step

- Spec ของ Dialog ทั้งตัว (ขนาด, padding, state, ปุ่มไหนได้ focus ก่อน): ใช้ ui-component-pro
- ประกอบเข้ากับ codebase จริงและแก้ `components/ui/dialog.tsx`: ใช้ designer-to-code-pro
- ข้อความยืนยันการลบและข้อความบนปุ่ม: ใช้ microcopy-pro
