# Aesthetic Directions & Token Systems

Pick **one primary direction** per project. Combining too many aesthetics flattens character into noise.

## Core Archetypes

### 1. Editorial / Print-Inspired Precision
Best for developer tools, writing platforms, essays, documentation-first products, indie software.
- **Palette**: Crisp alabaster/stone (`#f5f6f7`) or quiet natural paper (`#f4f2ed`) paired with deep charcoal ink (`#111214`), or ink-black (`#0b0c0e`) in night mode. Stay pure monochrome or add one restrained ink accent (e.g., deep cobalt, prussian blue, or oxblood—never default orange/terracotta).
- **Typography**: Optical editorial serif display + clean grotesque/humanist body + monospace for metrics, shortcuts, and metadata.
- **Surface**: Subtle architectural hatch, dot-grid, or paper grain; razor-thin `1px` rules separating sections; minimal border radius (`4px–12px`).
- **Motion**: Crisp, deliberate, ink-on-paper pacing (`cubic-bezier(0.22, 1, 0.36, 1)`).

### 2. Technical / Instrument UI
Best for infrastructure, AI tooling, audio/video tools, observability, hardware-adjacent products.
- **Palette**: Neutral charcoal, graphite, or anodized aluminum (dark or crisp light) with stepped elevation (`L0 → L1 → L2`), crisp muted borders, and **one clinical, understated functional accent** (ice blue, crisp silver-white, steel cyan, or muted crimson—avoid cliché matrix/acid greens or amber-on-black unless simulating vintage hardware).
- **Typography**: Tight-tracked neo-grotesque headlines + tabular monospace numerals (`font-variant-numeric: tabular-nums`) + hairline coordinate labels.
- **Surface**: Faint grid lines, subtle inner highlights (`inset 0 1px 0 rgba(255,255,255,0.06)`), crisp panel dividers, live readouts or interactive mini-consoles.
- **Motion**: Mechanical, snappy, zero-overshoot transitions (`140ms–260ms`).

### 3. Gallery / High-Fashion Minimal
Best for creative studios, portfolios, photography, architecture, luxury objects.
- **Palette**: Near-monochrome canvas with vast negative space; **default to white / cold gallery gray** for photography, architecture, and daylight work, reserving deep obsidian for night, cinema, or darkroom subjects. Let imagery or one sculptural object carry all color.
- **Typography**: Extreme scale contrast (oversized display type vs. quiet `11px–13px` tracked uppercase captions).
- **Surface**: Flat planes, full-bleed imagery, edge-aligned index numbers, zero decorative chrome.
- **Motion**: Slow, fluid easing, clip-path wipes, subtle scroll parallax, image reveal curtains.

### 4. Neo-Brutalist / Swiss Poster
Best for cultural events, design experiments, music, creative campaigns, bold launches.
- **Palette**: High-contrast duotone (e.g., stark black & white, cobalt & paper, crimson & bone) or disciplined Swiss primaries on raw light/dark ground—never muddy gradients.
- **Typography**: Oversized heavy grotesque or condensed display; tight leading (`0.88–0.98`), intentional grid-breaking overlap.
- **Surface**: Exposed structural grid, thick solid borders or sharp `0px` corners, hard offset fills instead of blurred shadows, marquee/index strips.
- **Motion**: Direct, punchy steps or spring snaps; bold hover inversions (instant background/ink swap).

### 5. Atmospheric / Spatial Canvas
Best for flagship product launches, WebGL/shader experiments, immersive storytelling, gaming.
- **Palette**: Deep **tonal** ambient fields (obsidian, midnight navy, slate-charcoal, deep espresso, or architectural fog) shaped by single-hue lightness shifts and crisp white/silver specular lighting—**explicitly avoid** purple/violet/indigo-to-cyan SaaS glow gradients.
- **Typography**: Crisp high-legibility sans or sculpted serif floating cleanly above atmospheric layers.
- **Surface**: Layered depth via subtle blur/translucency, ambient grain overlay (prevents gradient banding), responsive pointer lighting.
- **Motion**: Scroll-scrubbed camera/layer progression, smooth damped pointer tracking (lerp), atmospheric idle drift.

