# Aesthetic Directions & Token Systems

Pick **one primary direction** per project. Combining too many aesthetics flattens character into noise. **Important:** Treat every description below as a *structural principle*, not a copy-paste swatch or font kit—derive fresh colors, fonts, curves, and layouts from the project's actual subject.

## Core Archetypes

### 1. Editorial / Print-Inspired Precision
Best for developer tools, writing platforms, essays, documentation-first products, indie software, independent publishing.
- **Palette**: Light matte paper or quiet architectural off-white paired with deep ink (dark ink-ground only for explicit night reading modes). Pure monochrome or one restrained print-ink hue derived from the subject (e.g., iron-gall blue, pine green, plum, sepia-umber, deep burgundy—avoid unmotivated generic orange).
- **Typography**: Optical editorial serif display + readable grotesque or humanist body + optional monospace for metrics, shortcuts, and metadata.
- **Surface**: Uncoated paper feel, faint drafting/baseline rules, or pure flat planes; razor-thin `1px` rules separating sections; crisp subtle corners (`4px–12px` or square).
- **Motion**: Deliberate, ink-on-paper deceleration with calm settling and zero bounce.

### 2. Technical / Instrument UI
Best for infrastructure, AI tooling, audio/video tools, observability, hardware-adjacent products, scientific tools.
- **Palette**: Matte neutral metal, mineral gray, slate, or anodized dark/light surfaces with stepped elevation (`L0 → L1 → L2`), crisp muted dividers, and **one clinical functional accent** grounded in the instrument's domain (avoid cliché matrix/acid greens or amber-on-black unless simulating vintage hardware).
- **Typography**: Tight-tracked neo-grotesque or technical grotesk headlines + tabular numerals (`font-variant-numeric: tabular-nums`) + sparse coordinate/status metadata.
- **Surface**: Optional faint drafting grid or ruled ticks, subtle inner rim light on raised panels, crisp dividers, live readouts or interactive mini-consoles.
- **Motion**: Mechanical, taut, zero-overshoot transitions with short settle times.

### 3. Gallery / High-Fashion Minimal
Best for creative studios, portfolios, photography, architecture, luxury objects, exhibitions.
- **Palette**: Near-monochrome canvas with vast negative space; **default to daylight white or gallery neutral** for photography, architecture, and physical work, reserving deep darks strictly for night, cinema, or darkroom subjects. Let imagery or one sculptural object carry the color.
- **Typography**: Extreme scale contrast (expressive oversized display vs. quiet small tracked captions or index tags).
- **Surface**: Flat planes, full-bleed or asymmetric plates, edge-aligned index numbers, zero decorative chrome.
- **Motion**: Slow, poised transitions, shutter/clip reveals, restrained scroll depth.

### 4. Neo-Brutalist / Swiss Poster
Best for cultural events, design experiments, music, creative campaigns, festivals, bold launches.
- **Palette**: High-contrast duotone or disciplined primary/mineral pairing on a raw light or dark ground—choose hues from the event or subject itself rather than repeating one default red/blue, and avoid muddy gradients.
- **Typography**: Oversized heavy grotesque, condensed display, or expressive slab; tight leading (`0.88–0.98`), intentional grid-breaking overlap.
- **Surface**: Exposed structural grid, thick solid rules or sharp `0px` corners, hard offset fills instead of blurred shadows, marquee/index strips.
- **Motion**: Direct, punchy steps or taut snaps; crisp hover inversions (instant background/ink swap).

### 5. Atmospheric / Spatial Canvas
Best for flagship product launches, WebGL/shader experiments, immersive storytelling, gaming, sound/cinema experiences.
- **Palette**: Deep **tonal** ambient fields (wet basalt, midnight ink, deep spruce, smoked glass, dark umber, or architectural fog) shaped by single-hue lightness shifts and neutral specular lighting—**explicitly avoid** purple/violet/indigo-to-cyan SaaS glow gradients.
- **Typography**: High-legibility sans or sculpted serif floating cleanly above atmospheric layers.
- **Surface**: Layered depth via subtle translucency, anti-banding tonal noise, responsive pointer lighting.
- **Motion**: Scroll-scrubbed layer progression, damped pointer tracking, quiet atmospheric drift.

### 6. Tactile / Playful Craft
Best for consumer apps, educational tools, food/lifestyle brands, creative playgrounds, community platforms.
- **Palette**: Curated low-to-mid saturation mineral, botanical, or print pigments anchored by crisp dark ink on a quiet off-white or softly tinted ground—avoid harsh neon greens or loud default orange-yellows (earthy/warm pigments are fine when intrinsic to the subject).
- **Typography**: Friendly rounded, quirky humanist, or expressive geometric display paired with comfortable body text.
- **Surface**: Tactile geometry (soft pills, layered cut-paper cards, stamped tags, gentle tilt), physical press offsets.
- **Motion**: Lively damped spring physics, magnetic hover hints, satisfying stateful micro-interactions.

