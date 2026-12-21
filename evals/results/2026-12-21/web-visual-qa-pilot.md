# Rendered demo Visual QA pilot

Tested the Baan Mai coffee demo exported by `node skills/i18n-theme-pro/assets/kit/demo/build.mjs` from repository base `85883ff`. This pre-existing demo is separate from the fictional coffee brief in the paired benchmark.

## Automated browser checks

Chromium 161.0.8219.4 with the existing Playwright installation, Thai light mode, reduced motion, and the single-file export. The tested viewport sizes were 320 x 800, 360 x 800 and 1440 x 900 CSS px.

| Check | Result |
| --- | --- |
| Document overflow | No horizontal document overflow at any tested width |
| Keyboard CTA | Tab reached the hero CTA with focus-visible. Enter navigated to the pricing section at all three widths. |
| FAQ | Enter expanded the first FAQ item at all three widths. |
| Form recovery | An empty submission marked name and phone invalid. Entering test values cleared both errors and generated order text locally at all three widths. |
| Hero CTA text contrast | 5.17:1 between the rendered label color and its solid background at all three widths. |

## Visual review

The Thai heading and primary CTA were visible in the first viewport at 360 and 1440 CSS px. The mobile view placed the image below the CTA, and the desktop view placed it alongside the copy. Full-page captures showed the visible text and controls without overlap in the initial state.

The section navigation is absent at 360 CSS px and present at 1440 CSS px. The main CTA remained available on mobile, and visitors could scroll to the other sections. Direct section links therefore differ between sizes.

Evidence was kept locally in the `samurai-demo-qa-da6ebad8-568d-43e8-9c38-519a62280b13` temporary folder. `full-360.png` and `full-1440.png` show the initial view. The `focus-*`, `error-*` and `complete-*` images show the tested states.

## Untested

Screen reader output, browser zoom at 200%, touch on physical devices, and a full WCAG audit. This pilot did not change the demo.
