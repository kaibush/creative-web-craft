# Media & Visual Asset Strategy

## 1. Match the intended medium

Follow the requested format, including text-only layouts, illustration, or photography. Inspect supplied assets before choosing new ones. Keep real products, people, and portfolio work identifiable; do not present generated substitutes as authentic evidence. If required media is unavailable, identify the gap and preserve its intended framing. Use representative sample assets only where appropriate to the brief.

## 2. Asset options
1. **Project-provided assets**: Inspect the workspace first (`public/`, `assets/`, `images/`) and reuse authentic brand/product media before inventing new visuals.
2. **Generated images**: When appropriate, plan a coherent set using lighting, framing, and texture that fit the requested medium.
   - *Brief checklist per image*: subject & material detail, camera framing (`wide 16:9`, `vertical 4:5`, `macro`), lighting mood (natural side daylight, overcast diffuse, studio raking light, tungsten night), palette temperature aligned with `--bg`, **explicit negative space** where text overlays sit, and **zero baked-in text/logos/watermarks**.
   - *Output discipline*: save locally inside the project asset folder, optimize dimensions (don't serve a 4000px PNG for a 400px card), and wire real relative paths.
3. **Procedural / real-time rendering** (Canvas 2D, SVG geometry, WebGL/GLSL): Best for waveforms, topographic fields, particle flows, harmonic curves, interactive lighting, optical lenses, and data-driven visuals.
4. **Licensed stock / verified URLs (only when permitted & reachable)**: Verify assets actually load (`naturalWidth > 0`) in headless review—never hardcode guessed or unverified hotlink URLs that fail silently or break offline.

## 3. Art Direction, Framing & Cohesive Grading
- **Color fidelity**: Preserve intentional variation and accurate product or artwork colors. If a consistent grade is requested, compare assets together before applying it.
- **Aspect ratios**: Reserve space using `aspect-ratio` or intrinsic dimensions. Match the intended framing and align comparable items.
- **Focal-point safety**: Use `contain` when the whole image matters. For filled crops, check `object-position` on desktop and mobile.
- **Text-over-media legibility**: When placing typography directly on imagery, position it inside calm negative space or use a localized soft directional scrim (`linear-gradient` fading from subtle dark/light neutral to transparent) — never slap heavy opaque boxes across the focal subject.
- **Loading hygiene**: Eagerly load the single hero LCP image (`fetchpriority="high"`), lazy-load below-the-fold media (`loading="lazy" decoding="async"`), and provide descriptive `alt` text (empty `alt=""` with `aria-hidden="true"` only for purely decorative textures).

## 4. Inline SVG Hygiene
- Inline SVG works for illustration, icons, logos, wordmarks, diagrams, and data visualizations.
- Always specify `viewBox`, clean geometric alignment, consistent stroke weights, and `currentColor` where polarity switching applies.
- Keep decorative SVGs marked `aria-hidden="true"`; label meaningful diagrams with `role="img"` and `<title>` / `aria-label`.
