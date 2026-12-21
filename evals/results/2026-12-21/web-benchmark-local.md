# Local paired website benchmark

## Method

One fresh, single-response Ollama chat request per condition for each of the four cases. Both conditions used the same case brief, an empty starter, system fonts, no supplied assets, no external resources or tools, and a single offline HTML deliverable. The skill condition received the current shared rules and the layout web design decisions reference in the prompt. This tests guidance injection into a local model. Skill discovery and installation behavior are outside this run.

- Model: qwen2.5-coder:3b via 127.0.0.1, model digest `f72c60cabf6237b07f6e632b2c48d533cef25eda2efbd34bed21c5e9c01e6225`.
- Generation settings: temperature 0, seed 28, 8192-token context, 3000-token output limit, and no retries.
- Repository base: `85883ff` plus the working tree guidance. The exact guidance hashes and label assignments are in each `mapping.json`.
- Renderer: Playwright with Chromium 161.0.8219.4, captured at 360 x 800 and 1440 x 900 CSS px. The renderer fulfilled the test origin in memory and blocked asset requests. Eight outputs produced 16 full-page captures.
- Raw responses were saved. For seven outputs the reviewer extracted the unique complete HTML document verbatim for rendering. One response was truncated and was rendered only as partial diagnostic evidence. Labels were assigned randomly and the screenshots were inspected before checking the assignments.

## Automated browser observations

| Case | Baseline | With guidance |
| --- | --- | --- |
| Coffee | Prices appeared. Activating the CTA with Enter or touch changed the fragment to `#menu`, with no matching element. | Same missing target. The CTA followed the menu and the tab path also included five placeholder menu links. |
| Homestay | The CTA took focus, but opening it exposed no inquiry form. | The CTA took focus, but opening it exposed no inquiry form. Placeholder image requests were blocked and the images failed to render. |
| SME | Both services appeared. Opening the CTA exposed no quote form. | The response reached 3000 tokens while repeating one paragraph. The partial document contained no quote CTA or form. |
| Older adults | Both activities appeared. The CTA did not scroll or navigate to a schedule. At 320 CSS px the full HTML had no horizontal document overflow. CSS zoom at 2x produced overflow. The main heading measured 12.63:1. | Both activities appeared, with the same CTA outcome. There was no horizontal document overflow at 320 CSS px or in the 2x CSS zoom check. The main heading measured 3.98:1. |

No page-level JavaScript errors were reported. No response completed the case-specific primary CTA path. Missing forms prevented end-to-end form validation, recovery and demo-confirmation checks. The zoom evidence is CSS zoom, not a browser zoom test. The contrast results cover only the sampled heading pairs.

## Assistant visual review

These provisional rubric observations came from inspecting the screenshots and comparing visible facts to the brief. A human reviewer has not signed off. Accessibility is unscored because keyboard and sampled contrast evidence do not cover the full rubric row. Blocked actions are reflected in CTA scores.

| Case | Brand baseline / skill | Hierarchy baseline / skill | Mobile baseline / skill | CTA baseline / skill | Accuracy and handoff baseline / skill |
| --- | --- | --- | --- | --- | --- |
| Coffee | 0 / 0 | 1 / 1 | 1 / 1 | 0 / 0 | 0 / 0 |
| Homestay | 0 / 0 | 1 / 1 | 0 / 0 | 0 / 0 | 0 / 0 |
| SME | 1 / 0 | 1 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Older adults | 1 / 1 | 1 / 2 | 1 / 1 | 0 / 0 | 0 / 0 |

- Coffee: Both used a cool gray and white palette. The baseline omitted hours. The guidance sample supplied the approved hours and also added three unapproved coffee prices.
- Homestay: Both used bright blue in place of muted green. The baseline clearly showed capacity and check-in. The guidance sample repeated similar cards with broken images. Neither provided the required inquiry demo.
- SME: The baseline put both services in a compact two-column layout with tight wrapping on mobile. The incomplete guidance sample repeated copy, omitted the second service section and had no handoff-ready HTML.
- Older adults: The guidance sample used a clearly labeled schedule in a single column. The baseline placed the activities in narrow two-column cards and printed an unsupported contrast result with a broken screenshot placeholder. Both returned wrapping text outside the HTML and left the CTA nonfunctional.

The guidance helped schedule organization in one output and also coincided with added claims or incomplete delivery in other cases. Four pairs from one local model are insufficient for a general quality conclusion. No totals were calculated.

## Evidence locations

The local temporary folder `samurai-coffee-pilot-e9wl0ymc` contains the coffee pair at its root and the other pairs in `homestay`, `sme` and `older-adults`. Each location contains the raw responses, renderable HTML or partial diagnostic document, screenshots, keyboard and touch traces in `browser-evidence.json`, and the condition key in `mapping.json`. Retain the temporary evidence through human review.

The external Codex run was rejected by the approval review before execution. No source material was sent to that service. All eight completed generation requests in this pilot used the local Ollama endpoint.
