# Motion Patterns

Values use tokens from design-system-pro. "In" and "Out" are separate specs; never reuse the enter curve for exit.

## Feedback

| Pattern | Spec |
| --- | --- |
| Button press | scale 0.98, `duration-instant`, `easing-standard`; release returns in the same time |
| Toggle switch | thumb translateX 16px, track color, `duration-fast`, `easing-standard` |
| Checkbox | check path draws (stroke-dashoffset), `duration-fast`, `easing-enter` |
| Like / favorite | icon scale 1 -> 1.2 -> 1, spring bounce 0.15, about 250ms; haptic light impact on mobile |
| Copy to clipboard | icon `copy` -> `check` crossfade `duration-fast`, revert after 1.5s, `role="status"` "Copied" |
| Invalid submit | field border to `color-border-error` instantly + error text fades in `duration-fast`; horizontal shake (3 cycles, 4px, 300ms) only if no reduced motion, never as the only signal |

## Transition

| Pattern | In | Out |
| --- | --- | --- |
| Dropdown, popover | opacity 0 -> 1, translateY -4 -> 0, scale 0.98 -> 1, `duration-base`, `easing-enter`, origin at trigger | opacity, `duration-fast`, `easing-exit` |
| Dialog | opacity + scale 0.96 -> 1 + translateY 8 -> 0, `duration-moderate`, `easing-enter`; scrim opacity 0 -> 1 `duration-base` | `duration-base`, `easing-exit` |
| Bottom sheet | translateY 100% -> 0, `duration-moderate`, `easing-enter`; follows finger during drag, spring on release | `duration-base`, `easing-exit` |
| Side drawer | translateX 100% -> 0, `duration-moderate` | `duration-base` |
| Toast | translateY 16 -> 0 + opacity, `duration-base`, `easing-enter` | opacity, `duration-fast` |
| Accordion | grid-template-rows 0fr -> 1fr + content opacity, `duration-moderate`, `easing-standard`; chevron rotate 180deg | same duration, `easing-standard` |
| Tab content | crossfade `duration-fast`; indicator slides `duration-base`, `easing-standard` | - |
| Page (same document) | View Transition: old fades out `duration-fast`, new fades and slides 16px `duration-moderate` | Back navigation reverses direction |

## Loading

| Wait | Pattern |
| --- | --- |
| Under 300ms | Nothing; showing a spinner causes a flash |
| 300ms - 2s | Skeleton (content) or inline spinner 16px in the button (action) |
| 2s - 10s | Skeleton + progressive reveal as parts load |
| Over 10s | Determinate progress with text ("Uploading 3 of 12"), cancel button, allow leaving the page |

- Skeleton shapes match the final layout to avoid shift (CLS). Shimmer: gradient translateX, 1.5s, linear, infinite; under reduced motion use a static block with opacity 0.6.
- Spinner: rotate 360deg, 800ms, linear. Stops as soon as content arrives; minimum display 400ms once shown, to avoid a flicker.
- Optimistic UI: show the result immediately (liked, moved, renamed) and roll back with an inline error if the request fails.

## Guidance

- Coach mark: highlight ring pulse scale 1 -> 1.04, 2 cycles of 600ms, then static. Dismissable, never auto-repeats in the same session.
- New feature dot: static, no animation. Attention through position and color, not motion.
- Pull to refresh: indicator follows the finger (no easing), commits at threshold, then spinner.

## Shared element and spatial

- List to detail: the card image becomes the hero image (View Transition with matching `view-transition-name`), 300-400ms, `easing-standard`. Other content crossfades.
- Reorder (drag and drop): dragged item lifts (shadow-md, scale 1.02), others shift with `duration-base` `easing-standard`; keyboard alternative with Move up / Move down buttons (WCAG 2.5.7).
- Stagger lists: 30-50ms between items, maximum 6 items staggered, the rest appear together. Never stagger on every scroll.

## Scroll-linked

- Reading progress bar: `animation-timeline: scroll()`, scaleX 0 -> 1, linear.
- Reveal on scroll: opacity + translateY 16 -> 0 with `animation-timeline: view()` and `animation-range: entry 0% entry 40%`. Content must be visible without the animation (no opacity 0 if unsupported).
- Sticky header shrink: height change via transform scale on an inner element, not height.

## Platform conventions

- iOS: system sheets and navigation pushes use springs; match them in native apps instead of custom curves. Respect Reduce Motion and Reduce Transparency settings.
- Android: Material motion tokens (emphasized easing) and predictive back gesture preview on Android 14+; do not block the back gesture with custom animations.
- Web: follow tokens above; honor `prefers-reduced-motion` and `prefers-reduced-transparency` where supported.