---

## Color Craft & Breaking AI Hue Defaults

Color restraint separates authored design from generic AI output. Derive every palette fresh from the subject's real-world materiality rather than default "tech" tropes or copied swatch tables.

### The 90 / 8 / 2 Neutral-Dominance Rule
- **~85–95% Neutral Foundation**: Canvas background, stepped surface layers, primary ink, and muted copy carry almost the entire page.
- **~5–10% Structural Signals**: `1px` hairlines, grid ticks, subtle tonal shadows, and muted metadata.
- **0–5% Intentional Accent**: At most **one** deliberate hue for primary actions or key status cues. **0% (pure monochrome)** is often sharpest when photography or artifacts already provide color.

### Three AI Hue Traps (And Avoiding Over-Correction)
Unless the user or brand explicitly requests them, steer clear of these overused defaults:
1. **Purple / Indigo / Violet glow gradients** → Shift to *single-hue tonal fields*, *crisp architectural light mode*, or *neutral specular lighting*.
2. **Matrix / Neon / Acid green on black** → Shift to *low-chroma mineral/metal neutrals* with *one crisp, calm instrument cue*.
3. **Recycled Orange / Amber / Terracotta accents** → Don't slap warm orange on unrelated SaaS/dev sites; reserve earthy/warm hues for subjects that literally evoke clay, timber, citrus, rust, flame, or desert.

**Equally important — avoid collapsing into a 3-color cage:** Do not limit yourself to only monochrome, cobalt, crimson, or ice-blue. Any hue across the full wheel (botanical moss, mineral sage, deep spruce, slate-teal, storm blue, plum-ink, dusty rose, warm umber, walnut, raw linen, chalky ochre, graphite) feels authored when dialed to low-to-mid saturation and anchored inside an 85–95% neutral backbone.

### Polarity Discipline (When to Go Light vs. Dark)
Dark canvases are not the default "premium" choice—pick polarity from the subject's native lighting:
- **Default to light / paper / stone** for portfolios, photography, architecture, editorial, publishing, culture, consumer and lifestyle products, education, and most marketing sites. Daylight and gallery walls give imagery and typography more authority.
- **Reserve dark** for intrinsically nocturnal, screen-lit, or instrument contexts: audio/video tooling, developer observability, gaming, cinema, hardware showcases, flagship spatial launches, and night-time/ambient stories.
- **Do not pick dark just to look "cool"**: if you cannot name a subject reason for darkness, use a light or mid-tone neutral ground. When both exist, make the switch a deliberate concept (e.g., a theme toggle) rather than an unconsidered default.

### Subject-to-Palette Derivation Matrix (Compute Fresh Values Per Project)
Do **not** reuse canned hex codes across projects. Pick a materiality family below, then compute **fresh OKLCH or hex values** inside the lightness/chroma bands (verifying WCAG `≥ 4.5:1` for body copy and `≥ 3:1` for display type):

| Materiality Family | Typical Fit | Polarity Default | Ground & Surface Targets | Ink Contrast | Accent Hue Direction (0–1 Hue, Low–Mid Chroma) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gallery / Architectural Neutral** | Studios, portfolios, photography, architecture | Light (dark only for night/cinema) | High-value cool or warm neutral (`L* 94–98%`), stepped plates `±3–6%` | Deep near-black ink (`L* 6–12%`) | None (monochrome) — let imagery carry all color |
| **Uncoated Paper & Print Ink** | Essays, publishing, books, indie software | Light | Slightly warm/cool matte neutral (`L* 92–96%`, subtle chroma `≤ 0.02`) | Soft charcoal-ink (`L* 8–15%`) | Single historic ink hue (iron-gall, pine, plum, burgundy, slate, sepia) |
| **Anodized Instrument / Metal** | Dev tools, infra, audio/video, hardware | Dark *or* crisp light by context | Matte neutral metal (`L* 6–12%` dark / `L* 90–94%` light), tight `3–5%` steps | High-contrast neutral (`≥ 7:1`) | One clinical domain signal (low-chroma steel, teal, frost, crimson, or pure white) |
| **Nocturnal / Ambient Stage** | Spatial launches, cinema, night stories, gaming | Dark | Deep tinted neutral (`L* 5–11%`, chroma `0.015–0.04` — basalt, spruce, indigo-ink, umber) | Warm or cool pale bone (`L* 88–94%`) | Subtle neutral specular highlight or single muted tonal shift |
| **Botanical / Mineral Craft** | Tea, architecture, outdoor, wellness, ceramics, nature | Light | Chalk, linen, wet stone, or pale sage neutral (`L* 91–96%`, chroma `≤ 0.025`) | Deep earth/forest/charcoal ink (`L* 10–18%`) | Desaturated organic pigment (moss, spruce, clay, lichen, river slate, iron) |
| **Swiss Industrial / Poster** | Culture, events, music, bold campaigns, launches | Either (high contrast) | Stark light paper or deep raw ink ground | Maximum contrast pair | One unapologetic flat duotone pigment drawn from the event/brand (zero gradients) |
| **Tactile Ceramic / Print Play** | Consumer apps, education, toys, community, food | Light | Warm chalk or softly tinted neutral (`L* 92–96%`, chroma `≤ 0.02`) | Friendly dark graphite/ink | 1 grounded mineral/print accent (cerulean, dusty rose, sage, muted butter, plum) |

