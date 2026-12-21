---
name: design-system-pro
description: Build or audit a design system - semantic tokens (W3C DTCG), Light/Dark and multi-brand modes, naming convention, core components, Thai typography, and governance. Use whenever the user asks for a design system, design tokens, Figma Variables, color palette, dark mode setup, naming components, or to clean up an inconsistent UI, including Thai requests like "ทำ design system", "สร้าง token", "ตั้งชื่อคอมโพเนนต์", "จัดระเบียบสีในไฟล์ Figma", "ทำ dark mode". Start here before the other Samurai skills when no tokens exist yet.
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# Design System Pro

Turn a product into a system: a small set of semantic tokens and core components that can build every screen without new colors, new names or guesses. The deliverable is something a designer can load into Figma Variables and a developer can paste into code the same day.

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

## Defaults (use without asking)

- Token set: `assets/tokens/*.tokens.json` (DTCG 2025.10). Values and contrast proof: `references/token-tables.md`. All 58 required pairs pass WCAG AA in Light and Dark.
- Code export: `assets/tokens.css` (Tailwind CSS v4 + shadcn/ui bridge).
- Typeface: IBM Plex Sans Thai (UI), Anuphan (display), IBM Plex Mono (code). Read `references/thai-typography.md` whenever the product has Thai text.
- Platform: Web, Light + Dark. Product type when unknown: say "Assumed: SaaS dashboard" and continue.

## Architecture - 3 tiers, one direction

| Tier | Example | Who references it |
| --- | --- | --- |
| Primitive | `blue.600`, `gray.900`, `space.16` | Semantic tokens only |
| Semantic | `color-bg-fill`, `color-text-muted`, `color-border-input` | Components, code, Figma layers |
| Component (optional) | `button-primary-bg` -> `color-bg-fill` | One component, only when it must diverge |

- Components never reference primitives. Changing brand or mode swaps primitives behind semantics; component specs do not change.
- Dark mode, high contrast and sub-brands are modes of the semantic tier, never new components (`Button-Dark` is a bug).
- Add the component tier only for a real divergence (for example a marketing button that must stay brand color in both modes). Otherwise it doubles maintenance for nothing.

Semantic naming: `color-{role}-{variant}-{state}`.

| Role | Tokens | Job |
| --- | --- | --- |
| bg | `color-bg`, `-subtle`, `-surface`, `-surface-hover`, `-surface-raised`, `-overlay`, `-disabled` | Canvas and containers |
| bg-fill | `color-bg-fill`, `-hover`, `-active`, `-secondary`, `-danger` | Filled controls |
| bg-status | `color-bg-success`, `-warning`, `-error`, `-info` | Banners, toasts, invalid fields |
| text | `color-text`, `-muted`, `-disabled`, `-on-fill`, `-link`, `-success`, `-warning`, `-error`, `-info` | All text |
| border | `color-border`, `-strong` (decorative), `-input` (3:1 boundary), `-focus`, `-error` | Edges and rings |
| icon | `color-icon`, `-muted`, `-on-fill` | Icons, 3:1 minimum |
| data | `color-data-1` to `-6` | Charts (see dataviz-pro) |

Non-color scales (full values in `references/token-tables.md`):
- Space: 4px grid - 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. 2px is for optical fixes only.
- Radius: `xs` 4, `sm` 6, `md` 8, `lg` 12, `xl` 16, `2xl` 24, `full`. Nested radius = outer radius - padding (card 16 with padding 8 -> inner 8).
- Type: 12, 14, 16, 18, 20, 24, 30, 36, 48. Thai UI text never below 14px; 12px is for Latin labels and numerals only.
- Line height: Latin body 1.5, Latin heading 1.2-1.35, Thai body 1.7, Thai heading and button 1.45.
- Motion: `duration-fast` 150, `base` 200, `moderate` 300, `slow` 400; easing `standard`, `enter`, `exit`, `linear`.
- Elevation: `shadow-sm/md/lg`. In Dark mode elevation comes from a lighter surface (`color-bg-surface-raised`) plus border, because shadows disappear on dark backgrounds.

## Workflow

1. **Intake.** Use what the user gave (Figma link, screenshot, list, CSS). Missing info -> apply Defaults and state the assumptions in one line. Ask only when the answer changes the token set: multi-brand? native apps? existing brand color?
2. **Audit.** Before creating anything, list what exists. If there is no source, write "Assumed audit" and audit the typical failure set below.

   | Finding | Evidence | Severity | Action |
   | --- | --- | --- | --- |
   | 3 names for one button | `Button-1`, `Btn final`, `Blue Button` | High | Merge to `Button / Primary / M` |
   | Hardcoded hex | 14 fills with no variable | High | Map to semantic tokens |
   | 7 grays | gray values 1-2% apart | Medium | Collapse to gray primitive ramp |
   | Off-grid spacing | 13, 15, 18px | Medium | Snap to 12, 16, 20 |
   | Missing states | No Focus-visible, no Error | High | Add to Core 5 |

