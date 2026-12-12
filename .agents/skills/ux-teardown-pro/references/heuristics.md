# Teardown Reference

## Severity scale (Nielsen)

| Score | Meaning | Rule of thumb |
| --- | --- | --- |
| 0 | Not a usability problem | Remove from the list |
| 1 | Cosmetic | Fix if time allows |
| 2 | Minor | Slows users down; fix in the next cycle |
| 3 | Major | Users fail or make errors; fix before release |
| 4 | Catastrophe | Blocks the task, loses money or data, or excludes a group (accessibility, legal) |

Severity = frequency x impact x persistence. A rare problem that loses money is still a 4.

## Nielsen's 10 heuristics - what to look for

| Heuristic | Look for on screen |
| --- | --- |
| Visibility of system status | Loading, saved, sent, step 2 of 4, live price updates |
| Match with the real world | User words, not database words ("Booking", not "Order entity"); familiar date and currency formats |
| User control and freedom | Back, undo, cancel, edit after submit |
| Consistency and standards | Same action same label and place; platform conventions (iOS back, Android system back) |
| Error prevention | Constraints, defaults, confirmation for destructive actions, inline validation |
| Recognition over recall | Visible options, recent items, carried-over selections |
| Flexibility and efficiency | Shortcuts, saved details, bulk actions for experts |
| Aesthetic and minimalist design | Every element supports the current decision |
| Help users recover from errors | What happened, why, how to fix, input preserved |
| Help and documentation | Contextual help at the point of doubt, not a separate FAQ |

## Hierarchy diagnostics

- Squint test or 8px blur: the first blob you see should be the decision data or the primary action.
- Count top-level weights: more than 2 font weights and 3 sizes competing in one card = flat hierarchy.
- Grouping (Gestalt proximity): space between groups should be at least 2x space within a group.
- Alignment: one left edge per column; centered text only for short hero lines and empty states.

## Mobile ergonomics

- Primary action in the bottom third (thumb reach on phones held one-handed).
- Destructive actions out of the easy-reach zone and never adjacent to the primary action.
- Sticky bottom bar: max 2 actions, safe-area inset respected, does not cover the last content row.
- Inputs above the keyboard: the focused field and its error remain visible when the keyboard opens.

## Cognitive load signals

- More than 7 options without grouping or search.
- Comparison that requires memory (prices on separate screens).
- Mixed units or formats on one screen (บาท and ฿; พ.ศ. and ค.ศ.; 24h and 12h).
- Long Thai paragraphs at line height below 1.6 or measure above 65ch.

## Deceptive patterns (always severity 3-4)

| Pattern | Signal |
| --- | --- |
| Hidden costs | Fees appear only at the last step |
| Sneak into basket | Pre-checked insurance or add-ons |
| Confirmshaming | Decline option guilt-trips ("No, I don't want to save money") |
| Fake urgency or scarcity | Countdown resets, "3 people viewing" with no source |
| Roach motel | Sign-up in 1 step, cancel only by phone |
| Disguised ads | Ads styled as content or as the primary button |
| Nagging | Repeated prompts with no permanent dismiss |
| Forced continuity | Trial converts to paid without a reminder |

Several of these are regulated (EU Digital Services Act, consumer protection rules in many markets, Thailand PDPA for consent). Flag them as risk, not taste.

## Accessibility quick pass (5 minutes)

1. Key text and controls: measure contrast, do not eyeball.
2. Any meaning carried only by color (red price, green status)?
3. Targets under 24px or crowded together?
4. Text baked into images?
5. Focus indicator visible (if interactive prototype or live URL)?
6. Motion that cannot be paused or ignores reduced motion?

Anything beyond this goes to accessibility-pro.