### Gradient & Lighting Discipline
- Default to **solid stepped surfaces + `1px` hairlines** (and only add procedural texture like grain, dot-grid, weave, or hatch when it reinforces the subject's materiality—pure flatness is often sharper).
- When atmospheric lighting is genuinely earned, keep gradients **monochromatic/tonal** (same hue shifting lightly in luminance) or **ultra-low-opacity radial ambient light (`≤ 10%`)**, and pair with fine noise only if banding appears.
- Never layer multi-hue neon glows, purple-to-cyan meshes, or saturated rainbow blurs behind body copy.

---

## Hero Composition Taxonomy (Break the Left-Text / Right-Card Reflex)
Do **not** default every page to `navbar → tiny mono eyebrow → left headline + 2 buttons | right framed card`. Pick a hero architecture native to the subject—and vary it across projects:
- **Panoramic Plate / Full-Bleed Frame**: Full-width photography, film frame, or spatial canvas dominates `75–100%` of the viewport; title and single quiet action anchor an edge, corner, or clean lower band.
- **Monumental Centered Masthead**: Oversized centered or symmetrical display wordmark/statement spanning the viewport width, balanced above a crisp visual artifact or clean scroll entry.
- **Edge-to-Edge 50/50 Split Bleed**: Hard full-height seam dividing a rich edge-bleed photograph/object on one half from generous quiet typography on the other—zero floating inner box card.
- **Typographic Masthead Over Viewport**: Giant condensed/display title stretched across the top edge like a print broadsheet or poster, pushing imagery, index rows, or live artifact neatly across the lower fold.
- **Full-Viewport Interactive Canvas**: Live procedural scene, shader, WebGL artifact, or manipulable stage fills `100svh`; minimal headline, readout, and single trigger float softly in quiet negative space.
- **Index-As-Hero**: Skip the marketing hero entirely—open directly on a clean masthead plus a rich, interactive list/grid of works, issues, specimens, or tracks with instant hover preview.
- **Offset / Asymmetric Vertical Stack**: Narrow editorial column anchored off-center (e.g., left-third or right-third) leaving vast intentional negative space, punctuated by a tall cropped plate or overlapping index strip.

## Copy Voice Matrix (Avoid Uniform Poetic Slogans)
Do **not** force every headline into the same two-line comma-and-period aphorism (`A，B。`). Match syntax, length, and tone to the brand's real voice:
- **Direct Technical Claim**: Plain, literal engineering statement naming what it actually does, with numbers or constraints inline (no poetic metaphor).
- **Editorial Narrative**: Short declarative sentence or essay title paired with a thoughtful, grounded lead paragraph.
- **Matter-of-Fact Catalog**: Name, place, year, discipline, or collection count—letting the work carry the emotion instead of a slogan.
- **Conversational / Human**: Warm, everyday phrasing spoken by the maker or team, free of hype words and forced symmetry.
- **Data / Benchmark Lead**: One concrete, verifiable figure or before/after delta carrying the focal scale, explained by a single crisp line.
- **Imperative / Utility**: Short verb-led prompt that invites immediate action inside the live tool or playground.

## Full-Page Skeletons & Composition Patterns
Choose a **reading-flow skeleton** from how a visitor genuinely explores *this* subject—do **not** reuse a single `hero → stage → bento → table → CTA` chain across unrelated sites:
- **Index-First Directory**: Compact masthead → sortable or hover-previewed project/catalog index → expandable specimen plates → quiet colophon.
- **Pinned Dual-Pane Monograph**: Sticky interactive artifact/specimen/visual column paired with scrolling narrative chapters → full-bleed interlude → closing note.
- **Exhibition Wall Sequence**: Poised opening plate → alternating wide, narrow, and offset media rhythms with generous silence → metadata/colophon sheet.
- **Interactive Workbench / Spec**: Minimal thesis line → live interactive simulator/stage → focused parameter strip → direct comparison or proof → decisive action.
- **Poster Manifesto & Chapters**: High-contrast typographic statement → rhythmic horizontal pinned or stepped beats → exposed schedule/index → bold closing band.
- **Editorial Broadsheet / Dossier**: Asymmetric newspaper columns → pull-quote or diagram break → annotated notes → footnote CTA.

Layer **one or two** structural mechanics onto your chosen skeleton:
- **Asymmetric Modular Grid**: Unequal, mathematically balanced cells for mixed media—never identical 3-column clones.
- **Horizontal Pinned Chapter**: Brief horizontal strip for timelines or lookbooks (with vertical fallback on narrow screens).
- **Mixed-Media Tension**: Pair crisp digital precision with one analog or human counterpoint (paper/cloth cue, hand-drawn SVG mark, organic mask, or tactile plate).
- **Contextual Stage vs. Sterile Void**: Ground featured artifacts inside a believable visual context rather than floating them in an empty box.
- **Dual-Mode Surprise**: A conceptual switch (e.g., blueprint ↔ rendered, quiet index ↔ full-bleed plates, daylight ↔ darkroom) that shifts polarity, microcopy tone, and motion feel together.

---

## CJK + Latin Typography Rules
When building Chinese (or multilingual) pages:
- **Choose font genres by voice, not habit**: Pick one pairing suited to the subject—for example: humanist serif, transitional/editorial serif, high-contrast display serif, neo-grotesk, geometric sans, condensed poster sans, or crisp slab—and include monospace *only* when numbers, code, coordinates, or specs warrant it.
- **Never** rely solely on a Latin font stack expecting CJK fallback to look balanced—explicitly specify clean CJK fallbacks matched to the chosen mood (serif CJK for editorial/literary serif displays; neutral/humanist CJK sans for clean or technical interfaces).
- Use slightly more generous `line-height` for CJK body copy (`1.65–1.85`) than Latin (`1.45–1.6`).
- Tighten tracking slightly on huge display headlines (`-0.01em` to `-0.03em`) and keep body text tracking natural (`0` to `0.02em`).
- Add `font-variant-numeric: tabular-nums` to metrics, prices, timestamps, and counters.
- Avoid italicizing CJK characters; differentiate emphasis with weight, color, underline offset, or paired Latin serif italics.

---

## Semantic Token Contract (Placeholder Schema — Fill Fresh Per Project)

Define the token names below with **fresh, subject-derived values** (OKLCH or hex). Do not keep any default swatch, font trio, texture utility, or easing curve from prior projects:

```css
:root {
  /* Polarity & materiality: compute fresh values from your Design Thesis */
  --bg: /* <neutral-ground: high L* for light default, low L* only when nocturnal> */;
  --surface: /* <stepped surface, 3–6% luminance offset from --bg> */;
  --surface-subtle: /* <secondary recessed or tinted neutral plane> */;
  --ink: /* <primary text ink, WCAG >= 7:1 on --bg where possible> */;
  --muted: /* <secondary copy, WCAG >= 4.5:1 on --bg> */;
  --hairline: color-mix(in srgb, var(--ink) /* <8–14%> */, transparent);
  --accent: /* <optional 0–1 subject-derived hue, or reuse --ink for monochrome> */;

  /* Typography: select genres matching the subject voice (with CJK fallback if needed) */
  --font-display: /* <subject-display-font>, <cjk-match>, <generic-family> */;
  --font-sans: /* <subject-body-font>, <cjk-match>, system-ui, sans-serif */;
  --font-mono: /* <optional-mono-font for metrics/code only>, ui-monospace, monospace */;

  /* Motion: pick one physics family & timing scale from motion-vocabulary.md */
  --ease-primary: /* <archetype-matched deceleration/spring/stepped curve> */;
  --ease-ui: /* <crisp secondary control curve> */;
  --dur-fast: /* <120–220ms> */;
  --dur-med: /* <260–460ms> */;
  --dur-slow: /* <480–850ms> */;
}
```
*(Apply surface textures such as paper grain, drafting grid, dot matrix, hatch, weave, or clean flat color selectively—only when the subject earns it, never as a reflex.)*
