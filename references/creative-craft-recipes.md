# Creative Craft & Rendering Recipes (Style-Agnostic Mechanisms)

Pure technical mechanisms for raising visual and interactive ceiling—zero preset colors, fonts, or radii. Always adapt geometry, palette, and motion feel to your project's Design Thesis, and include `prefers-reduced-motion` fallbacks.

## 1. Zero-WebGL Optical & Print Craft (CSS + SVG Filters)
- **Liquid / Heat / Organic Displacement**: Inline `<svg>` filter using `<feTurbulence type="fractalNoise">` + `<feDisplacementMap scale="...">` applied sparingly to one hero plate, headline hover, or image transition; animate `baseFrequency` or `scale` on pointer/hover, then settle cleanly back to `0` at rest so text stays razor-sharp.
- **Gooey / Liquid Cohesion**: Wrap merging badges, cursor blobs, or floating pills in a container with `feGaussianBlur` + `feColorMatrix` alpha threshold (`0 0 0 18 -7`) so shapes pull together organically on proximity.
- **True Overprint / Risograph Layering**: Stack two flat ink layers (using `mix-blend-mode: multiply` on light ground or `screen` on dark ground) with a tiny `1–3px` offset that shifts subtly on hover or scroll.
- **CSS 3D Fold & Book Depth**: Combine `perspective`, `transform-style: preserve-3d`, `backface-visibility: hidden`, and `rotateX`/`rotateY` for realistic hinged tickets, specimen cards, or unfolding mastheads.

## 2. Lightweight WebGL / Canvas / 3D Showcase
- **When to reach for it**: Physical objects (3D turntable `.glb` via Three.js/OGL), real-time image warp/refraction/dispersion, or procedural generative art (dither, halftone, fluid, topographic contours).
- **Execution guardrails**:
  - Cap `devicePixelRatio` at `Math.min(window.devicePixelRatio, 2)`.
  - Pause the render loop (`cancelAnimationFrame`) whenever `document.hidden` is true or `IntersectionObserver` marks the canvas off-screen.
  - Keep shader lighting monochromatic or narrow-hue tonal aligned with `--bg` / `--accent`—never default neon rainbows.
  - Render a clean static first frame (or high-craft poster image) immediately so there is zero blank box while WebGL initializes or under `prefers-reduced-motion`.

## 3. Framerate-Independent 2D Physics & Tactile Drag
- **Semi-implicit integration**: Compute clamped `dt = Math.min((now - prev) / 1000, 0.05)` each frame; apply exponential damping `v *= Math.exp(-friction * dt)` so throw distance and spring settle feel identical on `60Hz`, `120Hz`, and `144Hz` screens.
- **Pointer throw & tilt**: Track smoothed pointer velocity (`vx`, `vy`) during `pointermove` (with `setPointerCapture`), release with momentum, map horizontal velocity to subtle rotation (`clamp(vx * k, -maxDeg, maxDeg)`), and stop or softly bounce at container bounds.
- **Magnetic / Repulsion Fields**: For interactive dot/symbol/card grids, compute pointer distance inside a bounded radius and apply smooth inverse-falloff offset or rotation (`atan2(dy, dx)`), relaxing back via spring lerp.

## 4. Subtle Sound Micro-Feedback (Web Audio API)
- **Default-muted rule**: Audio must be **off by default** with an explicit, tasteful toggle (`Sound: Off / On`), and `AudioContext` created/resumed strictly inside a user gesture handler.
- **Synthesized tactile cues (zero audio file bloat)**:
  - *Mechanical click / detent*: `8–18ms` band-passed noise burst or tiny pitch-dropping sine blip (`900Hz → 220Hz`, gain `≤ 0.06`).
  - *Soft hover / page tick*: ultra-brief filtered impulse (`< 12ms`, very low gain) debounced so rapid pointer sweeps never buzz.
  - *Audio-tool demos*: Build genuine Web Audio graph switching (e.g., synthesized voice/tone + toggleable filtered noise floor + real `AnalyserNode` spectrum) rather than fake CSS bars.

## 5. Playable Micro-Toy Patterns
- **Scratch / Wipe Reveal**: Offscreen or overlay `<canvas>` using `globalCompositeOperation = 'destination-out'` along pointer strokes, exposing the clean media or message underneath (with an accessible "Reveal all" button).
- **Darkroom / Polaroid Develop**: Start an image over- or under-exposed (`filter: brightness(...) contrast(...) saturate(...) blur(...)`) and smoothly develop it on click/hover/scroll-entry.
- **Perforated Tear-Off / Stamp**: Click or drag past a threshold to detach a stub with physics drop and trigger a subtle confirmation state.
- **Rotary Dial / Calibrated Slider**: Pointer-angle or vertical-drag knob with tick marks, `role="slider"` + `aria-valuenow` + arrow-key support, driving a real visual or typographic parameter live on the page.

## 6. Curated Mechanism & Asset Sources (Inspiration Only — Never Clone)
- **Breaking vertical-brochure habits**: Hoverstat.es (experimental non-template web), FWA (interactive/WebGL/sound craft), Godly / Recent (bold modern motion), Minimal Gallery & Dead Simple Sites (high-restraint minimalism).
- **East-Asian & CJK craft**: S5-Style, I/O 3000, Muuuuu.org (asymmetric layout, vertical type, craft/brand storytelling, restrained micro-motion).
- **Interaction & shader mechanisms**: Codrops (WebGL transitions, CSS/SVG experiments), Effect Atlas & OriginKit (single-effect feel contracts & motion modules), React Bits & Motion Primitives (composable React/CSS motion primitives), Shadertoy (minimal procedural shaders), UIverse (pure CSS tactile controls).
- **Authentic 3D, vector & visual assets**: Rive Community (interactive state-machine vectors), Spline Community & Poly Pizza (CC0 `.glb` 3D models), Cosmos & Are.na (editorial/art-direction moodboards), Phosphor / Lucide / Remix Icons (consistent icon sets).
