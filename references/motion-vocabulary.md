# Motion Vocabulary & Interaction Recipes

Great motion feels **inevitable and physical**, never noisy. Choose one easing family and at most **1–2 signature mechanics** per page; keep every other transition fast and quiet.

## Golden Rules
1. **GPU-first**: Animate `transform`, `opacity`, `clip-path`, and sparing `filter`. Avoid animating `top`, `left`, `width`, `height`, or heavy `box-shadow` continuously on scroll.
2. **Respect preferences**: Always include a `@media (prefers-reduced-motion: reduce)` path that disables parallax/scroll-scrub/stagger delays and displays content immediately.
3. **Never trap content**: Staged reveals must include a safe fallback (e.g., CSS-only baseline visibility if JS fails, or a short timeout release).
4. **Pointer scoping**: Wrap hover and custom cursor behavior in `@media (hover: hover) and (pointer: fine)` so touch devices stay crisp.

## Easing Family Reference (Vary by Archetype — Do Not Reuse One House Curve)
Pick **one** physical character suited to the subject and derive custom control points inside its range:

| Feel | Curve Character / Control Range | Typical Duration | Best For |
| :--- | :--- | :--- | :--- |
| **Taut Mechanical** | Crisp decel, zero overshoot (`x1 ∈ [0.25, 0.4]`, `y2 ∈ [0.95, 1.0]`) | `120–240ms` | Instrument UIs, toggles, tabs, technical readouts |
| **Weighted Editorial** | Smooth long settle (`x1 ∈ [0.18, 0.28]`, `x2 ∈ [0.28, 0.42]`, `y2 = 1`) | `420–780ms` | Print-inspired reveals, drawers, manifesto bands |
| **Expressive Shutter** | Strong initial pull, poised brake (`x1 ∈ [0.12, 0.2]`, `x2 ∈ [0.2, 0.35]`, `y2 = 1`) | `500–880ms` | Gallery entrances, image curtains, view morphs |
| **Damped Spring** | Gentle overshoot (`y2 ∈ [1.15, 1.45]`) or physics spring | `260–460ms` | Tactile buttons, magnetic detents, playful toys |
| **Stepped / Hard Cut** | `steps(n)` or instant swap (`0–80ms`) | `0–220ms` | Neo-brutalist posters, brutalist hover inversions |

---

## Modular Motion Families

### 1. Entrance Idioms (Rotate — Don't Default to Fade-Up Every Time)
Choose an entrance mechanic that matches the archetype, and gate staged reveals safely (brief font-ready wait with timeout fallback + CSS baseline visibility so content never traps invisible):
- **Stillness / Instant Presence**: Let strong typography and imagery appear immediately with zero entrance delay; reserve motion strictly for interaction.
- **Clip-path Shutter Wipe**: Reveal plates or headings vertically/horizontally from a hard rule (`inset(...)`).
- **Baseline Line Mask**: Slide text inside a clipped line container so type emerges cleanly from a baseline.
- **Subtle Offset / Scale Settle**: Gentle vertical/horizontal translation or micro-scale settle paired with opacity, staggered `40–80ms` (total stagger capped `~500ms`).
- **Continuous Scroll Arrival**: Progressive native CSS `animation-timeline: view()` shift or opacity reveal for non-critical below-the-fold frames.

Always include a reduced-motion escape hatch (`@media (prefers-reduced-motion: reduce)`) that immediately resolves opacity, transform, clip-path, and stagger delays to their resting state.

### 2. Scroll-Linked Choreography
Choose at most one focal scroll mechanic:
- **Sticky narrative stage**: Keep a visual frame `position: sticky` in one column while explanatory steps scroll past in the other, smoothly cross-fading or scrubbing state.
- **Progressive edge/axis indicator**: Drive a hairline rule, section counter, or subtle frame scale via `animation-timeline: scroll()` (progressive enhancement) so progress feels physical without hijacking scroll.
- **Threshold reveal**: Trigger one-shot section transitions via `IntersectionObserver` and unobserve immediately after entering view.

