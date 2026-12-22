# Signature Pattern Catalog (Award-Tier Craft, Brand-Free)

Distilled from the *mechanisms* behind award-winning sites and curated motion libraries (menus, text, intros, scroll, transitions, galleries, cursors, backgrounds, physics toys). Nothing here is copied code or branded layout: treat it as a **menu to pick ONE or TWO items from**, never a checklist to stack. Re-derive timing, palette, and geometry from the subject.

## 1. What Award-Tier Pages Share (Traits, Not Looks)
1. **One idea, executed completely** — a single metaphor (a cut line, a torn sheet, a hold-to-charge gesture, a coordinate frame, a darkroom, a ledger) shapes the menu, intro, transitions, cursor, and footer so they feel like one object.
2. **Typography is the main image** — masthead-scale display type, masked/rolling word swaps, scroll-speed-reactive glyphs, reading-progress word highlight; imagery supports type instead of the reverse.
3. **Navigation is a designed moment** — the menu opens like a curtain, a corner fold, an annotated index, a dock, or a hairline icon morph—not a default drawer.
4. **State continuity between views** — list → detail uses a shared-element grow, a crop-line or torn-sheet wipe, or a pixel/noise dissolve so the visitor never feels a hard cut.
5. **Intro earns its seconds** — ≤ `2.5s`, skippable, never gating readable content; it should end *as* the brand mark/header (e.g., poster collapsing into the logo).
6. **Scroll tells a story** — pinned chapters, card stack/deal, minimap or index rail, zoom/warp from thumbnail to full frame, horizontal strips—with one clear focal change per scroll beat.
7. **Cursor and touch have character** — orbiting, ink-torn, magnetic, or crosshair cursors on fine pointers only; equivalent tap/keyboard behavior everywhere else.
8. **Delight at the edges** — footer, 404, empty states, local-time/coordinate chips, hold-to-burst or inertia-drag toys that reward curiosity without blocking tasks.
9. **Jury-balanced craft** — roughly Design 40 / Usability 30 / Creativity 20 / Content 10. Spectacle that harms legibility, load time, or navigation loses points; keep the checklist in [anti-slop-checklist.md](./anti-slop-checklist.md).
10. **Tech is invisible** — most winners lean on CSS + a timeline/scroll engine; WebGL/GLSL/3D appears only when the subject is spatial, product-like, or experiential.

## 2. Mechanism Menu (Pick by Category)

### Navigation & Menus
- **Curtain / clip reveal**: full-screen panel wipes via `clip-path: inset()`; links stagger up from masked lines.
- **Corner-expanding**: control grows from a viewport corner into a panel using one origin-anchored scale/clip.
- **Annotated index**: menu items carry numbers, marginal notes, or hover captions like a table of contents.
- **Dock / expanding dock**: items scale by pointer distance with a damped falloff (fine pointers only).
- **Hairline icon morph**: two `1px` lines rotate/translate into a close glyph; no filled icon.
- **Rotating tab accordion**: panels pivot open; one open at a time with keyboard arrows.

### Text
- **Masked word flip**: grid cell with `overflow: clip`; current word `0 → -100%`, next `100% → 0%`, shared decel curve; dots mark the active set.
- **Scramble / decode**: glyphs shuffle briefly then settle; can be driven by hover, mask reveal, or **scroll velocity**.
- **Reading word highlight**: pinned paragraph; words step from muted to full ink as scroll progresses.
- **Fractured / split-word hover**: word slices on a diagonal and the halves offset.
- **Prismatic / fluid headline**: narrow-hue shader or SVG-filter distortion on display type only (never body copy).
- **Line-by-line handoff**: successive lines slide out/in with a small phase delay.

### Hero & Intro
- **Poster-to-logo collapse**: hairline expands to a poster, rotates to a banner, shrinks into the header pill (real-time, reversible timeline).
- **Cut-line / crop-line open**: a drawn line splits the screen, halves slide away.
- **Smear / trail preloader**: shapes drag a short motion trail then resolve into layout.
- **Fan / card-deal intro**: cards fan from a pivot into the first composition.
- **Fluid mask hero**: pointer-driven mask reveals a second image/layer; keep one hue family.
- **Poster masthead**: giant title stays pinned while content slides under it.

### Scroll
- **Card stack / deal**: sticky cards scale back and dim as the next arrives.
- **Warp-zoom**: small framed thumbnail grows to full frame; center leads, corners lag, tone returns from monochrome.
- **Scroll minimap / rail**: tiny proportional index showing position and jump targets.
- **Chapter reveal**: full-screen chapters unmask in sequence.
- **Horizontal wheel strip**: vertical wheel maps to a horizontal track (with native vertical fallback on touch/narrow screens).

### Transitions
- **Shared-element grow**: animate one transform on the thumbnail container; counter-scale inner content; correct radius so corners stay round.
- **Torn-sheet / crop-line / pixel-wipe / noise-dissolve**: a mask shape sweeps between views; expose `data-state="list | transitioning | detail"` so content can follow.

