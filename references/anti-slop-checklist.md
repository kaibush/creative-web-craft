# Anti-Slop Checklist & Reference Distillation

Use this checklist to catch generic, forgettable, or over-animated patterns before shipping.

## Common Template Smells to Eliminate
- [ ] **Default AI hue traps**: Unmotivated purple/indigo/violet glow gradients, matrix/neon/acid greens on dark canvases, or recycled orange/amber/terracotta accents unrelated to the subject.
- [ ] **Weak neutral backbone**: Competing saturated fills or multi-hue mesh blurs instead of letting neutral surfaces, crisp typography, and `1px` hairlines carry 85–95% of the visual weight.
- [ ] **Copy-paste grid**: Endless identical centered 3-column rounded cards with identical icon + title + 2-line caption.
- [ ] **Flat fake visuals**: Static gray placeholder rectangles or stretched stock screenshots where a live interactive DOM/SVG mockup could sit.
- [ ] **Generic copy**: Buzzword headlines ("Next-gen", "Revolutionize", "Seamless experience", "Unleash your potential") instead of concrete, specific, rhythmic claims.
- [ ] **Heavy shadows & blurry glass**: Oversized blurred shadows or milky `backdrop-filter` stacked on every element instead of crisp `1px` hairlines and surface stepping.
- [ ] **Animation soup**: Every element bouncing, fading, rotating, and parallaxing with mismatched easing curves.
- [ ] **Font laziness**: Default unstyled system sans with no scale tension, no CJK pairing thought, or misaligned numbers.
- [ ] **Accessibility blind spots**: Faint low-contrast muted text, invisible focus rings, broken keyboard nav, or content hidden when `prefers-reduced-motion` is on.

---

## Pre-Ship Craft Audit (Balanced 40 / 30 / 20 / 10 Mindset)
Evaluate the finished page like an experienced design & engineering jury: **Visual Craft (~40%) · Usability & Performance (~30%) · Concept Originality (~20%) · Content & Copy (~10%)**.

### Visual & Typographic (~40%)
- [ ] **Frozen-Frame Test**: Does the page look striking and intentional even with all animations paused?
- [ ] **Color Restraint & Subject Fit**: Is 85–95% of the page neutral/monochrome with at most 1 subject-derived accent—and zero unrequested purple gradients, neon/acid greens, or generic orange/amber fills?
- [ ] **Deliberate Polarity**: Does the light-vs-dark choice match the subject's native lighting (light/paper default for portfolios, photography, architecture, editorial, consumer sites; dark only with a clear nocturnal/instrument reason)—rather than defaulting to a dark canvas because it feels "cooler"?
- [ ] Can you describe the page's aesthetic personality in 3 words without using "modern" or "clean"?
- [ ] Is there unmistakable scale contrast between hero display, section headers, body text, and technical labels?
- [ ] Do light and dark surfaces (if both exist) avoid raw flash on load (`theme-color` and `data-theme` set pre-paint)?
- [ ] Are numbers tabular (`tabular-nums`) and CJK line heights comfortable (`1.65–1.85`)?

### Composition & Concept Originality (~20%)
- [ ] Does each section have a distinct visual rhythm and clear focal point (not identical stacked templates)?
- [ ] Is there one memorable signature moment (and optionally a persistent motif or conceptual duality) rather than unfocused spectacle?
- [ ] Is there generous negative space giving the signature centerpiece room to breathe?

### Usability, Motion & Performance (~30%)
- [ ] Is navigation immediately clear and effortless on both desktop and mobile (`375px–430px`, zero horizontal overflow)?
- [ ] Do all transitions share one cohesive easing family while secondary controls stay snappy (`140–220ms`)?
- [ ] Do animated elements rely on `transform`, `opacity`, or `clip-path` and stay smooth at 60fps?
- [ ] Are heavy assets (3D models, videos, large textures) compressed, lazy-loaded, and paused when off-screen?
- [ ] Does `prefers-reduced-motion: reduce` render every section immediately legible?

### Content & Copy (~10%)
- [ ] Are headlines specific, concrete, and rhythmic (zero vague filler buzzwords)?
- [ ] Does every interactive widget or visual asset serve the story rather than acting as decoration?

### Verification
- [ ] Zero console errors or broken asset links.
- [ ] All interactive toggles, tabs, menus, and hover states work cleanly.
- [ ] If visually previewed (browser/screenshot), spacing, clipping, and contrast passed a real visual inspection.

---

## Template: Distilling a New Reference Site Into This Skill
When you spot an inspiring site, gallery entry, or interaction demo, fill out this brand-free card and merge the reusable insights into `aesthetic-directions.md` or `motion-vocabulary.md`:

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
