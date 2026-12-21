---
name: designer-to-code-pro
description: Turn a Figma design, screenshot or description into production frontend - Next.js App Router, TypeScript, Tailwind CSS v4 and shadcn/ui - wired to the Samurai design tokens, with every state (loading, empty, error), responsive behavior, accessibility and a way to run it. Also writes prompts and project rules for AI coding tools (Claude Code, Cursor, Codex) and Figma MCP workflows. Use whenever the user asks to build a page or component from a design, convert Figma to code, set up Tailwind or shadcn with tokens, fix why code looks different from Figma, or write a prompt for an AI coding tool, including Thai requests like "แปลง Figma เป็นโค้ด", "สร้างหน้านี้ด้วย Next.js", "ตั้งค่า Tailwind กับ token", "โค้ดไม่เหมือนดีไซน์", "เขียน prompt ให้ Cursor".
license: MIT
metadata:
  pack: design-samurai
  version: "2.0.0"
---

# Designer to Code Pro

Ship the design as working code, not a screenshot of it: components that share tokens with Figma, every state a real user meets, layouts that hold at any width, and a command that runs it.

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

## Default stack (state it, then adapt if the user's project differs)

| Layer | Default | Notes |
| --- | --- | --- |
| Framework | Next.js App Router, TypeScript strict | Server Components by default; `"use client"` only for state, effects, event handlers, browser APIs |
| Styling | Tailwind CSS v4 | CSS-first config in `app/globals.css` with `@theme`; no `tailwind.config.js` needed |
| Components | shadcn/ui | Code copied into `components/ui`, owned and edited by the project |
| Tokens | `assets/tokens.css` from this skill | Utilities `bg-fill`, `text-fg-muted`, `border-line-input`, `ring-focus`; shadcn variables bridged |
| Icons | `lucide-react` | Size via `size-4`/`size-5`, `strokeWidth={1.75}`, `aria-hidden` when decorative |
| Fonts | `next/font/google` | IBM Plex Sans Thai with `subsets: ["thai", "latin"]` |
| Variants | `class-variance-authority` + `cn()` | Ships with shadcn |
| Motion | CSS first, `motion/react` for gestures and exit animations | See motion-ux-pro |

Existing project on another stack (Vite, Remix, Vue, Svelte, plain HTML): keep the tokens CSS and the component structure, change syntax only. Tailwind v3 project: map tokens in `tailwind.config` `theme.extend.colors` to the same `var(--ds-*)` names.

## Rules for generated code

- Tokens only. No hex, `rgb()` or arbitrary color values (`bg-[#hex]`) in components. Spacing from the default 4px scale (`p-4` = 16px); arbitrary values (`p-[13px]`) need a comment explaining why.
- One component per file, named in PascalCase, props typed with an exported interface. Lists render from data, never copy-pasted JSX.
- Every data-driven view handles loading (`loading.tsx` or Suspense skeleton), empty, error (`error.tsx` or inline with retry) and success.
- Real copy from microcopy-pro, never Lorem ipsum. Long-content test: Thai label 40% longer, 7-digit price, missing image.
- Semantic HTML first: `<button>` for actions, `<a>` for navigation, `<dialog>` for modals, `<label>` tied to every input. ARIA only where HTML has no equivalent.
- Focus: never `outline-none` without a `focus-visible:ring-2 ring-focus ring-offset-2` replacement.
- Images: `next/image` with `width`/`height` or `fill` + `sizes`, meaningful `alt` or `alt=""` when decorative.
- Fix shadcn's destructive variant: replace `text-white` with `text-on-fill` so Dark mode keeps 4.5:1 (the default token set uses a light red fill with dark text in Dark).

## Workflow

