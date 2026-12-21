---
name: i18n-theme-pro
description: Add production-ready multi-language (Thai and English, extensible) and Light/Dark theme switching to an existing website or app in any stack - Astro, Next.js, Vite, plain HTML, Vue, Svelte - without changing its brand, layout or stack. Covers translation dictionaries, header switchers with Lucide sun and moon, localStorage with blocked-storage fallback, prefers-color-scheme, no flash of the wrong theme, translated alt, aria, title and meta, JavaScript-generated messages, single-file HTML export, and automated tests for every language and theme state. Use whenever the user wants a language switcher, a bilingual or English version of a site, dark mode or a theme toggle on a real project, including Thai requests like "เพิ่มปุ่มเปลี่ยนภาษา TH/EN", "ทำเว็บสองภาษา", "ทำ dark mode ให้เว็บ", "เพิ่มปุ่มสลับธีม", "แปลเว็บเป็นภาษาอังกฤษ".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# i18n + Theme Pro

Ship language and theme switching into a project that already exists, so it works the day it lands: every string translated, no key or wrong theme ever on screen, nothing the user typed lost, and tests that prove it in all four states. The project's brand, layout and stack stay as they are; this skill adds a layer, it does not redesign.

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

## Defaults (the standard brief)

Apply these unless the project or the user says otherwise. The full brief, ready to paste into any agent, is `references/brief-template.md`.

| Area | Default |
| --- | --- |
| Languages | Thai default, English second; dictionary per language so a third is one file |
| Language control | Text `TH` / `EN` (never flags), right side of the header, `aria-pressed` on the active one |
| Theme control | One button, Lucide Moon (in Light) and Sun (in Dark), `aria-pressed` = dark, next to the language control |
| Switching | Instant, no reload, no lost form values, language and theme independent |
| Persistence | `localStorage` keys `site-lang`, `site-theme`; in-memory fallback when storage throws |
| First visit | Thai; theme from `prefers-color-scheme`; a user choice always wins and is followed until changed |
| Theme mechanism | `data-theme="light|dark"` on `<html>`, semantic tokens via CSS variables, `color-scheme` set |
| No flash | Blocking inline init script first in `<head>`, before stylesheets |
| No JavaScript | Page is rendered in Thai at build time and fully readable; switchers hidden |
| Hit area | 44 x 44 px for every control; focus-visible ring `color-border-focus` |
| Forbidden | `filter: invert()`, auto-inverting photos or logos, translation APIs, API keys, new backend or database, monthly cost |
| Untouchable | Prices, currency, phone numbers, addresses, links, legal and business data |

## Kit

