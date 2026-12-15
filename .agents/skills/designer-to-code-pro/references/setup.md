# Setup Reference - Next.js + Tailwind v4 + shadcn/ui + Samurai tokens

## New project

```bash
npx create-next-app@latest my-app --typescript --tailwind --eslint --app --src-dir=false --import-alias "@/*"
cd my-app
npx shadcn@latest init
npx shadcn@latest add button card input label dialog sonner skeleton
npm install lucide-react
```

Then replace the color variables block that `shadcn init` wrote into `app/globals.css` with this skill's `assets/tokens.css` (keep the `@import "tailwindcss";` line and any `tw-animate-css` import at the top). The tokens file already defines every shadcn variable (`--background`, `--primary`, `--ring` ...) through the Samurai tokens, plus the `dark` custom variant.

## app/globals.css (shape)

```css
@import "tailwindcss";
@import "tw-animate-css";      /* if shadcn added it */
/* contents of assets/tokens.css below, or: @import "./tokens.css"; */

@layer base {
  * { @apply border-line; }
  body { @apply bg-canvas text-fg font-sans antialiased; }
  :focus-visible { @apply outline-none ring-2 ring-focus ring-offset-2 ring-offset-canvas; }
}
```

## app/layout.tsx - Thai font and dark mode

```tsx
import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import "./globals.css";

const plexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-thai",
});

export const metadata: Metadata = { title: "My App" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={plexThai.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
```

Point the theme font at the loaded variable by adding inside `@theme inline`: `--font-sans: var(--font-plex-thai), system-ui, sans-serif;`. Dark mode toggling: add `next-themes` with `attribute="class"`; the tokens switch on `.dark`.

## components/ui/button.tsx - variants mapped to tokens

Edit the generated shadcn button so every variant uses Samurai utilities and sizes match ui-component-pro.

```tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold leading-[1.45] transition-colors duration-150 ease-standard disabled:pointer-events-none aria-disabled:pointer-events-none [&_svg]:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas active:scale-[0.98] motion-reduce:active:scale-100",
  {
    variants: {
      variant: {
        default: "bg-fill text-on-fill hover:bg-fill-hover active:bg-fill-active",
        secondary: "bg-fill-secondary text-fg hover:bg-fill-secondary-hover",
        outline: "border border-line-input bg-transparent text-fg hover:bg-surface-hover",
        ghost: "bg-transparent text-fg hover:bg-surface-hover",
        destructive: "bg-fill-danger text-on-fill hover:bg-fill-danger-hover",
        link: "text-link underline underline-offset-4 hover:no-underline",
      },
      size: {
        sm: "h-8 px-3 text-sm font-medium rounded-sm gap-1.5 [&_svg]:size-4",
        default: "h-10 px-4 text-sm rounded-md [&_svg]:size-4",
        lg: "h-12 px-5 text-base rounded-md [&_svg]:size-[18px]",
        xl: "h-14 px-6 text-lg rounded-lg [&_svg]:size-5",
        icon: "size-10 rounded-md [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);
```

Disabled style: `disabled:bg-disabled disabled:text-fg-disabled` (and the same with `aria-disabled:`). `whitespace-nowrap` is right for Latin buttons; for long Thai labels prefer `text-balance` and allow two lines rather than truncating.

## Loading, empty, error (App Router)

- `app/(route)/loading.tsx` renders a skeleton that matches the final layout (`<Skeleton className="h-40 rounded-xl" />`).
- `app/(route)/error.tsx` is a Client Component with `reset()`; copy follows microcopy-pro (what happened + next action) and a `Button` "ลองอีกครั้ง".
- Empty is part of the component, not a route: `if (items.length === 0) return <EmptyState ... />`.
- Toasts: shadcn `sonner` (`<Toaster />` in layout). Toasts confirm success only; errors stay inline.

## Forms

- Server Actions or route handlers for submit; `useActionState` for pending and error state; button shows Loading with `aria-busy`.
- Validation with a schema (`zod`) shared between client and server; errors rendered under fields with `aria-describedby` and `aria-invalid`.
- Inputs at 16px on mobile (`text-base md:text-sm`) to stop iOS zoom.

## Testing gate

```bash
npm install -D @playwright/test @axe-core/playwright
```

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("pricing page has no detectable a11y violations", async ({ page }) => {
  await page.goto("/pricing");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations).toEqual([]);
});
```

Automated checks cover only part of WCAG (they cannot judge alt text quality, focus order or meaningful labels); keyboard and screen reader passes are still required (accessibility-pro).

## Figma to code with AI tools

Figma MCP server (Dev Mode): exposes the selected frame's code-ready context - variables, component names, layout - to AI coding tools that support MCP (Claude Code, Cursor, VS Code, Codex). Make it work well:
- Bind every fill, stroke, gap, padding and radius in Figma to variables; the MCP output then names tokens instead of raw values.
- Set each variable's Code syntax to `var(--ds-color-...)` so generated code uses the same names.
- Use Code Connect to map Figma components to your real components (`Button` -> `@/components/ui/button`), so the tool reuses them instead of generating new markup.
- Select one frame at a time; large selections produce generic code.

## Project rules file for AI tools

Put this in `AGENTS.md` (Codex, Cursor, many tools) and reference it from `CLAUDE.md` with `@AGENTS.md`:

```markdown
# Frontend rules
- Stack: Next.js App Router, TypeScript strict, Tailwind v4, shadcn/ui, lucide-react.
- Colors only through token utilities (bg-fill, text-fg-muted, border-line-input) or var(--ds-*). No hex, no arbitrary color values.
- Spacing on the Tailwind 4px scale. No arbitrary spacing without a comment.
- Server Components by default. "use client" only for state, effects, events.
- Every data view implements loading, empty and error states.
- Semantic HTML first; every input has a label; never remove focus-visible styles.
- Icons from lucide-react only, aria-hidden when decorative. No emoji.
- UI copy in Thai, natural register, verb + object on buttons.
```

## Prompt template (one task per prompt)

```text
Build <component/page> in this repo.
Design: <Figma frame via MCP | attached screenshot | description>.
Use existing: <components/ui/button, card, ...>. Do not create new primitives.
Props: <name: type, ...>. Data: <mock JSON | API route>.
States: loading skeleton, empty (<copy>), error (<copy> + retry).
Responsive: single column under 768px, <n> columns from 768px.
Done when: renders at /<route>, no TypeScript errors, axe test passes, no hex values in the diff.
```

## Common errors

| Symptom | Cause | Fix |
| --- | --- | --- |
| `useState` only works in Client Components | Hook in a Server Component | Move interactive part to a child file with `"use client"` |
| Utility like `bg-fill` does nothing | Token CSS not loaded or placed before `@import "tailwindcss"` | Import tokens after Tailwind in `globals.css` |
| Dark mode never switches | `dark` variant not matching | Ensure `.dark` on `<html>` and the `@custom-variant dark` line exists once |
| Thai text clipped in buttons | `leading-none` or fixed height with overflow hidden | Use `leading-[1.45]`, set height via padding or `h-*` without overflow hidden |
| Hydration mismatch with dates | Server and client format time differently | Format on the server with a fixed time zone (`Asia/Bangkok`) or render on the client only |
| Layout shift on image load | Missing dimensions | `next/image` with `width`/`height` or `fill` + parent `aspect-ratio` |
