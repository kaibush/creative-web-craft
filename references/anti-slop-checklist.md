# Anti-Slop Checklist & Reference Distillation

Use this checklist to catch generic, forgettable, or over-animated patterns before shipping.

## Common Template Smells to Eliminate
- [ ] **Skill-example anchoring ("new house template")**: Literal hex codes, font trios, easing curves, section sequences (`Hero → Stage → Bento → Table → CTA`), `left-text / right-card` hero clones, two-line poetic comma+period slogans, texture classes, or canned steering chips lifted instead of derived from the subject.
- [ ] **No-beige-editorial default**: Non-print, non-archival subjects automatically collapsing onto a warm cream/beige ground + dark serif + `1px` ruled sections (the default AI editorial look) instead of pure white, cool mist, dark tonal, or flat color-blocking.
- [ ] **Default hue clichés**: Unmotivated multi-hue purple/cyan glows, acid-neon-on-black, or unrequested warm rust/vermilion/orange accents.
- [ ] **Over-corrected narrow cage**: Forcing every unrelated site into the exact same restrained neutral formula when the direction calls for flat color-blocking, alternating polarity chapters, or cool/chromatic pigments.
- [ ] **Muddy layering**: Competing saturated gradients or blur blobs behind copy instead of clean solid planes (neutral *or* flat chromatic), crisp typography, and clear contrast.
- [ ] **Copy-paste marketing grid**: Endless identical centered 3-column cards with generic icon + title + 2-line marketing blurb (note: a breathable 3-column *media-first* catalog or marketplace grid with real visual previews, generous padding, and clear focal anchor is valid high craft—only empty marketing card clones are slop).
- [ ] **Fake or mismatched media**: Crude hand-drawn SVG scenes standing in for photography, interiors, ceramics, food, or physical products—or static gray boxes / unverified broken image URLs.
- [ ] **Generic copy**: Buzzword headlines ("Next-gen", "Revolutionize", "Seamless experience", "Unleash your potential") instead of concrete, specific, rhythmic claims.
- [ ] **Heavy shadows & blurry glass**: Oversized muddy gray drop shadows or milky `backdrop-filter` stacked on every card instead of crisp light hairlines, surface tone stepping, or restrained two-layer ambient elevation (`1px` contact + soft diffused shadow). Equally, avoid forcing harsh `1px solid #0a0a0a` sharp boxes when the user or subject asks for soft, rounded SaaS/marketplace craft.
- [ ] **Animation soup**: Every element bouncing, fading, rotating, and parallaxing with mismatched easing curves.
- [ ] **Font laziness**: Default unstyled system sans with no scale tension, no CJK pairing thought, or misaligned numbers.
- [ ] **Accessibility blind spots**: Faint low-contrast muted text, invisible focus rings, broken keyboard nav, or content hidden when `prefers-reduced-motion` is on.

---

## Pre-Ship Craft Audit (Balanced 40 / 30 / 20 / 10 Mindset)
Evaluate the finished page like an experienced design & engineering jury: **Visual Craft (~40%) · Usability & Performance (~30%) · Concept Originality (~20%) · Content & Copy (~10%)**.

### Visual & Typographic (~40%)
- [ ] **Frozen-Frame Test**: Does the page look striking and intentional even with all animations paused?
- [ ] **Color Strategy & Temperature Fit**: Does the palette match the rolled `colorMode` and `palette` temperature (pure white, cool mist, neutral, dark, chromatic color-block, or explicit warm stock)—with zero unrequested glows or beige drift?
- [ ] **Deliberate Polarity**: Does the light-vs-dark choice match the subject's native lighting (light neutral default—pure white, cool grey, or mineral tint—for portfolios, photography, architecture, editorial, consumer sites; dark only with a clear nocturnal/instrument reason)?
- [ ] Can you describe the page's aesthetic personality in 3 words without using "modern" or "clean"?
- [ ] Is there unmistakable scale contrast between hero display, section headers, body text, and technical labels?
- [ ] Do light and dark surfaces (if both exist) avoid raw flash on load (`theme-color` and `data-theme` set pre-paint)?
- [ ] Are numbers tabular (`tabular-nums`) and CJK line heights comfortable (`1.65–1.85`)?

### Composition & Concept Originality (~20%)
- [ ] **Industry-Swap Test**: If you swapped only the logo and copy for a completely unrelated domain, would this layout, palette, font pairing, and motion still fit unchanged? If yes, anchor deeper in the actual subject.
- [ ] **Anti-Anchoring Check**: Were colors, fonts, easing physics, full-page skeleton, and follow-up steering chips derived fresh for *this* subject rather than copied from `references/`?
- [ ] Does each section have a distinct visual rhythm and clear focal point (not identical stacked templates)?
- [ ] **Aesthetic × Creativity balance**: Does the page combine genuine visual taste (typography, spacing, color discipline, crisp frozen frame) with a real subject-native creative surprise—neither a dry vertical PDF brochure nor a noisy gimmick?
- [ ] **Concept coherence**: Do menu, intro, transitions, cursor, and footer share one metaphor (see [signature-catalog.md](./signature-catalog.md)), and is the page limited to ONE signature effect plus quiet micro-interactions (no effect-library stacking)?
- [ ] Is there one memorable signature moment (and optionally a persistent motif or conceptual duality) rather than unfocused spectacle?
- [ ] Is there generous negative space giving the signature centerpiece room to breathe?

### Usability, Motion & Performance (~30%)
- [ ] Is navigation immediately clear and effortless on both desktop and mobile (`375px–430px`, zero horizontal overflow)?
- [ ] Do all transitions share one cohesive easing family while secondary controls stay snappy (`140–220ms`)?
- [ ] Do animated elements rely on `transform`, `opacity`, or `clip-path` and stay smooth at 60fps?
- [ ] Are heavy assets (3D models, videos, large textures) compressed, lazy-loaded, and paused when off-screen?
- [ ] Does `prefers-reduced-motion: reduce` render every section immediately legible?

### Content, Media & Copy (~10%)
- [ ] Are headlines written in a voice native to *this* subject (avoiding recycled two-line poetic slogans or buzzword filler)?
- [ ] Are photography/physical subjects represented by real or generated cohesive imagery (with `aspect-ratio`, `alt`, and clean crops) rather than fake SVG stand-ins?
- [ ] Does every interactive widget, chart, or visual asset serve the story with real client-side behavior where feasible (and labeled axes/units on data charts)?

### Verification
- [ ] Run `scripts/verify-page.mjs` (when Node 22+ & Chrome/Chromium are available) and resolve all hard errors (`pageErrors`, `consoleErrors`, broken `<img>`, overflow, `prefers-reduced-motion` hidden traps).
- [ ] Visually inspect `desktop.png`, `full.png`, and `mobile.png` for dead zones, cramped micro-cards, orphan headline wraps, contrast, and clipped overlays—refine at least once.
- [ ] Complete document metadata (`lang`, `<title>`, viewport, description, favicon, `theme-color`, `og:*`) and accessible controls (`:focus-visible`, `aria-label`, touch targets).

---

## Template: Distilling a New Reference Site Into This Skill
When you spot an inspiring site, gallery entry, or interaction demo, fill out this brand-free card and merge the reusable insights into `aesthetic-directions.md`, `motion-vocabulary.md`, or `effect-patterns.md`:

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