Tested, framework-free files in `assets/kit/` (drop in, then adapt names to the project's tokens):

| File | Job |
| --- | --- |
| `assets/kit/prefs-init.js` | Inline in `<head>`: theme and language before first paint, `.js` class |
| `assets/kit/prefs.js` | Runtime: dictionary lookup with fallback, `data-i18n` and `data-i18n-attr` application, switchers, storage, OS theme sync, `prefs:change` event, `window.SitePrefs` |
| `assets/kit/switchers.html` | Header markup: TH/EN group and theme toggle with Lucide icons |
| `assets/kit/switchers.css` | Token-based styles, 44 px targets, reduced motion, forced colors |
| `assets/kit/check-i18n.mjs` | Static check: key parity, empty values, placeholder mismatch, Thai left in English, keys used but undefined |
| `assets/kit/prefs.spec.ts` | Playwright acceptance tests: 4 states x 6 widths plus every edge case in the brief |
| `assets/kit/demo/` | Working single-file demo and `build.mjs`, the reference for an export step |

Markup contract and runtime details: `references/i18n.md`. Theme design and dark palette rules: `references/theme.md`. Per-framework wiring (Astro, Next.js, Vite or static HTML, Vue, Svelte) and export: `references/framework-recipes.md`. Test plan and report format: `references/testing.md`.

## Workflow

1. **Read before touching.** `AGENTS.md`, `README.md`, `spec/SPEC.md` or equivalent, `package.json`, the layout or root template, every page and component, client scripts, export and token scripts (for example `tools/export.mjs`, `tools/tokens.mjs`), and the existing tests. Run the build and the tests once and record the baseline.
2. **Inventory.** List every user-visible string by source: markup text, attributes (`alt`, `aria-label`, `title`, `placeholder`, `content` of meta), `<title>`, strings built in JavaScript (validation, toasts, summaries such as a LINE message), and data files. Mark what must not change (prices, phone, links). Output it as a table before editing.
3. **Tokens.** Find how colors are defined. If the project has no semantic layer, add one (background, surface, text, muted text, border, input border, fill, fill text, focus, error, success, shadow) with Light and Dark values and route every component through it; hand palette decisions to design-system-pro. Check each pair against WCAG 2.2 AA with `python3 skills/design-system-pro/scripts/contrast.py`.
4. **Dictionaries.** `th.json` and `en.json` (nested, `section.element` keys), loaded from one module. Render the default language at build time; ship all dictionaries inline as JSON for the runtime, never fetched, so offline and file:// work. English is written for the business, not translated word for word; copy quality goes to microcopy-pro.
5. **Wire.** Init script, runtime, switchers in the header (desktop right side; on mobile in the header bar if logo + controls + menu fit at 320 px, else as the first row of the mobile menu), `data-i18n` on text-only elements, `data-i18n-attr` for attributes, `SitePrefs.t()` for JavaScript strings, and a `prefs:change` listener for anything rendered from state.
6. **Export.** If the project exports a single HTML file, inline the init script, runtime and dictionaries there and escape `</script` in inlined code. Re-run the export.
7. **Test.** `check-i18n.mjs`, the adapted `prefs.spec.ts`, the old suite (updated to the new structure, nothing deleted to make it pass), the build, and the exported file opened from disk. Fix and re-run until green.
8. **Report.** What changed, the test matrix with real results, what was not tested and why. Update README and SPEC.

## Output Format

1. **Baseline** - stack, build and test status before changes, files read
2. **Inventory** - string sources and counts, protected data
3. **Plan** - files to add or change, token changes, mobile placement decision
4. **Changes** - grouped by file, code in full for new files
5. **Test report** - matrix (4 states x 6 widths) and edge cases, each pass or fail with the command used
6. **Open items** - anything untested or needing a human (English tone review, brand dark palette sign-off)

For a question rather than an implementation, answer with the relevant rows of Defaults and the matching reference section only.

## Checklist

- [ ] Baseline build and tests recorded before any change
- [ ] Every string source in the inventory is translated, including alt, aria, title, meta and JavaScript strings
- [ ] Prices, currency, phones, links unchanged; `check-i18n.mjs` reports 0 errors
- [ ] Init script is the first script in `<head>`; no flash of the wrong theme on reload in Dark
- [ ] Storage blocked, JavaScript off, and file:// export all checked
- [ ] Form values survive both switches; language and theme never change each other
- [ ] Dark palette designed from the brand, contrast checked, no `invert()`, photos and logos untouched (logo variant only if one exists)
- [ ] All 24 matrix cases and edge cases pass; old tests kept and updated
- [ ] README and SPEC updated; report lists only what was really run

## Example

Input (Thai): "เพิ่มปุ่ม TH/EN กับ dark mode ให้เว็บร้านกาแฟที่ทำด้วย Astro ต้อง export เป็นไฟล์เดียวส่งลูกค้าได้"

Output (Thai, abridged):

**Baseline** - Astro static, `npm run build` ผ่าน, ไม่มีเทสต์เดิม, มี `tools/export.mjs` ที่รวมเป็น HTML ไฟล์เดียว, สีกำหนดตรงใน CSS 23 จุด ยังไม่มี token

**Inventory** - ข้อความ 61 จุด (markup 44, attribute 9, JavaScript 6, meta 2) ไม่แตะราคา ฿390 / ฿690, เบอร์ 053 000 000 และลิงก์ LINE

**Plan**

| ไฟล์ | การเปลี่ยนแปลง |
| --- | --- |
| `src/i18n/th.json`, `en.json`, `index.ts` | dictionary และ `t()` สำหรับ build |
| `src/layouts/Base.astro` | init script แบบ inline ใน head, dictionary JSON, runtime |
| `src/components/LanguageSwitcher.astro`, `ThemeSwitcher.astro` | จาก kit, ใช้ token ของโปรเจกต์ |
| `src/styles/tokens.css` | semantic token 14 ตัว Light/Dark แทนสีตรง 23 จุด |
| `tools/export.mjs` | inline สคริปต์และ dictionary, escape `</script` |
| `tests/prefs.spec.ts` | 24 เคส + edge case 9 ข้อ |

Mobile: โลโก้ 112px + TH/EN 90px + theme 44px + ระยะห่าง 16px = 262px พอดีใน 288px ที่ความกว้าง 320px จึงวางไว้ที่ header ได้ ไม่ต้องย้ายไปไว้ในเมนู

**Test report** - 33/33 ผ่าน ทั้งแบบ `npm run preview` และแบบเปิดไฟล์ export จากดิสก์, check-i18n ไม่มี error, build ผ่าน, ยังไม่ได้ทดสอบบน Safari iOS จริง

## Handoff

- Dark palette for a brand, missing semantic tokens -> design-system-pro
- English copy tone, button and error wording -> microcopy-pro
- Header layout at each breakpoint -> layout-pro
- Full WCAG 2.2 audit after the change -> accessibility-pro
- Building pages or components around the switchers in Next.js + Tailwind -> designer-to-code-pro
- Switch animation beyond an instant change -> motion-ux-pro
