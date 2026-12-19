# Motion Vocabulary & Interaction Recipes

Great motion feels **inevitable and physical**, never noisy. Choose one easing family and at most **1–2 signature mechanics** per page; keep every other transition fast and quiet.

## Golden Rules
1. **GPU-first**: Animate `transform`, `opacity`, `clip-path`, and sparing `filter`. Avoid animating `top`, `left`, `width`, `height`, or heavy `box-shadow` continuously on scroll.
2. **Respect preferences**: Always include a `@media (prefers-reduced-motion: reduce)` path that disables parallax/scroll-scrub/stagger delays and displays content immediately.
3. **Never trap content**: Staged reveals must include a safe fallback (e.g., CSS-only baseline visibility if JS fails, or a short timeout release).
4. **Pointer scoping**: Wrap hover and custom cursor behavior in `@media (hover: hover) and (pointer: fine)` so touch devices stay crisp.

## Easing Family Reference
| Feel | Curve | Typical Duration | Best For |
| :--- | :--- | :--- | :--- |
| Crisp UI | `cubic-bezier(0.33, 1, 0.68, 1)` | `140–220ms` | Toggles, chevrons, tabs, pills, border glows |
| Editorial Decel | `cubic-bezier(0.22, 1, 0.36, 1)` | `420–750ms` | Section reveals, masked lines, drawer curtains |
| Expressive Snap | `cubic-bezier(0.16, 1, 0.3, 1)` | `500–850ms` | Hero entrances, image shutter wipes, view morphs |
| Micro Spring | `cubic-bezier(0.34, 1.4, 0.64, 1)` | `260–420ms` | Tactile buttons, magnetic detents, badge pops |

---

## Modular Motion Families

### 1. Entrance & Staggered Reveal (Font-Gated)
Wait briefly for key webfonts (with a timeout fallback) so headlines never jump mid-animation, then choreograph sections with a subtle vertical shift + opacity or `clip-path` wipe.

```css
[data-reveal] {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity var(--dur-slow) var(--ease-out),
              transform var(--dur-slow) var(--ease-out);
}
[data-reveal].is-in {
  opacity: 1;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  [data-reveal] { opacity: 1; transform: none; transition: none; }
}
```
Tip: Stagger siblings by `45–80ms` using `transition-delay: calc(var(--i) * 60ms)`. Cap total stagger so the user never waits more than `~500ms` to read a section.

### 2. Scroll-Linked Choreography
- **Low-cost reveals**: Use `IntersectionObserver` (`threshold: 0.12`, unobserve after reveal).
- **Sticky narrative stage**: Keep a visual frame `position: sticky` in one column while explanatory steps scroll past in the other, smoothly cross-fading or scrubbing state.
- **Native CSS scroll-driven progress** (progressive enhancement):
```css
@supports (animation-timeline: scroll()) {
  .scroll-progress {
    transform-origin: left center;
    animation: grow-x linear both;
    animation-timeline: scroll();
  }
  @keyframes grow-x { from { scale: 0 1; } to { scale: 1 1; } }
}
```

### 3. Hover & Micro-Interactions
Choose one signature link/button language and reuse it consistently:
- **Directional underline sweep**: `background-size: 0% 1px → 100% 1px` or `scaleX` pseudo-element reversing `transform-origin` on exit.
- **Magnetic pull (sparingly on 1–2 primary CTAs)**: Track offset inside pointer bounds and smoothly lerp `translate3d(dx * 0.2, dy * 0.2, 0)`; reset on `pointerleave`.
- **Spotlight hairline border**: Update `--mx` / `--my` CSS vars on pointer move to softly illuminate a card's `1px` border mask.
- **State morph / icon rotate**: Smooth `rotate` + subtle `translate` on arrows and disclosures (`160ms`).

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
