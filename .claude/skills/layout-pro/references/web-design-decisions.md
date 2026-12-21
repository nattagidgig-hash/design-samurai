# Web design decisions

Start with the main user task, brand and existing design tokens. For each section, name what users should notice first, what supports the decision and what action comes next. Use the following choices as starting points and confirm them on the rendered page.

| Decision | How to choose | What to verify |
| --- | --- | --- |
| Corner radius | Reuse brand or project radius tokens. Use related radii for components in the same family. Reserve pill shapes for chips, status or a brand-defined button family. For concentric nested corners, account for the inset when picking the inner radius. | Cards, buttons and media read as related elements. Clipped media does not cut meaningful content or focus indicators. |
| Emphasis and size | Rank the page message, section headings, supporting copy and metadata. Use scale, weight, contrast and whitespace together. Give the main action a distinct treatment when actions compete and use quieter styles for secondary actions. Keep equally important options visually comparable. | A quick scan identifies the page purpose and main action on mobile and desktop. Subordinate text remains readable and the order survives wrapping. |
| Scroll direction | Use vertical document flow for page sections, required content and sequential tasks. Use horizontal scrolling for optional siblings such as a gallery when comparison and discovery still work. Make overflow discoverable with a partial item or explicit controls. Avoid intercepting vertical gestures or trapping scroll in nested regions. | Touch, trackpad and keyboard can reach every relevant item. Focused items come into view, edges and controls are clear, and horizontal scrolling does not leak to the page. |
| Video and motion | Use video for a demonstration, walkthrough or story that benefits from movement. Prefer a poster and an explicit play control for meaningful video. If a decorative loop serves the brand, keep it muted, provide pause where required, honor reduced motion and show a still fallback. Provide accessible controls, suitable captions and alternatives where applicable. | Verify poster, playback, pause, failure and reduced-motion states. Preserve the main CTA and page content when media is unavailable. Check the crop and controls at both sizes. |
| Buttons and links | Use buttons for actions and links for navigation. Pick a label that tells users what will happen. Give the main action priority within its section and use less prominent treatments for supporting actions. Reuse established size, shape and state tokens. | Review tap area, keyboard focus, contrast, disabled and pending states where relevant. Confirm that the control performs the outcome promised by its label. |

## Reference patterns

- [Apple Support](https://support.apple.com/) offers entry by product, direct links for common account tasks, and a support search. Apply that task-first organization when visitors arrive with a specific problem and differing levels of certainty.
- [Google Antigravity](https://antigravity.google/) presents product actions alongside an explicit intro video control, then offers more detail through product and use-case sections. Apply that sequence when the audience needs a short explanation and a clear way to start.
- Use these as references for information order and interaction choices. Choose original typography, visual assets and treatment that fit the user's brand.

In the design handoff, give a short reason for meaningful choices in hierarchy, shape, scrolling, media and actions. Include changes at mobile sizes and the states to check. Use ui-component-pro for component specs, motion-ux-pro for playback and motion, and ux-teardown-pro for rendered Visual QA.