### Galleries & Carousels
- **Curved / coverflow / disc / ring**: trigonometric placement with drag + inertia.
- **Hanging cards**: cards pendulum from a rail with damped sway.
- **Exploration canvas**: infinite draggable plane, pointer-captured, zoom into detail.
- **Stacked-frame index**: layered frames offset like a deck; index digits roll.
- **Crosshair image reveal**: axis lines follow cursor and unmask the image beneath.

### Cursor, Hover & Buttons
- **Orbit / ring / torn-ink / magnetic symbol field** cursors with damped lerp; hide on coarse pointers and never hide native text/form cursors.
- **Link hover sets**: one consistent language (underline sweep, arrow redraw, rotating arrow, split-label roll) reused site-wide.
- **Pixel-wipe / split-fill / film-jitter buttons**: fill or jitter from the entry edge; settle in `≤ 400ms`.
- **Hold-to-burst**: press-and-hold charges a ring; release triggers a burst; keyboard-hold equivalent required.
- **Local clock / status pill**: live local time, coordinates, or availability chip as quiet material detail.

### Backgrounds & Ambient Fields (Library-Style Extras)
- Kinetic grids, particle tunnels, star bursts, black-hole/gravity wells, fluid trails, character waves, blinking-square fields, pixel reveals, constellation graphs, snowfall—each should be **monochrome or narrow-hue**, low-contrast behind copy, paused off-screen, and replaced by a still frame under `prefers-reduced-motion`.

### Physics & Play
- **Inertia drag**: per-frame friction (not a fixed tween) so feel is framerate-independent; tilt from velocity; stop at bounds without bounce.
- **Emoji/shape bursts, scribble rings, click ripples**: micro-rewards tied to a real action, never constant background noise.

## 3. Matching Effects to Subject (Rotate — Do Not Always Default)
| Subject / Archetype | Strong Fits | Avoid |
| :--- | :--- | :--- |
| Photography / architecture / gallery | Crosshair reveal, shared-element grow, curved/exploration gallery, warp-zoom, annotated menu | Particle fields, scramble text |
| Dev / audio / instrument tools | Live stage, scroll minimap, local-clock/status pill, scramble-on-scroll-speed (short labels), keyboard-driven toys | Heavy WebGL hero, whimsical cursors |
| Editorial / publishing | Reading word highlight, masked word flip, poster masthead, torn-sheet transition | Neon backgrounds, 3D rings |
| Culture / poster / music | Poster collapse, pixel-wipe buttons, marquee/index, hard-cut menu, fractured-word hover | Soft glassy dock menus |
| Craft / consumer / playful | Inertia drag, hold-to-burst, scribble ring, card deal, tactile spring buttons | Cold terminal motifs |
| Spatial / flagship / game | Real-time WebGL stage, scroll-scrubbed camera, fluid mask hero, gravity/tunnel fields | Stacking more than one hero shader |

## 4. Implementation Contract (Quality Bar for Any Effect You Build)
1. **Document the feel like a spec**: write 3–5 lines in a code comment—*what moves, the single easing, and "do not change" invariants* (e.g., both words move together by exactly `100%`).
2. **Expose 2–4 dials** as CSS custom properties or a config object (duration, intensity, stagger, size) instead of magic numbers.
3. **Real-time, reversible timelines** for scroll/gesture-linked sequences (play forward/back, stop at any position, `Home/End` jump if applicable).
4. **Transform/opacity/clip-path first**; counter-scale inner content during grow transitions; correct radius when scaling.
5. **Expose state** on the container (`data-state="idle | active | settled"`) so surrounding UI can react.
6. **Input parity**: pointer, touch, and keyboard (`Enter`/`Space`/arrows/`Escape`) each trigger the same outcome; long-press needs a keyboard-hold alternative.
7. **Framerate-independent physics**: apply friction/damping per frame using delta time; no fixed-timeout fakes for drag/throw feel.
8. **Reduced motion**: resolve to a legible static end state; never leave content hidden.
9. **Lifecycle hygiene**: single rAF ticker, remove listeners on teardown, pause off-screen/hidden-tab work, `will-change` only while active.
10. **Content-agnostic**: word lists, thumbnails, and labels are data-driven; layout auto-fits container size (no hard-coded heights).

## 5. Provenance & Licensing
- Third-party effect libraries and award-site code are **inspiration for mechanisms only**. Do **not** paste their source, assets, copy, or brand layouts; re-implement from the mechanism descriptions above, in the project's own tokens.
- If an environment exposes a motion-library search tool (e.g., an MCP server for effect catalogs), you may query it to understand a mechanism, then adapt it to the project's palette/type/easing and respect that library's license terms before shipping any derived code.
- Never stack more than **one signature effect + quiet supporting micro-interactions** per page, even when the menu above is tempting.
