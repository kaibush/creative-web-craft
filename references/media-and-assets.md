# Media & Visual Asset Strategy

Typography and layout alone cannot carry visual subjects. An empty wireframe or crude geometric SVG standing in for real photography, interiors, ceramics, food, fashion, or physical hardware immediately reads as placeholder work.

## 1. The Media Honesty Rule
Match the visual medium to what the subject actually *is*:
- **Physical & visual subjects** (photography, architecture, interiors, ceramics, tea/food, apparel, industrial design, travel, portraits): **require real or generated photographic imagery**. Never substitute crude hand-drawn SVG rectangles, fake window blinds, or flat clip-art scenes as hero or portfolio photographs.
- **Abstract, technical, or algorithmic subjects** (audio engines, profilers, compilers, math tools, protocols, observability): real interactive UI mockups, precision technical diagrams, live Canvas/WebGL visuals, or dither/shader renders are authentic primary media.
- **Honest fallback when no image tool or asset exists**: explicitly inform the user what photography slots need real files, provide crisp `aspect-ratio` framed slots with subtle neutral tonal placeholders and exact art-direction briefs (shot type, lighting, ratio, crop focus) — never fake them with naive cartoons or broken external URLs.

## 2. Asset Sourcing Priority
1. **Project-provided assets**: Inspect the workspace first (`public/`, `assets/`, `images/`) and reuse authentic brand/product media before inventing new visuals.
2. **Image-generation tools (when available in the environment)**: Generate a cohesive miniature shoot instead of disconnected one-off images. Keep lighting direction, lens distance, color temperature, surface texture, and negative space consistent across the set so every frame feels photographed on the same day.
   - *Brief checklist per image*: subject & material detail, camera framing (`wide 16:9`, `vertical 4:5`, `macro`), lighting mood (natural side daylight, overcast diffuse, studio raking light, tungsten night), palette temperature aligned with `--bg`, **explicit negative space** where text overlays sit, and **zero baked-in text/logos/watermarks**.
   - *Output discipline*: save locally inside the project asset folder, optimize dimensions (don't serve a 4000px PNG for a 400px card), and wire real relative paths.
3. **Procedural / real-time rendering** (Canvas 2D, SVG geometry, WebGL/GLSL): Best for waveforms, topographic fields, particle flows, harmonic curves, interactive lighting, optical lenses, and data-driven visuals.
4. **Licensed stock / verified URLs (only when permitted & reachable)**: Verify assets actually load (`naturalWidth > 0`) in headless review—never hardcode guessed or unverified hotlink URLs that fail silently or break offline.

## 3. Art Direction, Framing & Cohesive Grading
- **Unified visual tone**: Slightly harmonize mismatched assets using subtle CSS grading (e.g., light saturation/contrast alignment, matching neutral border frame, or consistent highlight tint) so photos feel curated together rather than pasted from five unrelated sources.
- **Intentional aspect ratios**: Set explicit `aspect-ratio` (or `width`/`height` attributes) on every media frame to eliminate cumulative layout shift (CLS). Vary ratios thoughtfully across a gallery (e.g., wide panoramic anchor paired with portrait plates) instead of cropping every photo into identical squares.
- **Focal-point safety**: Set `object-fit: cover` with deliberate `object-position` so heads, architectural horizons, and hero products are never sliced awkwardly across desktop and mobile crops.
- **Text-over-media legibility**: When placing typography directly on imagery, position it inside calm negative space or use a localized soft directional scrim (`linear-gradient` fading from subtle dark/light neutral to transparent) — never slap heavy opaque boxes across the focal subject.
- **Loading hygiene**: Eagerly load the single hero LCP image (`fetchpriority="high"`), lazy-load below-the-fold media (`loading="lazy" decoding="async"`), and provide descriptive `alt` text (empty `alt=""` with `aria-hidden="true"` only for purely decorative textures).

## 4. Inline SVG Hygiene
- Reserve inline SVG for icons, logos, wordmarks, crisp technical schematics, data visualizations, and purposeful decorative marks.
- Always specify `viewBox`, clean geometric alignment, consistent stroke weights, and `currentColor` where polarity switching applies.
- Keep decorative SVGs marked `aria-hidden="true"`; label meaningful diagrams with `role="img"` and `<title>` / `aria-label`.