3. **Brand mapping.** If the user has a brand color, place it on a ramp (50-950) and choose the step for `color-bg-fill` that passes 4.5:1 with `color-text-on-fill` in both modes. If none passes with white, switch `color-text-on-fill` to the dark end of the ramp for that mode (the default set does this in Dark). Report the ratio, do not assert it: compute it with `scripts/contrast.py` (ships with this skill, any pair) and, inside the Design Samurai repo, `python3 scripts/tokens.py check` for the full set.
4. **Token tables.** Output the semantic color table (Token / Light / Dark / Job) and the non-color scales. Hex appears only here.
5. **Naming.** State the convention, then rename 8-10 real layers from the audit. Always include the migration: old names stay as aliases (or a deprecated page) for one release, swaps happen with Figma's swap-instance across files, and code references are updated in the same release.

   | Before | After | Reason |
   | --- | --- | --- |
   | `Button-final-v2` | `Button / Primary / L / Default` | Version in name, no purpose |
   | `Blue Button` | `Button / Primary / M / Default` | Named by color, breaks on rebrand |
   | `Rectangle 234` | `Card / Product / Default` | Named by shape |
   | `Home CTA` | `Button / Primary / L / Default` | Named by screen |

6. **Core 5.** Button, Input, Card, Badge, Dialog. For each: variants, sizes, states, tokens per part, one Do and one Dont. Full component specs belong to ui-component-pro; hand off when the user needs more than this summary.
7. **Patterns.** Empty (title + reason + one action), Error (what + why + next step), Loading (skeleton for content, spinner for actions, nothing blank longer than 300ms).
8. **Delivery.** Point to the files: DTCG JSON for Figma (Tokens Studio reads DTCG) and Style Dictionary, `tokens.css` for code. Mode setup for Figma Variables is in `references/token-architecture.md`.
9. **Governance.** New token needs a job, Light + Dark values, a passing contrast pair and 2 real usages. New component needs 3 screens. Renames keep an alias for one release, then delete.

## Output Format

1. **Assumptions** - one line
2. **Audit** - table
3. **Tokens** - color table (Light / Dark / Job) + scales
4. **Naming** - convention + rename table
5. **Core 5** - summary per component
6. **Patterns** - Empty / Error / Loading
7. **Checklist**
8. **Next step** - which skill, and the exact input to give it

## Checklist

- [ ] No hex outside the token table; specs use semantic names
- [ ] Every semantic token has Light and Dark values
- [ ] Contrast reported with ratios: text 4.5:1, input border, icon and focus 3:1
- [ ] Spacing on the 4px grid, radius locked per size, nested radius rule applied
- [ ] Thai line height 1.7 body / 1.45 heading if the product has Thai
- [ ] Names follow `Base / Purpose / Size / State`, no version, color or screen names
- [ ] Core 5 covers Focus-visible, Disabled and Error
- [ ] Governance rules stated

## Example

Input (Thai): "ทำ token ให้แอปธนาคาร สีแบรนด์ #0B5FFF มีทั้งไทยและอังกฤษ"

Output (Thai, abridged):

**Assumptions** - Web + iOS/Android, Light + Dark, UI ภาษาไทยเป็นหลัก

**Audit** - ยังไม่มีไฟล์ จึงเป็น Assumed audit: ปุ่มหลักน่าจะมีหลายเฉด, ไม่มี Focus state, ตัวเลขยอดเงินใช้ font เดียวกับเนื้อหา

**Tokens** - วางสีแบรนด์เป็น `brand.600` ใน primitive ramp แล้วผูก `color-bg-fill` -> `brand.600` ใน Light: ตัวอักษรขาวบนสีนี้ได้ 5.13:1 ผ่าน AA ส่วน Dark ใช้ `brand.600` ต่อไม่ได้ เพราะตัวอักษร `gray.950` บนสีนี้ได้แค่ 3.93:1 จึงเลื่อนไปใช้ step ที่สว่างกว่า (`brand.400`) แล้ววัดซ้ำจนได้ 4.5:1 ขึ้นไป ยอดเงินใช้ `font-variant-numeric: tabular-nums` เพื่อให้หลักตัวเลขตรงกันในตาราง

**Naming** - `Button / Primary / L / Default` แทน `ปุ่มโอนเงิน` เพราะชื่อคอมโพเนนต์ต้องเป็นภาษาอังกฤษและบอกหน้าที่ ไม่ผูกกับหน้าจอ

**Next step** - ส่ง Token ชุดนี้ให้ ui-component-pro ทำ Spec ปุ่ม `Transfer` ครบทุก State

## Handoff

- Component specs -> ui-component-pro
- Code (Tailwind v4, shadcn/ui) -> designer-to-code-pro with `assets/tokens.css`
- Accessibility audit beyond contrast -> accessibility-pro
- Charts and dashboards -> dataviz-pro (uses `color-data-*`)
- Grid, breakpoints, fluid type -> layout-pro
- Wiring Light/Dark and TH/EN switching into a site -> i18n-theme-pro