### 6. Tactile / Playful Craft
Best for consumer apps, educational tools, creative playgrounds, community platforms.
- **Palette**: Curated low-to-mid saturation mineral or print tones (e.g., cerulean, dusty rose, chalky slate-blue, cobalt, muted butter cream) anchored by crisp dark ink on a quiet off-white or tinted stone ground—avoid harsh neon greens or loud orange-yellows.
- **Typography**: Friendly rounded or expressive geometric display paired with comfortable body text.
- **Surface**: Soft pill shapes, layered physical stickers/cards with micro-tilt, tactile press states (`translateY(1px)`).
- **Motion**: Lively spring feel with gentle overshoot, magnetic hover hints, satisfying stateful micro-interactions.

---

## Color Craft & Breaking AI Hue Defaults

Color restraint separates authored design from generic AI output. Derive every palette from the subject's real-world materiality rather than default "tech" tropes.

### The 90 / 8 / 2 Neutral-Dominance Rule
- **~85–95% Neutral Foundation**: Canvas background, stepped surface layers, primary ink, and muted copy carry almost the entire page.
- **~5–10% Structural Signals**: `1px` hairlines, grid ticks, subtle tonal shadows, and muted metadata.
- **0–5% Intentional Accent**: At most **one** deliberate hue for primary actions or key status cues. **0% (pure monochrome)** is frequently the sharpest, most timeless choice.

### Three AI Hue Traps & Direct Replacements
Unless the user or brand explicitly asks for them, steer clear of these overused defaults:
1. **Purple / Indigo / Violet glow gradients** → Replace with *single-hue tonal darks* (obsidian → charcoal, midnight navy → slate), *crisp architectural light mode*, or *silver specular lighting*.
2. **Matrix / Neon / Acid green on black** → Replace with *cool brushed aluminum, graphite + glacial white, or steel/ice-blue* instrument contrast.
3. **Default Orange / Amber / Terracotta accents** → Replace with *cobalt/Klein blue, deep oxblood/burgundy, Swiss crimson, slate-teal, or pure monochrome ink*.

### Polarity Discipline (When to Go Light vs. Dark)
Dark canvases are not the default "premium" choice—pick polarity from the subject's native lighting:
- **Default to light / paper / stone** for portfolios, photography, architecture, editorial, publishing, culture, consumer and lifestyle products, education, and most marketing sites. Daylight and white gallery walls make imagery and typography read with more authority.
- **Reserve dark** for intrinsically nocturnal, screen-lit, or instrument contexts: audio/video tooling, developer observability, gaming, cinema, hardware showcases, flagship spatial launches, and night-time/ambient stories.
- **Do not pick dark just to look "cool"**: if you cannot name a subject reason for darkness, use a light or mid-tone neutral ground. When both exist, make the switch a deliberate concept (e.g., a theme toggle) rather than an unconsidered default.

