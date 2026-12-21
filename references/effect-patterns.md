# Interactive Component & Rendering Pattern Catalog

A brand-free reference of distinctive visual effects and component mechanics. Pick **one focal effect** per page (plus quiet supporting micro-interactions) so the experience feels intentional rather than noisy.

---

## 1. Dither, Halftone, ASCII & Stipple Rendering
Turns imagery, video, gradients, or 3D geometry into crisp retro-technical graphic textures.
- **Ordered Bayer Dithering**: Map pixel luminance against a `4×4` or `8×8` threshold matrix in Canvas/GLSL to quantize tone into 2–4 sharp ink colors (eliminates gradient banding and feels printed).
- **ASCII / Glyph Luminance Fields**: Sample a canvas or video frame onto a coarse grid (`8–14px` cells) and replace brightness with an ordered character ramp (e.g., ` .:-=+*#%@`), animating flames, spheres, waves, or image reveals.
- **Halftone & Stipple Dot Grids**: Size or space circles proportionally to brightness or cursor distance (`r = maxR * (1 - lum)`). Great for editorial covers and product reveals.
- **Performance rule**: Lower the sampling resolution (e.g., `60–120` columns) and throttle updates; provide a clean static fallback frame under `prefers-reduced-motion`.

---

## 2. Tactile Materiality & Optical Treatments
Gives flat screens physical weight and analog tension.
- **Paper, Curl & Peel**: Layer fine noise grain, subtle edge highlights, soft contact shadows, and `skew`/`rotateX`/`clip-path` lifts for stickers, envelopes, posters, or tear-away cards.
- **Refraction & Lens**: Localized distortion lenses (`backdrop-filter` + SVG `<feDisplacementMap>` or GLSL UV offset) tracking cursor or scroll over imagery/type.
- **Caustics & Tonal Silk Flows**: Layered animated radial/domain-warped fields or subtle specular light shifts—keep them **monochromatic or narrow-hue tonal** (e.g., obsidian-to-silver or deep navy light play) rather than saturated purple/pink/cyan rainbow washes. Reserve chromatic RGB edge splits strictly for brief motion bursts.
- **Contrast Pairing**: Combine a tactile matte texture (grain, hatch, cloth/paper) with one glossy/metallic focal object to maximize depth.

---

## 3. Expressive Buttons, Borders & Loaders
Small signature controls immediately raise perceived craft:
- **Buttons** (choose *one* style across the site):
  - *Cursor-origin radial fill*: Update `--x`/`--y` on pointer enter; expand a circular fill pseudo-element from the entry point.
  - *Directional slide / split-label roll*: Duplicate label in `overflow: clip` and slide primary up while secondary glides in (`180–260ms`).
  - *Scramble / encrypt hover*: Cycle glyphs briefly on short CTA labels (`< 20` chars), settling cleanly back to `aria-label` text within `350ms`.
  - *Tactile offset / press*: Crisp `1px–2px` hard border offset that collapses on `:active` (`translate(2px, 2px)`).
  - *Arrow reveal*: Expand icon slot smoothly while nudging label horizontally.
- **Borders**:
  - *Rotating conic aura*: Mask a `@property --angle` spinning `conic-gradient` onto a `1px` border ring (`padding: 1px` mask composite) for subtle living focus—keep the highlight metallic/tonal (silver, soft white, or muted `--ink`), never neon rainbow or glowing purple, and apply to at most one focal element.
  - *Pointer spotlight hairline*: Reveal a radial gradient strictly along card borders using shared container pointer coordinates.
- **Loaders**:
  - Keep them *brief and purposeful*: hairline top/edge progress rule, crisp mechanical flap/counter readout, or minimal tile/gyro geometry. Never stall above-the-fold text behind decorative fake loaders.

---

## 4. Spatial Galleries, Carousels & Direct Manipulation
Upgrade plain horizontal strips when showcasing visual work:
- **Swipe / Deck Stack**: Stacked cards offset in `translateZ`, `rotate`, and `scale`; drag past threshold to flick top card to the back with damped spring return.
- **3D Ring / Cylinder / Coverflow**: Arrange slides along trigonometric positions (`rotateY(i * step) translateZ(radius)`) driven by drag/wheel inertia.
- **Cursor-Tracked Image Preview / Trail**: On list rows, smoothly float a single preview thumbnail following pointer with velocity tilt; or spawn short-lived fading image frames along cursor travel in a dedicated showcase box.
- **Before / After Compare Slider**: Clip top layer via `inset(0 calc(100% - var(--pos)) 0 0)` with a draggable keyboard-accessible divider.
- **Infinite Draggable Canvas / Grid**: Translate a large tiled plane freely with damped momentum and pointer capture; zoom into detail on click.
- **Playful Utility Easter Eggs**: Lightweight interactive mini-scenes (physics stickers, simple canvas toys) work brilliantly on 404 pages, footers, or brand playgrounds.