1. **Read the design.** With Figma MCP or Dev Mode available, pull the frame's variables, components and layout instead of guessing from pixels. From a screenshot, state measured assumptions ("Card padding read as 20px").
2. **Component plan.** Before code, document Component / File / Props / States / Source. For page work, use the web design decisions guide in layout-pro to explain the hierarchy, radius, scroll, media and action choices that affect implementation.
3. **Setup.** Only what is missing: install commands, `globals.css` with tokens, font setup. Full snippets: `references/setup.md`.
4. **Build smallest first.** Primitives (Button variants, Badge) -> composites (PricingCard) -> page. Full files, not fragments, unless the user asked for a diff.
5. **States.** Skeleton, empty and error code for the main data component.
6. **Responsive.** Mobile-first, check 360, 768, 1280 widths; container queries for components that live in different-width slots (see layout-pro).
7. **Accessibility and visual QA.** Open the rendered page and follow the Visual QA workflow in ux-teardown-pro before handoff. Check keyboard paths, focus, labels and rendered contrast. Verify that the primary CTA reaches its promised destination and that approved business facts and demo boundaries appear in the rendered page. Use available project checks and report their coverage.
8. **Run.** Exact commands, expected URL, and the two most likely errors with fixes.

## Output Format

1. **Assumptions** - stack, design source, measured values
2. **Component plan** - table
3. **Setup** - only missing pieces
4. **Code** - one block per file with its path
5. **States** - loading / empty / error
6. **Responsive + accessibility** - widths, keyboard, ARIA, and Visual QA evidence or limitations
7. **Run** - commands + common fixes
8. **Next step**

## Checklist

- [ ] Component plan came before code
- [ ] No hex or arbitrary colors; tokens and 4px scale only
- [ ] Server Component by default; `"use client"` justified
- [ ] Loading, empty and error implemented for data views
- [ ] Semantic HTML, labels, focus-visible ring, alt text
- [ ] Thai font loaded with `thai` subset; Thai line height from tokens
- [ ] Works at 360 / 768 / 1280 and with 200% zoom
- [ ] Run commands given and tested in order

## Example

Input (Thai): "สร้างการ์ดแพ็กเกจราคาจาก Figma นี้ มี 3 แพ็กเกจ อันกลางเป็น Popular"

Output (Thai, abridged):

**Component plan**

| Component | File | Props | States | Source |
| --- | --- | --- | --- | --- |
| PricingCard | `components/pricing-card.tsx` | `plan: Plan`, `highlighted?: boolean` | default, highlighted, loading | custom + shadcn `Card`, `Button` |
| PricingGrid | `components/pricing-grid.tsx` | `plans: Plan[]` | loading, empty, error | custom |

**Code** (บางส่วน)

```tsx
// components/pricing-card.tsx
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface Plan { id: string; name: string; priceTHB: number; features: string[]; cta: string }

export function PricingCard({ plan, highlighted = false }: { plan: Plan; highlighted?: boolean }) {
  return (
    <article className={cn("flex flex-col gap-6 rounded-xl border bg-surface p-6", highlighted ? "border-fill ring-1 ring-fill" : "border-line")}>
      <header className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-fg">{plan.name}</h3>
        <p className="text-3xl font-semibold tabular-nums text-fg">
          {new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(plan.priceTHB)}
          <span className="text-sm font-normal text-fg-muted"> / เดือน</span>
        </p>
      </header>
      <ul className="flex flex-col gap-3">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2 text-sm text-fg">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={2} />
            {f}
          </li>
        ))}
      </ul>
      <Button size="lg" variant={highlighted ? "default" : "secondary"} className="mt-auto">{plan.cta}</Button>
    </article>
  );
}
```

**Responsive** - 360px เรียงเป็นแถวเดียว, 768px ขึ้นไปเป็น 3 คอลัมน์ ส่วนการ์ด Popular ใช้กรอบ `ring-fill` ไม่ใช้การขยายขนาด เพื่อไม่ให้ layout ขยับ

**Run** - `npm run dev` แล้วเปิด `http://localhost:3000/pricing`

## Handoff

- Missing tokens or new brand -> design-system-pro
- Component spec unclear -> ui-component-pro
- Grid, breakpoints, container queries -> layout-pro
- Animations -> motion-ux-pro
- Charts -> dataviz-pro
- AI features (streaming, chat) -> ai-ux-pro
- Accessibility audit of the built page -> accessibility-pro
- Language switcher or dark mode on an existing site -> i18n-theme-pro
