ใช้ 12-column grid ที่ระดับหน้า (media query) แล้วให้ KPI card, chart card และตารางจัดตัวเองตามความกว้างของ container (container query) ลำดับบนมือถือ = ลำดับความสำคัญ: KPI, กราฟหลัก, กราฟรอง, ตาราง

## 1. Assumptions

Assumed: Web app มี sidebar, Light + Dark, กราฟหลักเป็นแนวโน้มตามเวลา กราฟรองเป็นสัดส่วนหรือเปรียบเทียบหมวด, ตารางมี 6-8 คอลัมน์, breakpoint จาก token `sm` 640 / `md` 768 / `lg` 1024 / `xl` 1280

## 2. Grid spec

| Range | Columns | Margin | Gutter | Max content width | Navigation |
| --- | --- | --- | --- | --- | --- |
| Under 640 | 4 | 16 | 16 | 100% | Header + menu button (หรือ bottom tab bar 3-5 items) |
| 640-1023 | 8 | 24 | 24 | 100% | Navigation rail (icon + label สั้น) |
| 1024-1439 | 12 | 32 | 24 | 1200 | Sidebar 264px, ยุบเป็น rail ได้และจำ state |
| 1440+ | 12 | auto (centered) | 32 | 1280 | Sidebar 264px |

## 3. Block map

| Block | Under 640 | 640-1023 | 1024+ |
| --- | --- | --- | --- |
| KPI x4 | 2 x 2 (แต่ละตัว 2 col) | 4 ตัวเรียงแถวเดียว (ตัวละ 2 col) | 4 ตัวเรียงแถวเดียว (ตัวละ 3 col) |
| กราฟ 1 (แนวโน้ม) | เต็มความกว้าง สูง 240 | เต็มความกว้าง 8 col สูง 280 | 8 col สูง 360 |
| กราฟ 2 (สัดส่วน/หมวด) | เต็มความกว้าง สูง 240 | เต็มความกว้าง 8 col สูง 280 | 4 col สูง 360 (เท่ากราฟ 1) |
| ตาราง | Card list แสดง 4 ฟิลด์หลัก แตะเพื่อดูรายละเอียด | ตาราง เลื่อนแนวนอนในกรอบของตัวเอง คอลัมน์แรก sticky | ตารางเต็ม 12 col |

กติกาเพิ่มเติม
- ความสูงแถวกราฟใช้ค่าคงที่ร่วมกัน (ทวีคูณของ 120px: 240 / 360) ให้แกน x ของสองกราฟอยู่ระดับเดียวกันบน desktop
- ห้ามซ่อนกราฟบนมือถือ ถ้าต้องลดจำนวน ให้ย้ายกราฟ 2 ไปเป็น tab หรือหน้าย่อย ซึ่งยังเข้าถึงได้
- ที่ 640-767 ถ้า KPI 4 ตัวในแถวเดียวแคบกว่า 140px ต่อการ์ด ให้คง 2 x 2 ไว้จนถึง `md` 768 (เลือก breakpoint ตามจุดที่เนื้อหาพัง แล้ว snap ไปที่ token)

## 4. Component rules (container query)

| Component | ความกว้าง container | Layout |
| --- | --- | --- |
| `KpiCard` | น้อยกว่า 220px | label, ตัวเลข, delta เรียงแนวตั้ง ซ่อน sparkline |
| `KpiCard` | 220px ขึ้นไป | ตัวเลข + delta ด้านซ้าย, sparkline ด้านขวา (`grid-cols-[1fr_auto]`) |
| `ChartCard` | น้อยกว่า 400px | legend ย้ายไปใต้กราฟ, tick แกน x ลดเหลือ 4-6 จุด |
| `ChartCard` | 400px ขึ้นไป | legend ด้านบนขวา, tick เต็ม |
| `DataTable` | น้อยกว่า 600px | render เป็น card list (4 ฟิลด์: ID, ชื่อ, ยอด, สถานะ) |
| `DataTable` | 600px ขึ้นไป | ตาราง, wrapper `overflow-x: auto`, คอลัมน์แรก sticky |

ใช้ container query เพราะ `KpiCard` ตัวเดียวกันอาจถูกวางใน sidebar 264px หรือ main column 900px ถ้าผูกกับ viewport จะพังทันทีที่ย้ายตำแหน่ง

## 5. Spacing และ type