---

## 5. Expanded Kinetic Typography
- **Proximity Weight Wave**: On variable fonts, compute pointer distance to each character span and smoothly map it to `font-variation-settings: "wght" ...` (and optional `wdth`).
- **Scroll Word Highlight**: Pin a manifesto paragraph and progressively transition word opacity/color from muted (`0.22`) to crisp ink (`1.0`) as scroll progresses.
- **Mechanical Flip / Rolling Counters**: Vertical digit strips (`0–9`) translated via `translateY(-n * 1em)` with staggered `tabular-nums` stops for stats/timers.
- **3D Unfold / Perspective Roll**: Rotate lines around `rotateX` with `transform-origin: center top` + `perspective` inside clipped masks.
- **Curved Marquee & Text-on-Path**: SVG `<textPath>` animating `startOffset` slowly for rhythmic editorial bands.
- **Dissolve / Pixel / Block Wipe**: Reveal headings behind sweeping solid blocks, pixel squares, or horizontal scanlines rather than plain opacity fades.

---

## 6. Reactive Fields & Cursor Context
- **Directional Dot/Dash/Crosshair Grids**: Place subtle grid glyphs whose rotation (`atan2(dy, dx)`), length, or opacity responds softly to pointer proximity inside a bounded radius.
- **Displacement / Ripple Mesh**: Spring-damped vertices or dots that push away from pointer velocity and settle smoothly back to rest.
- **Ambient Cursor Modes**: Trailing dot/ring, axis crosshair coordinates, or localized spotlight reveal (`mask-image: radial-gradient(...)`). Keep strictly scoped to `@media (hover: hover) and (pointer: fine)` and avoid hiding native text-selection/form cursors.

---

## 7. Procedural & Mathematical Backgrounds
Cleaner, infinitely sharper, and lighter than bloated background videos:
- **Topographic Contour Lines**: Layered iso-lines generated from 2D Simplex/Perlin noise (subtle drifting elevation map).
- **Flow Fields & Silk Ribbons**: Particles or strokes tracing smooth vector angles derived from noise + time.
- **Constellation / Plexus Graphs**: Sparse drifting nodes connected by faint hairlines fading inversely with distance.
- **Acoustic / Harmonic Geometry**: Lissajous curves, phyllotaxis golden-angle spirals (`θ = i * 137.508°`), or wave-interference grids.
- **Noise-Displaced Wireframe Terrain**: Low-poly/line grid scrolling slowly with distance fog—pairs tightly with technical dark themes.

---

## 8. Quick Implementation Sketch: Rotating `1px` Conic Hairline Border
```css
@property --border-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}
.aura-border {
  position: relative;
  border-radius: 12px;
  padding: 1px;
  background: conic-gradient(
    from var(--border-angle),
    transparent 0deg 260deg,
    color-mix(in srgb, var(--ink) 55%, transparent) 320deg,
    transparent 360deg
  );
  animation: spin-border 5s linear infinite;
}
.aura-border > .inner {
  border-radius: 11px;
  background: var(--surface);
}
@keyframes spin-border { to { --border-angle: 360deg; } }
@media (prefers-reduced-motion: reduce) {
  .aura-border { animation: none; background: var(--hairline); }
}
```

## Quick Implementation Sketch: Cursor-Origin Button Fill
```css
.btn-radial {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.btn-radial::before {
  content: "";
  position: absolute;
  left: var(--x, 50%);
  top: var(--y, 50%);
  width: 240%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--ink);
  transform: translate(-50%, -50%) scale(0);
  transition: transform 420ms var(--ease-out);
  z-index: -1;
}
.btn-radial:hover::before { transform: translate(-50%, -50%) scale(1); }
```
*(Set `--x` / `--y` on `pointerenter` using `e.clientX - rect.left` and `e.clientY - rect.top`.)*
