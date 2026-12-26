# Visual review

Review only what applies to the task. A requested feature can resemble a familiar pattern; judge its implementation against the brief. Do not score originality at the expense of fidelity.

## Compare the target and result

- Read the request again beside the rendered page. Which visible details demonstrate each requirement? Is anything explicitly excluded still present, including on mobile or after interaction?
- For a close match, compare at the same viewport, scroll position, and UI state. Check the silhouette first: major boundaries, proportions, margins, and the first visible content below the fold. Then compare text widths and baselines, image focal points, color, borders, and effects. Distinguish requested deviations from errors.
- For edits, compare before and after. Did the change solve the stated problem? Check surrounding components and shared styles for unintended changes. For an open brief, can a visitor identify the subject and use the page as intended?

## Diagnose visible problems

- **Color drift:** compare the intended palette to the screenshot, separating media from navigation, actions, selected controls, and surfaces. If the intended color appears only on hover, in assets, or in unused variables, inspect the final computed styles and correct the mismatch. Preserve intentional monochrome.
- **Competing emphasis:** glance at the whole view. If an incidental element attracts attention before the intended subject, adjust its scale, placement, contrast, or motion.
- **Unclear grouping:** follow the reading order. Check whether gaps, alignment, and repeated treatments imply the right relationships. Remove containers or labels that misrepresent them.
- **Awkward typography:** inspect actual loaded fonts, mixed scripts, line endings, long values, and narrow widths. Check whether a desktop line break damages the mobile title.
- **Unconvincing content:** check the source of claims and images, legibility of screenshots, crops, missing assets, and any apparent controls that do nothing.
- **Responsive regressions:** inspect desktop and mobile, including the transition between layouts. Check unintended overflow, obscured actions, clipping, and layout shifts as fonts and media load.
- **Interaction failures:** try the main path, relevant empty/error states, keyboard focus, touch alternatives, and reduced motion. Check contrast in context, including text over imagery. Investigate console errors and verify fixes in the affected state.

## Reference template

Only when asked to add a pattern to this skill, describe the mechanism and its limits. Include only applicable fields.

```markdown
### Pattern: <Short Descriptive Name>
- **Category**: (Direction | Layout Rhythm | Typography | Surface/Texture | Motion Primitive | Interactive Stage)
- **What makes it feel creative**: <1–2 sentences on the visual tension or craft trick>
- **Core Ingredients**:
  - Color / contrast logic: ...
  - Type pairing / scale: ...
  - Surface / border / texture: ...
  - Timing / easing / trigger: ...
- **Minimal Implementation Sketch**: <Short CSS/JS concept, no copied brand assets>
- **When NOT to use**: <Situations where this pattern would clash or hurt usability>
```

Keep entries **abstract and site-agnostic**: strip out logos, copy, brand names, and source URLs so the skill grows into a timeless creative toolbox rather than a clone library.
