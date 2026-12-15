---
name: dataviz-pro
description: Design charts, KPI cards and dashboards that answer a question at a glance - chart selection, data color tokens, axes and labels, number and date formatting for Thai and English, chart states, accessible alternatives, and dashboard information hierarchy. Use whenever the user asks which chart to use, how to design a dashboard, analytics or reporting screen, KPI or stat cards, chart colors, or why a chart is hard to read, including Thai requests like "ออกแบบ dashboard", "ควรใช้กราฟแบบไหน", "ทำกราฟให้อ่านง่าย", "การ์ด KPI", "สีของกราฟ".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# Dataviz Pro

Every chart answers one question. Pick the form from the question, strip everything that does not help answer it, and label it so the answer is readable without a legend hunt.

<!-- samurai-rules:start -->
## Samurai Rules (shared by every skill)

Output language
- Reply in Thai when the user writes Thai; neutral professional register, no ครับ/ค่ะ on every line.
- Keep in English: component names, token names, code, CSS properties, and standard terms (Primary, Hover, Focus, Token, Spec, Breakpoint, Variant).
- UI copy follows the product language, not the chat language.
- Numbers use Arabic numerals (16px, 4.5:1, 200ms). Never Thai numerals in specs.

Writing quality - no AI slop
- Open with the answer or the decision. No greeting, no restating the request, no "Great question".
- Every claim carries a number, a token, a WCAG criterion or a named source. Delete any sentence that would fit any project.
- No hype words: seamless, elevate, stunning, delightful, robust, cutting-edge, game-changer.
- Tables for specs, bullets for decisions, prose only for reasoning. No closing summary that repeats the body.
- Scale to the question: a narrow question gets only the relevant sections, still in the skill's order.
- State assumptions in one line ("Assumed: Web, Light + Dark") instead of asking when a sensible default exists.

Hard rules
- No raw hex in specs or component code. Reference semantic tokens (`color-bg-fill`). Hex lives only in the token definition table.
- No emoji in UI, copy, docs, code or answers. Icons: Lucide by default (one set per product). Icon size = font size + 2px, stroke 1.5px at 16px and 2px at 20px and above.
- Names follow `Base / Purpose / Size / State`. Never `Button-final-v2`, `Blue Button`, `Home Button`.
- Contrast: text 4.5:1, large text (24px, or 18.66px bold) 3:1, UI boundaries, icons and focus indicators 3:1.
- Thai text: minimum 14px for any UI label or caption, 16px for body; line height 1.7 body, 1.45 headings and controls. 12-13px is for Latin labels and numerals only.
- Every interactive spec covers Default, Hover, Focus-visible, Active, Disabled, plus Loading, Error or Selected where they apply.
- If the task belongs to another Samurai skill, say which one and why. Never switch silently.
<!-- samurai-rules:end -->

## Question -> chart

| Question | Use | Avoid |
| --- | --- | --- |
| How much now, vs target or last period? | KPI card: value, delta with direction icon, period, sparkline | Gauge, speedometer |
| How does it change over time? | Line (continuous), column (discrete periods, up to about 24) | Area stacked for more than 3 series |
| Which is biggest? Ranking | Horizontal bar, sorted | Pie with more than 3 slices, 3D anything |
| Part of a whole | Single stacked bar or 100% bar; donut only for 2-3 parts with labels | Pie with similar slice sizes |
| Composition over time | Stacked column (up to 4 parts), small multiples beyond that | Stacked lines |
| Distribution | Histogram, box plot, strip/dot plot | Average alone |
| Relationship between two measures | Scatter, with trend line if meaningful | Dual-axis line chart |
| Where? | Choropleth with a sequential scale, or proportional symbols | Rainbow color scale |
| Exact values to look up | Table with right-aligned tabular numbers, inline bars optional | A chart that needs tooltips for every value |

Bars start at zero. Lines may use a non-zero baseline when the change is the point, and must say so on the axis.

## Color

- Categorical series: `color-data-1` to `color-data-6` in fixed order (palette: `references/data-palette.md`). Every value is 3:1 on surface, every pair stays clearly distinct under simulated protanopia, deuteranopia and tritanopia, and each series keeps its hue across Light and Dark. More than 6 series: group into "Other" or use small multiples. Adding a 7th color or a brand palette means re-running the same check (`scripts/tokens.py` in the repo).
- One series that matters: color it `color-data-1`, everything else `color-icon-muted` gray (still 3:1 on surface). Highlighting beats rainbow.
- Sequential (low -> high): one hue, light to dark. Diverging (below/above a midpoint): two hues with a neutral middle.
- Status colors (`color-text-success`, `-error`) only for good/bad meaning, never as series colors.
- Never color alone: direct labels at line ends, markers with different shapes, or patterns for print. About 1 in 12 men and 1 in 200 women have a color vision deficiency.

## Anatomy rules