### 3. Hover & Micro-Interactions
Choose one signature link/button language and reuse it consistently:
- **Directional underline sweep**: `background-size: 0% 1px → 100% 1px` or `scaleX` pseudo-element reversing `transform-origin` on exit.
- **Magnetic pull (sparingly on 1–2 primary CTAs)**: Track offset inside pointer bounds and smoothly lerp `translate3d(dx * 0.2, dy * 0.2, 0)`; reset on `pointerleave`.
- **Spotlight hairline border**: Update `--mx` / `--my` CSS vars on pointer move to softly illuminate a card's `1px` border mask.
- **State morph / icon rotate**: Smooth `rotate` + subtle `translate` on arrows and disclosures (`120–220ms`).

### 4. Kinetic Typography
- **Masked line reveal**: Wrap each line in `overflow: clip` and slide the inner span from `translateY(105%)` to `0`.
- **Variable weight breathe**: Animate `font-variation-settings: "wght" ...` subtly on hover for variable fonts.
- **Character decode / scramble**: Effective for technical/terminal accents on short labels (`< 24` chars); settle cleanly within `400ms` and keep final text in `aria-label`.

### 5. Context Cursor (Optional, Fine Pointer Only)
Never break native usability or hide the cursor on dense text/forms. Use a lightweight trailing dot/ring with damped `requestAnimationFrame` lerp that morphs label/scale only over marked focal zones (`data-cursor="preview"`). Automatically hide when `pointer: coarse` or `prefers-reduced-motion: reduce`.

### 6. View & Section Transitions
- Use `clip-path: inset(...)` curtains for full-screen navigation menus and image galleries.
- Leverage the View Transitions API (`document.startViewTransition`) where appropriate for seamless tab/theme/route morphs with a clean instant fallback.

### 7. Live Interactive Stage / Product Mockup
Instead of embedding a static screenshot card, build a scaled real-DOM stage:
- Define a logical canvas size (e.g., `1200×760`) scaled responsively via a single `--k` ratio custom property.
- Wire 2–3 genuinely interactive states (tabs, theme switcher, sticky list rows, live diff/toggle) so visitors feel the craft firsthand.
- Frame it with a crisp `1px` outer ring plus layered soft depth shadows scaled by `--k`.

### 8. Velocity-Coupled Scroll & Organic Masking
- **Weighted inertia scrolling**: Optional smooth scroll wrapper with gentle damping so heavy media chapters feel fluid rather than abrupt—never hijack native scrolling on dense docs or forms.
- **Velocity feedback**: Feed scroll velocity (clamped to tiny safe bounds, e.g., `±3°` skew or subtle `scaleY`/shader ripple) into focal typography or media so motion responds physically to how fast the user moves.
- **Organic / blob & shutter masking**: Frame imagery with animated `clip-path` shapes, SVG paths, or expanding rounded containers instead of rigid identical rectangles.

### 9. Interactive Explanation & State-Machine Playgrounds
- Turn documentation, specs, or brand principles into **playable micro-tools** (interactive bezier easing visualizers, live timeline scrubbers, toggleable grid overlays, keyboard-triggered easter eggs).
- Prefer lightweight state-machine vector graphics or clean SVG/Canvas widgets over heavy looping GIFs/videos when demonstrating system rules.

---

## Stack Selection & Performance Budget
Pick the lightest tool that delivers the concept at a locked **60fps**:
| Goal | Preferred Layer | Performance Guardrail |
| :--- | :--- | :--- |
| Micro-states, hovers, reveals, simple scroll progress | Pure CSS + `IntersectionObserver` / native scroll timelines | Zero JS bundle overhead; GPU properties only |
| Multi-step choreographed timelines, text splits, FLIP layout | Lightweight JS timeline engine (e.g., GSAP / Anime.js) | Single master ticker; unobserve/clean up on unmount |
| Fluid scroll momentum & velocity coupling | Smooth-scroll utility (e.g., Lenis) | Disable or tune softly on touch; respect reduced motion |
| Interactive vector icons / reactive mascots | State-machine vector runtime (e.g., Rive) | Keep canvas sizes tight; pause off-screen instances |
| Spatial 3D product views / liquid shaders / particles | Real-time WebGL / Three.js / shader canvas | Compress geometry (e.g., Draco) & textures (e.g., KTX2); lazy-load; cap draw calls (~20–30 typical target for mobile comfort); pause RAF when hidden |