### Curated High-Craft Palette Families (Rotate by Subject — Never Reuse One Default)
| Family | Best Fit | Ground (`--bg`) | Stepped Surface | Ink (`--ink`) | Restrained Accent (`--accent`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural Monochrome** | Studios, portfolios, luxury, precision tools | `#f6f7f8` (or `#0b0c0e` only for night/cinema subjects) | `#ffffff` (or `#141619`) | `#111317` (or `#f0f2f5`) | None — use `--ink` & subtle gray steps |
| **Porcelain & Cobalt** | Modern software, Swiss editorial, design systems | `#f7f8fa` | `#ffffff` / `#eef1f5` | `#10141a` | `#1b4fd8` (deep cobalt) |
| **Obsidian & Glacial Silver** | AI tools, infra, hardware, audio/video | `#090b0e` | `#12151a` / `#1a1f27` | `#edf0f5` | `#8ab4e8` (ice steel) or pure `#ffffff` |
| **Midnight Prussian & Bone** | Flagship launches, spatial stories, finance/craft | `#0b1320` | `#121d2f` | `#ebe7df` | `#c8d6e5` (cool mist) or `#d6c3a5` (muted brass) |
| **Chalk Stone & Oxblood** | Publishing, architecture, culture, essays | `#f3f1ed` | `#faf9f7` / `#e8e4dd` | `#171615` | `#6e1f28` (deep oxblood) |
| **Brushed Aluminum & Swiss Ink** | Industrial design, technical products, showcases | `#eaedf0` | `#f8f9fa` | `#111315` | `#c41e24` (crisp crimson) or `#111315` |

### Gradient & Lighting Discipline
- Default to **solid stepped surfaces + `1px` hairlines + subtle grain**.
- When atmospheric lighting is genuinely earned, keep gradients **monochromatic/tonal** (same hue shifting lightly in luminance) or **ultra-low-opacity radial ambient light (`≤ 10%`)**, and always pair with fine grain to avoid banding.
- Never layer multi-hue neon glows, purple-to-cyan meshes, or saturated rainbow blurs behind body copy.

---

## Composition & Concept Patterns (High-Craft Layouts)
Pair your chosen archetype with one or two structural mechanics so the page feels deliberately art-directed rather than template-stacked:
- **Split-Screen / Dual-Pane Cadence**: Pin one column (interactive 3D object, live preview, index, or thesis) while the opposite column scrolls through narrative chapters.
- **Asymmetric Modular Grid (Bento with Intent)**: Organize mixed media (copy, short video loops, live stats, micro-widgets) in mathematically balanced, *unequal* cells—avoid identical 3-column clones.
- **Horizontal Pinned Chapter**: Transition vertically into a temporary pinned horizontal strip for chronological stories, lookbooks, or step-by-step comparisons (with clean vertical fallback on narrow screens).
- **Mixed-Media Tension**: Layer sharp digital rendering (UI/3D/precision grids) with analog or human contrast (subtle film grain, hand-drawn SVG strokes, organic blob/paper masks, tactile textures).
- **Contextual Stage vs. Sterile Void**: Ground hero products or artifacts inside an atmospheric, believable environment rather than floating them against a flat empty gradient.
- **Dual-Mode Surprise**: Offer a meaningful conceptual switch (e.g., disciplined monochrome grid ↔ high-voltage editorial contrast, or blueprint wireframe ↔ rendered showcase) that shifts palette, microcopy tone, and motion feel together.
- **High-Contrast Dark Duotone (Use Sparingly)**: Deep obsidian or midnight-navy ground paired with a single razor-sharp accent (cobalt, glacial white, crimson, or silver)—never rainbow clutter, and skip cliché neon-lime or amber-orange defaults.

---

## CJK + Latin Typography Rules
When building Chinese (or multilingual) pages:
- **Never** rely solely on a Latin font stack expecting CJK fallback to look balanced—explicitly specify clean CJK fallbacks (e.g., `"Noto Serif SC"`, `"Source Han Serif SC"`, `"Songti SC"` for editorial serif; `"Noto Sans SC"`, `"PingFang SC"`, `"HarmonyOS Sans SC"` for clean sans).
- Use slightly more generous `line-height` for CJK body copy (`1.65–1.85`) than Latin (`1.45–1.6`).
- Tighten tracking slightly on huge display headlines (`-0.01em` to `-0.03em`) and keep body text tracking natural (`0` to `0.02em`).
- Add `font-variant-numeric: tabular-nums` to metrics, prices, timestamps, and counters.
- Avoid italicizing CJK characters; differentiate emphasis with weight, color, underline offset, or paired Latin serif italics.

---

## Starter Semantic Token Blueprint

```css
:root {
  /* Neutral monochrome baseline — swap tokens to a subject-derived palette family
     above (or keep pure monochrome). Swap cleanly under [data-theme="dark"]. */
  --bg: #f6f7f8;
  --surface: #ffffff;
  --surface-subtle: #eceef1;
  --ink: #111317;
  --muted: #5a606a;
  --hairline: color-mix(in srgb, var(--ink) 11%, transparent);
  --accent: #111317; /* Replace with 1 deliberate domain hue only when it adds clarity */

  /* Type scale */
  --font-display: "Instrument Serif", "Noto Serif SC", Georgia, serif;
  --font-sans: "Inter", "PingFang SC", "Noto Sans SC", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

  /* Motion */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-ui: cubic-bezier(0.33, 1, 0.68, 1);
  --dur-fast: 160ms;
  --dur-med: 380ms;
  --dur-slow: 680ms;
}

/* Prevent gradient banding & add quiet physical feel */
.surface-grain {
  background-image: radial-gradient(color-mix(in srgb, var(--ink) 6%, transparent) 1px, transparent 0);
  background-size: 16px 16px;
}

/* Fine drafting hatch alternative */
.surface-hatch {
  background-image: repeating-linear-gradient(
    -45deg,
    color-mix(in srgb, var(--ink) 4%, transparent) 0 1px,
    transparent 1px 10px
  );
}
```