| รายการ | ค่า |
| --- | --- |
| Gap ระหว่างการ์ดใน grid | 16 (mobile) / 24 (tablet, desktop) |
| Padding ในการ์ด | 16 (การ์ดแคบกว่า 320px) / 24 |
| ระยะระหว่าง section (KPI / กราฟ / ตาราง) | 24 (mobile) / 32 (desktop) |
| ตัวเลข KPI | `clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)` (24 -> 36), ใช้ `font-variant-numeric: tabular-nums` |
| หัวข้อหน้า H1 | `clamp(1.875rem, 1.4rem + 2vw, 3rem)` (30 -> 48) |
| Body, ตัวเลขในตาราง | 16px คงที่, ตัวเลขชิดขวา tabular-nums |
| Label ไทยบน KPI | ไม่ต่ำกว่า 14px, line-height 1.45 ขึ้นไป |

## 6. Edge cases

| กรณี | ผลที่ต้องได้ |
| --- | --- |
| 320px | KPI 2 x 2 ยังพอดี (การ์ดละประมาณ 136px), ตัวเลขยาวเช่น "฿12,345,678" ย่อเป็น "฿12.3M" และมีค่าเต็มใน `aria-label` หรือ tooltip |
| Zoom 200% (1280 -> 640 effective) | layout เปลี่ยนเป็น range tablet โดยหน้าไม่เลื่อนแนวนอน (WCAG 1.4.10) ตารางเลื่อนเฉพาะในกรอบของตัวเอง |
| Landscape phone (สูงประมาณ 390) | กราฟคงความสูง 240 ไม่ใช้ `vh` กำหนดความสูงกราฟ |
| Ultra-wide 2560 | content ถูกจำกัดที่ 1280 อยู่กลางจอ กราฟไม่ยืดจนอ่านยาก |
| Label ไทยยาว | KPI label ตัดที่ 2 บรรทัด (`line-clamp-2`) พร้อม `title`, หัวคอลัมน์ตาราง wrap ได้ ไม่ตัดคำ |
| ตารางว่าง / ข้อมูลเยอะ | Empty state ในพื้นที่ตาราง สูงขั้นต่ำ 240, เกิน 20 แถวใช้ pagination แทน scroll ยาว |
| Loading | Skeleton คงขนาดเดียวกับการ์ดจริง เพื่อไม่ให้ layout shift (CLS) |

## 7. Code sketch (Tailwind v4)

```tsx
<main className="@container mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
  {/* KPI: 2x2 -> 4 คอลัมน์ */}
  <section aria-label="ตัวชี้วัดหลัก"
    className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
    {kpis.map((k) => <KpiCard key={k.id} {...k} />)}
  </section>

  {/* กราฟ: ซ้อนกัน -> 8/4 */}
  <section className="mt-6 grid grid-cols-1 gap-4 lg:mt-8 lg:grid-cols-12 lg:gap-6">
    <ChartCard className="h-60 sm:h-70 lg:col-span-8 lg:h-90" title="รายได้รายวัน" />
    <ChartCard className="h-60 sm:h-70 lg:col-span-4 lg:h-90" title="ยอดขายตามช่องทาง" />
  </section>

  {/* ตาราง */}
  <section className="mt-6 lg:mt-8">
    <DataTable rows={orders} />
  </section>
</main>
```

```tsx
// KpiCard: จัดตัวเองตามความกว้างของการ์ด
<article className="@container rounded-lg bg-[var(--ds-color-bg-surface)] p-4">
  <div className="grid gap-2 @min-[220px]:grid-cols-[1fr_auto] @min-[220px]:items-end">
    <div>
      <p className="line-clamp-2 text-sm text-[var(--ds-color-text-muted)]">{label}</p>
      <p className="text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-semibold tabular-nums">{value}</p>
      <p className="text-sm tabular-nums">{delta}</p>
    </div>
    <Sparkline className="hidden h-10 w-24 @min-[220px]:block" aria-hidden="true" />
  </div>
</article>
```

```tsx
// DataTable: card list ใต้ 600px, ตาราง + scroll ภายในตั้งแต่ 600px
<div className="@container">
  <ul className="grid gap-3 @min-[600px]:hidden">{/* OrderCard x n */}</ul>
  <div role="region" aria-label="ตารางออเดอร์" tabIndex={0}
    className="hidden overflow-x-auto @min-[600px]:block">
    <table className="min-w-[720px] w-full">
      {/* th/td แรก: sticky start-0 bg-[var(--ds-color-bg-surface)] */}
    </table>
  </div>
</div>
```

## 8. Next step

- เลือกชนิดกราฟ, data color token และรูปแบบ KPI card (delta, sparkline, การจัดรูปตัวเลขไทย/อังกฤษ) ส่งต่อให้ **dataviz-pro**
- ลงมือทำจริงด้วย Next.js + shadcn/ui (`Card`, `Table`) และ state loading/empty/error ส่งต่อให้ **designer-to-code-pro**
- ตรวจ reflow 320px, zoom 200% และตารางที่เลื่อนด้วยคีย์บอร์ดได้ ส่งต่อให้ **accessibility-pro**
