# Testing and the report

## Automated

| Layer | Command | Fails on |
| --- | --- | --- |
| Dictionaries | `node check-i18n.mjs --dict src/i18n --default th --src src` | Missing or extra keys, empty values, placeholder mismatch, Thai letters in English, keys used but undefined, `data-i18n` on an element with children |
| Build | the project's build (`npm run build`) | Astro `t()` throws on a missing key at build |
| Browser | `PREFS_URL=<url> npx playwright test prefs.spec.ts --trace off` | Everything below |
| Export | same suite with `PREFS_URL=file:///.../export.html` | Anything that needs a server or network |
| Existing suite | the project's tests | Regressions. Update selectors and text to the new structure; never delete a test to pass |

`prefs.spec.ts` (in `assets/kit/`) runs:

- The matrix: TH and EN x Light and Dark x 320, 375, 390, 768, 1024, 1440 px = 24 cases. Each asserts `lang`, `data-theme`, `aria-pressed` on both controls, no key-like text or empty translated attribute, `SitePrefs.missing` empty, no Thai letters on the English page (the baht sign is allowed), no horizontal overflow, 44 x 44 px controls, no console errors. `PREFS_SCREENSHOTS=1` saves a full-page screenshot per case.
- First visit: Thai, theme from `prefers-color-scheme` light and dark.
- A chosen theme beats the OS setting after reload.
- Language switch without reload; title, meta description and aria labels change; choice survives reload.
- Language and theme independent; typed form values kept across both switches.
- JavaScript-generated messages re-translate on switch.
- Storage blocked (`localStorage` throws): no errors, switching still works.
- JavaScript off: Thai content readable, switchers hidden.
- Keyboard: Enter and Space operate the controls; focus ring visible.
- Saved language shows its final state on load without animating from the build-time state.
- No `filter: invert()` anywhere in Dark.

Adapt `FORM_FIELD`, the submit selector and the error element id to the project. Keep every assertion. When a project has no forms, delete those two tests and say so in the report.

Setup when the project has no Playwright: `npm i -D @playwright/test` and `npx playwright install chromium` (skip the install where a browser is already provided). Contrast: run axe (`@axe-core/playwright`) on the four states if the project accepts the dev dependency; otherwise check token pairs with `skills/design-system-pro/scripts/contrast.py`.

## Manual, once

- Throttle CPU 4x, Dark saved, reload: the first frame is dark.
- Real phone (iOS Safari and Android Chrome): tap targets, header at the narrowest width, copy-to-LINE in the LINE in-app browser (clipboard can be blocked there; the fallback message must show).
- Screen reader (VoiceOver or NVDA): the group is announced as "Language" in the current language, each option in its own language, the theme toggle as a pressed or not pressed toggle.
- English read by a fluent reviewer for tone.

## Mutation check

Prove the tests can fail: delete one English key, rebuild, and run the suite; the English matrix must go red. Restore the key. The kit was verified this way: deleting `hero.cta` turned 12 English cases red.

## Report format

```
Baseline: build pass, 14 existing tests pass (before changes)

Matrix (prefs.spec.ts, Chromium 1.63, preview server)
| Width | TH Light | TH Dark | EN Light | EN Dark |
| 320   | pass     | pass    | pass     | pass    |
| ...                                             |

Edge cases: first visit x2, theme beats OS, switch + persist, independence + form values,
JS messages, storage blocked, JS off, keyboard, load state, no invert: 10/10 pass
Export (file://): 34/34 pass
check-i18n: th, en | 118 keys | 0 errors, 0 warnings
Existing suite: 14/14 pass (3 updated for new header markup, 0 removed)
Build: pass, no console errors

Not tested: iOS Safari on a device, NVDA, English tone review
```

Report only what ran. A case not run is listed under "Not tested" with the reason, never as pass.