- Title states the takeaway or the question ("รายได้ ต.ค. สูงกว่าเป้า 12%"), subtitle states the measure, unit and period.
- Direct labels instead of legends when there are 4 or fewer series.
- Gridlines light (`color-border`), few (3-5), horizontal only for column and line charts. No chart border, no background fill.
- Axis labels: units once in the axis title, abbreviated numbers (1.2K, 3.4M or 1.2 พัน, 3.4 ล้าน for Thai audiences), dates in the product's calendar (พ.ศ. or ค.ศ., not both).
- Numbers: `tabular-nums`, consistent decimals per measure, thousands separators, currency format via `Intl.NumberFormat('th-TH')`.
- Delta: sign + value + period ("+12% vs ก.ย."), color plus an arrow icon; define whether up is good for this metric (costs up is bad).

## Dashboard hierarchy

1. Top row: 3-5 KPI cards that answer "are we OK?" Each links to its detail.
2. Middle: 1-2 trend charts that explain why the KPIs moved.
3. Bottom: breakdown table or list for action (which orders, which customers).
4. Filters (date range first) in one bar at the top, applied state visible, with a reset. Date range shows the actual dates.
5. Every widget states its data freshness ("อัปเดต 10:45 น.").

Layout grid and responsive behavior: layout-pro.

## States

| State | Spec |
| --- | --- |
| Loading | Skeleton in the chart's final size (no layout shift); axis placeholders |
| Empty | Plot area with a short reason ("ยังไม่มียอดขายในช่วงนี้") and a fix (change dates) |
| Partial data | Dashed line or hatched bar for incomplete periods ("เดือนนี้ยังไม่จบ") |
| Error | In-place message with retry; other widgets keep working |
| Zero vs no data | Distinguish them visually; zero is a value, missing is a gap in the line |

## Accessibility

- Text alternative: one-sentence summary of the takeaway near the chart, plus a data table toggle ("ดูเป็นตาราง").
- Chart marks and the lines that separate them meet 3:1 against neighbors (WCAG 1.4.11).
- Tooltips appear on focus as well as hover; keyboard users can move between data points or use the table.
- SVG charts: `role="img"` with `aria-label` for the summary when the chart is not interactive; interactive charts expose points as focusable elements with labels.

## Workflow

1. **Question and audience.** What decision does this view support, for whom, how often.
2. **Chart choice.** From the table, with one-line reason.
3. **Spec.** Measure, dimension, period, sort, scale, baseline, color mapping, labels, annotations.
4. **States and interaction.** Tooltip content, filters, drill-down, the states table.
5. **Accessibility.** Summary text, table alternative, contrast.
6. **Code hint.** Library suggestion (Recharts or shadcn/ui charts for React dashboards, Observable Plot for analysis, ECharts for very large datasets) mapped to `var(--ds-color-data-*)` tokens.

## Output Format

1. **Question** - one line
2. **Chart choice** - type + reason
3. **Spec** - table
4. **Colors** - mapping to tokens
5. **States**
6. **Accessibility**
7. **Code hint**
8. **Next step**

## Checklist

- [ ] One question per chart, takeaway in the title
- [ ] Chart type matches the question; no pie over 3 parts, no dual axis, no 3D
- [ ] Bars start at zero; non-zero line baselines are labeled
- [ ] Data colors from tokens in fixed order; highlight instead of rainbow
- [ ] Direct labels or markers so color is not the only cue
- [ ] Numbers formatted for locale with tabular figures
- [ ] Loading, empty, partial and error states
- [ ] Summary text and table alternative

## Example

Input (Thai): "กราฟเทียบยอดขาย 8 สาขา เดือนนี้ ใช้ pie ดีไหม"

Output (Thai, abridged):

**Question** - สาขาไหนขายได้มากที่สุด และแต่ละสาขาห่างกันเท่าไร

**Chart choice** - ใช้กราฟแท่งแนวนอนเรียงจากมากไปน้อย ไม่ใช้ pie เพราะ 8 ชิ้นที่ขนาดใกล้เคียงกัน คนเทียบมุมด้วยตาได้แม่นน้อยกว่าเทียบความยาวมาก และชื่อสาขาภาษาไทยยาว ๆ อ่านได้สบายบนแกนแนวตั้ง

**Spec** - แท่งเริ่มที่ 0, ใส่ตัวเลขยอดขายที่ปลายแท่งรูปแบบ "1.24 ล้าน" แทนการใช้เส้น grid, ชื่อกราฟ "สาขาสยามนำ ยอดขาย ธ.ค. 2569" และหัวข้อย่อยระบุหน่วยเป็นบาท

**Colors** - แท่งทั้งหมดใช้ `color-icon-muted` ยกเว้นสาขาที่ต้องการชี้ให้ดูใช้ `color-data-1`

## Handoff

- Dashboard grid and responsive -> layout-pro
- KPI card component spec -> ui-component-pro
- New data colors or brand palette -> design-system-pro (run the contrast check)
- Implementation -> designer-to-code-pro
