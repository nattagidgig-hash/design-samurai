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

Decision order
1. Start with the user brief and brand guidelines.
2. Meet applicable accessibility requirements and check whether users can complete their tasks. If a brand or project choice conflicts, explain the impact and use the closest accessible option.
3. Keep the project's stack, design system and conventions where they satisfy the brief and accessibility requirements.
4. Use Samurai defaults to fill gaps. Apply relevant skills together within the authorized scope and name their contributions.

Output language and evidence
- Reply in Thai when the user writes Thai. Keep component and token names, code and standard technical terms in English. Use the product language for UI copy and Arabic numerals in specs.
- Support factual claims with approved content, measurements, observations or reliable sources. Ground design judgments in a visible detail, user task or brand goal. Label assumptions and hypotheses.
- Never invent statistics, business outcomes, testimonials, reviews or sources. Omit unsupported facts or flag missing inputs. Label fixture content clearly.
- Lead with the decision. Keep specs and reasoning concrete, avoid hype and scale the answer to the task.

Accessibility requirements
- Apply the project's accessibility requirements. Use [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) as the default web target and account for criterion exceptions.
- Text contrast is 4.5:1, or 3:1 for large text (24 CSS px regular or about 18.66 CSS px bold). Apply 3:1 non-text contrast to visual information required to identify controls, states and meaningful graphics against adjacent colors.
- Check keyboard operation, visible focus that author content does not fully obscure, accessible names and semantics, and reflow against applicable criteria. Report coverage and gaps.

Samurai recommendations
- Prefer the project's semantic tokens and naming. When defining tokens, keep raw colors in token definitions. The default component naming pattern is Base / Purpose / Size / State.
- Choose emoji and icons to suit the brand, audience and context. Prefer the existing icon set, with Lucide as the fallback. Give controls accessible names and keep meaning available in text where needed.
- Start Thai labels and captions at 14px and body at 16px, with line heights around 1.7 for body and 1.45 for headings and controls. Confirm readability with actual content. These are typography recommendations.
- Include interaction states as applicable, including Default, Hover, Focus-visible, Active, Disabled, Loading, Error and Selected.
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
