# Motion Code Reference

Order of preference: CSS transition -> CSS animation / @starting-style -> View Transitions API -> Motion (React) for gestures, springs, layout and exit animations. Feature-detect anything newer than Baseline Widely Available and ship a non-animated fallback.

## Tokens in CSS

`tokens.css` from design-system-pro defines `--ds-duration-*`, `--ds-easing-*` and Tailwind `ease-enter`, `ease-exit`, `ease-standard` utilities, plus a global reduced-motion guard.

```css
.btn {
  transition:
    background-color var(--ds-duration-fast) var(--ds-easing-standard),
    transform var(--ds-duration-instant) var(--ds-easing-standard);
}
.btn:active { transform: scale(0.98); }
```

Tailwind v4: `transition duration-150 ease-standard active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100`

## Entry animation without JavaScript (@starting-style)

```css
.popover {
  transition:
    opacity var(--ds-duration-base) var(--ds-easing-enter),
    transform var(--ds-duration-base) var(--ds-easing-enter),
    display var(--ds-duration-base) allow-discrete,
    overlay var(--ds-duration-base) allow-discrete;
}
.popover:popover-open { opacity: 1; transform: none; }
@starting-style {
  .popover:popover-open { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.popover:not(:popover-open) { opacity: 0; transition-timing-function: var(--ds-easing-exit); }
```

Works for `<dialog>`, `[popover]` and elements switching from `display: none`. Unsupported browsers show the element without animation, which is the correct fallback.

## Accordion height without measuring

```css
.panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--ds-duration-moderate) var(--ds-easing-standard); }
.panel[data-open="true"] { grid-template-rows: 1fr; }
.panel > .inner { overflow: hidden; }
```

## View Transitions (same-document)

```ts
function navigate(update: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }
  document.startViewTransition(update);
}
```

```css
.card-image { view-transition-name: var(--vt-name); } /* unique per item, e.g. style="--vt-name: cabin-42" */
::view-transition-old(root) { animation: fade-out var(--ds-duration-fast) var(--ds-easing-exit); }
::view-transition-new(root) { animation: fade-in var(--ds-duration-moderate) var(--ds-easing-enter); }
```

Cross-document (multi-page) transitions: `@view-transition { navigation: auto; }` in both pages' CSS, where supported. Next.js App Router: wrap route changes with the framework's view transition support if enabled in your version, otherwise use the helper above on client navigations.

## Scroll-driven

```css
@supports (animation-timeline: view()) {
  .reveal {
    animation: reveal linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 40%;
  }
}
@keyframes reveal { from { opacity: 0; transform: translateY(16px); } }
```

Content is fully visible when unsupported because the animation never applies.

## Springs in CSS

`linear()` approximates a spring for CSS-only motion:

```css
--ease-spring-soft: linear(0, 0.5 15%, 0.86 30%, 1.02 45%, 1.01 60%, 1);
```

Generate exact curves with a spring-to-linear() tool and keep them as tokens. Use only for feedback, not for dialogs or pages.

## Motion for React

Package `motion`, import from `motion/react` (the library formerly published as framer-motion).

```tsx
"use client";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

export function Toast({ open, children }: { open: boolean; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: [0, 0, 0.2, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.15, ease: [0.4, 0, 1, 1] } }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- `MotionConfig reducedMotion="user"` at the app root makes all transform animations respect the OS setting.
- `layout` and `layoutId` handle reorder and shared elements; keep them off long lists for performance.
- Spring for drag release: `transition={{ type: "spring", bounce: 0.1, visualDuration: 0.3 }}`.

## Native

- SwiftUI: `.animation(.snappy, value:)` or `.spring(duration: 0.3, bounce: 0.1)`; check `@Environment(\.accessibilityReduceMotion)`.
- Jetpack Compose: `animateFloatAsState` with `spring(dampingRatio = Spring.DampingRatioNoBouncy)`; respect the system animator duration scale (0 means animations off).

## Performance check

1. Chrome DevTools Performance panel, CPU 4x slowdown: no long tasks during the animation, frames at 60fps.
2. Rendering tab, Paint flashing: only the animated element repaints.
3. `will-change: transform` only during the animation, removed after; never on many elements at once.
