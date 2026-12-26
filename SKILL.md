---
name: creative-web-craft
description: >-
  Design, build, or refine web pages and frontend interfaces from a brief, visual
  reference, or existing product. Use for visual design, screenshot matching,
  responsive layout, and interaction design, or to distill a web design reference
  into this skill. Skip for purely functional changes without a visual design task.
---

# Creative Web Craft

Design for the user's page. The brief determines what to make; this skill helps make it work visually. No palette, layout, type style, effect, or level of novelty is required.

## Establish the target

Read the current request and corrections alongside the actual page, supplied images, copy, and assets. Identify what the visitor should see or do first, what must stay, what must change, and what is off limits. Keep these as internal acceptance criteria, including negative instructions and the requested output format.

- **Explicit instructions win** over conflicting details in examples, existing conventions, and this skill's suggestions. Apply later feedback to the relevant dimension; keep earlier constraints that still fit. A short prompt can be precise.
- **Reference fidelity:** inspect the actual reference before designing. For “照图还原”, match the visible hierarchy, region sizes and positions, line breaks, density, color, geometry, and media crops at the reference viewport. For “只参考配色”, borrow only that aspect. When references serve different roles, keep those roles separate. A name alone is not evidence of a particular layout. If a required reference is inaccessible, say so and request the missing material rather than claiming a match.
- **Existing project:** inspect the affected view and its neighbors, tokens, components, and behavior. For “美化” or “再高级点”, diagnose visible problems and fix them within the current design. For a requested redesign, rethink the parts in scope as far as needed. Preserve working routes, data, states, localization, and unrelated views. See [engineering notes](references/engineering-craft.md) for integration details.
- **Open brief:** use the audience, task, content, and available assets to make the remaining decisions. When the direction is open, consider different ways to organize the actual material and choose the clearest fit. If a key ambiguity would lead to different products, ask a focused question; otherwise proceed. Offer alternatives only when requested.

## Compose with the real content

- Lay out the information in the order visitors need it. Size the main subject or working area before decorating the surrounding space. Check how much useful content fits in the first viewport. A visitor comparing items needs stable alignment across entries; a visitor inspecting one item may need room to see its detail.
- Create hierarchy through relative scale, position, contrast, and grouping. Align related edges and baselines. Compare spacing within groups to spacing between groups. Let repeated elements share rules, and make meaningful differences visible. If the design feels generic, look for a specific piece of content, asset, or useful interaction that deserves more emphasis.
- Set type with the actual language and text lengths. Check wrapping, punctuation, mixed scripts, and numerals in the rendered font.
- **Give color a visible job.** Start with the requested palette, product identity and existing tokens. For an open palette, choose colors that help people recognize the product, find an action, distinguish selection, or feel the intended mood. “Clean”, “premium” and a white background do not imply grayscale. Check the UI apart from its images: if all the color disappears, decide whether that matches the brief. Keep deliberate monochrome when requested or supported by the design.
- Use supplied copy and [media](references/media-and-assets.md) in their intended roles. Keep factual claims grounded. Don't invent metrics, clients, sections, or controls to fill a template. When imagery is central, compose around its subject and aspect ratio early; check the crop again on narrow screens.
- Build the requested interactions and their relevant states. Motion can explain change, provide feedback, or be the experience itself. A static page is complete when it meets the brief. Keep essential content and actions available with keyboard, touch, and reduced motion.

## Review the rendered result

Compare against the acceptance criteria **before** judging polish. For existing pages capture the affected state before editing when practical. With a browser, inspect the rendered page at the target size and a contrasting width, using matching viewports for side-by-side comparisons. Correct major differences in structure and visual weight before tuning details. Test relevant flows, fix observed defects, and recheck affected views. Run applicable project checks.

Use the [review checklist](references/anti-slop-checklist.md) for a deeper pass. With Node 22+ and Chrome/Chromium, `node <skill-dir>/scripts/verify-page.mjs <file-or-url> --out <temporary-directory>` captures desktop, full-page, and mobile screenshots plus `report.json`. Inspect the images. Compare intended colors with visible controls at rest and in active states. A declared `--accent` or a colorful thumbnail alone says little about the interface. Be clear about any missing verification.

## Optional resources

Read only what helps with an unresolved design or implementation question. Examples are alternatives, not requirements. Skip style catalogs when matching a defined target.

- Exploring visual direction or spatial layouts: [aesthetic examples](references/aesthetic-directions.md), [spatial interactions](references/creative-paradigms.md).
- Implementing an intended effect: [motion](references/motion-vocabulary.md), [component effects](references/effect-patterns.md), [interaction patterns](references/signature-catalog.md), [rendering recipes](references/creative-craft-recipes.md).
- Only for **explicitly requested random exploration**, use [roll-direction.mjs](scripts/roll-direction.mjs) with `--subject`. Pass explicit constraints as flags (`--light` or `--dark`, `--radius`, `--pin axis=id` using [combo-axes.json](references/combo-axes.json)); keywords only suggest subject tags. It samples ideas, not requirements. Discard any or all suggestions that do not fit. Never use a roll to interpret missing requirements.
- Only when asked to extend this skill, distill a reusable mechanism using the [reference template](references/anti-slop-checklist.md#reference-template) and add it to the relevant catalog. Using a reference for a page does not imply updating this skill.
