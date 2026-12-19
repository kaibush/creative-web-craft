# Aesthetic Directions & Token Systems

Pick **one primary direction** per project. Combining too many aesthetics flattens character into noise.

## Core Archetypes

### 1. Editorial / Print-Inspired Precision
Best for developer tools, writing platforms, essays, documentation-first products, indie software.
- **Palette**: Warm off-white paper (`#f6f4ef`–`#faf9f6`) paired with deep charcoal ink (`#111`–`#1a1a18`), or deep true black/obsidian (`#000`–`#0c0c0b`) in night mode. Single restrained accent color.
- **Typography**: Optical editorial serif display + clean grotesque/humanist body + monospace for metrics, shortcuts, and metadata.
- **Surface**: Subtle architectural hatch, dot-grid, or paper grain; razor-thin `1px` rules separating sections; minimal border radius (`4px–12px`).
- **Motion**: Crisp, deliberate, ink-on-paper pacing (`cubic-bezier(0.22, 1, 0.36, 1)`).

### 2. Technical / Instrument UI
Best for infrastructure, AI tooling, audio/video tools, observability, hardware-adjacent products.
- **Palette**: Neutral slate/graphite dark surfaces with stepped elevation (`L0 → L1 → L2`), crisp muted borders, and high-contrast functional accents (signal green, amber, cyan, or vermilion—never rainbow).
- **Typography**: Tight-tracked neo-grotesque headlines + tabular monospace numerals (`font-variant-numeric: tabular-nums`) + hairline coordinate labels.
- **Surface**: Faint grid lines, subtle inner highlights (`inset 0 1px 0 rgba(255,255,255,0.06)`), crisp panel dividers, live readouts or interactive mini-consoles.
- **Motion**: Mechanical, snappy, zero-overshoot transitions (`140ms–260ms`).

### 3. Gallery / High-Fashion Minimal
Best for creative studios, portfolios, photography, architecture, luxury objects.
- **Palette**: Near-monochrome canvas with vast negative space; let imagery or one sculptural object carry all color.
- **Typography**: Extreme scale contrast (oversized display type vs. quiet `11px–13px` tracked uppercase captions).
- **Surface**: Flat planes, full-bleed imagery, edge-aligned index numbers, zero decorative chrome.
- **Motion**: Slow, fluid easing, clip-path wipes, subtle scroll parallax, image reveal curtains.

### 4. Neo-Brutalist / Swiss Poster
Best for cultural events, design experiments, music, creative campaigns, bold launches.
- **Palette**: High-contrast duotone or bold flat primaries on raw light/dark ground.
- **Typography**: Oversized heavy grotesque or condensed display; tight leading (`0.88–0.98`), intentional grid-breaking overlap.
- **Surface**: Exposed structural grid, thick solid borders or sharp `0px` corners, hard offset fills instead of blurred shadows, marquee/index strips.
- **Motion**: Direct, punchy steps or spring snaps; bold hover inversions (instant background/ink swap).

### 5. Atmospheric / Spatial Canvas
Best for flagship product launches, WebGL/shader experiments, immersive storytelling, gaming.
- **Palette**: Deep moody ambient fields with restrained luminous accents driven by lighting, gradients, or Canvas/WebGL shaders.
- **Typography**: Crisp high-legibility sans or sculpted serif floating cleanly above atmospheric layers.
- **Surface**: Layered depth via subtle blur/translucency, ambient grain overlay (prevents gradient banding), responsive pointer lighting.
- **Motion**: Scroll-scrubbed camera/layer progression, smooth damped pointer tracking (lerp), atmospheric idle drift.

### 6. Tactile / Playful Craft
Best for consumer apps, educational tools, creative playgrounds, community platforms.
- **Palette**: Curated warm/saturated palette (2–3 harmonious tones on a soft tinted base—avoid default primary web colors).
- **Typography**: Friendly rounded or expressive geometric display paired with comfortable body text.
- **Surface**: Soft pill shapes, layered physical stickers/cards with micro-tilt, tactile press states (`translateY(1px)`).
- **Motion**: Lively spring feel with gentle overshoot, magnetic hover hints, satisfying stateful micro-interactions.

---

## Composition & Concept Patterns (High-Craft Layouts)
Pair your chosen archetype with one or two structural mechanics so the page feels deliberately art-directed rather than template-stacked:
- **Split-Screen / Dual-Pane Cadence**: Pin one column (interactive 3D object, live preview, index, or thesis) while the opposite column scrolls through narrative chapters.
- **Asymmetric Modular Grid (Bento with Intent)**: Organize mixed media (copy, short video loops, live stats, micro-widgets) in mathematically balanced, *unequal* cells—avoid identical 3-column clones.
- **Horizontal Pinned Chapter**: Transition vertically into a temporary pinned horizontal strip for chronological stories, lookbooks, or step-by-step comparisons (with clean vertical fallback on narrow screens).
- **Mixed-Media Tension**: Layer sharp digital rendering (UI/3D/precision grids) with analog or human contrast (subtle film grain, hand-drawn SVG strokes, organic blob/paper masks, tactile textures).
- **Contextual Stage vs. Sterile Void**: Ground hero products or artifacts inside an atmospheric, believable environment rather than floating them against a flat empty gradient.
- **Dual-Mode Surprise**: Offer a meaningful conceptual switch (e.g., disciplined monochrome grid ↔ high-voltage playful state, or blueprint wireframe ↔ rendered showcase) that shifts palette, microcopy tone, and motion feel together.
- **High-Voltage Dark Duotone**: Deep near-black ground paired with a single razor-sharp electric accent (lime, vermilion, electric blue, signal amber) for instant visual identity without rainbow clutter.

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
  /* Polarity: Light (swap cleanly under [data-theme="dark"]) */
  --bg: #f6f4ef;
  --surface: #ffffff;
  --surface-subtle: #eeebe4;
  --ink: #141413;
  --muted: #5f5e59;
  --hairline: color-mix(in srgb, var(--ink) 12%, transparent);
  --accent: #b4432c;

  /* Type scale */
  --font-display: "Fraunces", "Noto Serif SC", Georgia, serif;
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
