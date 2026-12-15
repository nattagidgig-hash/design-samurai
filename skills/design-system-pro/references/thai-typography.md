# Thai Typography for UI

Thai script stacks up to four levels on one line: upper vowels (ิ ี ึ ื), tone marks (่ ้ ๊ ๋) above them, base consonants, and lower vowels (ุ ู). Latin metrics leave no room for this. Every rule below follows from that fact.

## Typeface selection

| Use | Recommended | Notes |
| --- | --- | --- |
| UI text | IBM Plex Sans Thai | Loopless, 7 weights, matching Latin, open license (OFL) |
| UI text, wide coverage | Noto Sans Thai | Variable font, pairs with Noto Sans for Latin |
| Display, marketing | Anuphan, Prompt, Kanit | Loopless, strong at 24px and above; Kanit is tight, test line height |
| Formal documents, government, education | Sarabun, Noto Sans Thai Looped | Looped forms read as formal and are easier for older readers |
| Code, numbers in tables | IBM Plex Mono + `tabular-nums` | Plex Mono has no Thai glyphs; Thai falls back to Plex Sans Thai |

Rules
- Loopless (โมเดิร์น, no head loops) for product UI. Looped (มีหัว) for long-form reading, formal or older audiences. Never mix the two in one product.
- Pick a Thai face whose Latin is designed with it, or set the Latin face first in the stack and confirm x-heights match within about 5%. Thai set at the same px looks smaller than Latin; this is why Thai UI text starts at 14px.
- Load only the weights in the type scale (usually 400, 500, 600). Each Thai weight file is 40-90 KB; subset with `unicode-range` and use `font-display: swap`.

## Metrics

| Property | Latin | Thai | Why |
| --- | --- | --- | --- |
| Body line height | 1.5 | 1.7 | Room for upper vowel + tone mark without touching the line above |
| Heading line height | 1.2-1.35 | 1.45 | 1.2 clips tone marks in multi-line headings |
| Button, chip, tab label | 1.25 | 1.45 | Fixed-height controls clip marks when line height is 1 |
| Min size, body | 14px | 16px | Thai counters close up at small sizes |
| Min size, UI label | 12px | 14px | 12px Thai is unreadable on standard-density screens |
| Letter spacing | Can tighten display | 0 always | Negative tracking collides marks; positive tracking breaks clusters visually |
| Text transform | uppercase allowed | None | Thai has no case; uppercase on a mixed label shouts only the Latin part |

Implementation
- Set `lang="th"` on the document or on Thai blocks. Browsers pick Thai line-breaking and fonts from it, and `:lang(th)` rules in `tokens.css` apply the line heights.
- Never use `overflow: hidden` together with `line-height: 1` on a Thai label. Use padding to set control height and let line height be 1.45.
- Vertical centering: Thai glyphs sit lower than Latin caps in most fonts. Check centering with a label that has both a tone mark and a lower vowel, for example "ปุ่มสั่งซื้อ" or "ผู้ใช้".

## Line breaking

Thai has no spaces between words. Browsers break with a dictionary (ICU), which is right most of the time and wrong for brand names, new words and English-Thai mixes.

- Never use `word-break: break-all` on Thai. It splits words mid-syllable.
- Insert `<wbr>` or U+200B (zero-width space) at safe points in long brand names and headings you control.
- `text-wrap: balance` for headings and `text-wrap: pretty` for paragraphs are safe with Thai and reduce one-word last lines.
- Ellipsis (`text-overflow: ellipsis`) is grapheme-aware in modern browsers. Prefer two-line clamp (`line-clamp: 2`) to one line, because Thai labels run 20-40% longer than English.
- Line length: 45-75 characters for Latin, about 35-60 Thai characters at the same measure, since Thai characters include combining marks. Cap paragraphs at `max-width: 65ch`.

## Numbers, dates, currency

| Item | Use | Avoid |
| --- | --- | --- |
| Digits | Arabic 0-9 | Thai digits ๐-๙ (only for formal or ceremonial documents) |
| Date | `Intl.DateTimeFormat('th-TH')` gives Buddhist Era (พ.ศ. 2569). Use `th-TH-u-ca-gregory` when the product uses CE | Mixing พ.ศ. and ค.ศ. on one screen |
| Short date | 12 ธ.ค. 2569 | 12/12/69 (ambiguous with CE years) |
| Time | 14:30 น. | 2:30 PM in a Thai UI |
| Currency | `Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' })` -> ฿1,250.00; in body copy "1,250 บาท" | Mixing ฿ and บาท on one screen |
| Tables | `font-variant-numeric: tabular-nums` | Proportional numerals in money columns |

## Copy length budget

Plan components for the longer language. A Thai label is commonly 1.2-1.4x the width of its English source; German and Russian are wider still if the product will localize further. Test every fixed-width component (tab, chip, button, table header) with the longest real label, not with "Button".
