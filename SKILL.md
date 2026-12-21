---
name: creative-web-craft
description: >-
  Guides the design and implementation of distinctive, creative, high-craft web pages,
  landing pages, portfolios, interactive showcases, and editorial layouts. Use this skill
  when the user asks to design or build a visually memorable, modern, cool, or heavily
  crafted website or frontend page, refactor a generic UI to feel original, or distill
  new visual and motion patterns into this skill.
---

# Creative Web Craft

Build web pages that feel **authored**, not assembled from a default template. High visual craft comes from three aligned decisions: a sharp aesthetic point of view, tactile surface and typographic detail, and restrained, physically coherent motion.

## Wish-Driven Mode (Short / Vague Prompts)
Users often give a single-sentence wish (e.g., "make a personal portfolio", "build a cool product homepage", "帮我做个有创意的落地页") without design jargon. **Own the creative direction yourself**:
1. **Do not stall with a questionnaire** and **do not fall back to a generic template** just because the prompt is brief.
2. Silently infer the strongest fitting **archetype**, **subject-derived palette** (neutral-dominant or monochrome first), **font pairing**, **layout rhythm**, and **one signature centerpiece** from the subject alone.
3. Briefly state your chosen creative direction in **3–4 plain lines** (no heavy jargon), then **immediately build it**.
4. At the end of your reply, offer **3–4 ultra-short steering chips** the user can reply with to pivot instantly (e.g., `更高级克制` / `更暗黑酷炫` / `更好玩有温度` / `再加一个互动彩蛋`).

### Translating Plain-Language Feedback
| User Says | Design & Motion Adjustment |
| :--- | :--- |
| "再高级点" / "more refined" | Increase negative space, tighten display tracking, step back to monochrome or 1 restrained accent + `1px` hairlines, replace heavy shadows with surface tone stepping, calm secondary motion. |
| "再炫酷点" / "cooler / bolder" | Upgrade the single signature moment (e.g., dither/ASCII/shader canvas, velocity-coupled scroll, crisp `1px` metallic conic border, or dual-mode toggle) using high-contrast tonal lighting—never by adding purple or neon gradients. |
| "别太花哨" / "too busy" | Strip competing animations to 1 focal interaction + fast `160ms` micro-feedback; unify to one easing curve and fewer accent hues. |
| "颜色太土 / 太像 AI / 换个配色" / "fix the colors" | Reset to a 90%+ neutral or monochrome foundation (stone, porcelain, obsidian, or midnight navy) with at most 1 subject-grounded accent; strip any default purple gradients, acid/matrix greens, or generic orange/amber fills. |
| "有温度 / 好玩点" / "playful" | Switch to warm chalk/paper base tones, softer radii, tactile press offsets, subtle spring easing, and one draggable/playable widget—without drifting into loud orange/yellow clichés. |
| "换个完全不同的风格" / "try a new vibe" | Commit to a *different* archetype from [aesthetic-directions.md](./references/aesthetic-directions.md) (change polarity, hue family, font family, and grid cadence—not just the accent color). |
| "太黑了 / 换个亮一点的" / "too dark" | Flip the surface polarity to a light paper/stone/chalk ground with dark ink, keep the same palette family and accent discipline, and re-balance hairline and shadow contrast for the light ground. |

## Workflow

### 1. Define a Design Thesis (Before Writing Code)
Answer these five points briefly before scaffolding layout:
- **Subject & Tone**: What is the page really about, and what mood fits it (e.g., calm architectural, razor-sharp technical, expressive poster, warm editorial, playful tactile)?
- **Primary Archetype**: Choose **one** dominant direction from [aesthetic-directions.md](./references/aesthetic-directions.md). At most borrow one secondary accent—never mix three or more aesthetics.
- **Palette Intent**: Derive colors from the subject's real-world materiality (stone, porcelain, ink, brushed aluminum, deep navy, oxblood, paper)—never default to AI cliché hues. Commit to **85–95% neutrals** (ground, stepped surfaces, ink) and **0–1 intentional accent** (pure monochrome is often the sharpest choice).
- **Surface Polarity (Light vs. Dark)**: Choose light or dark deliberately from the subject's real-world lighting—**default to light/paper surfaces** unless the subject is intrinsically nocturnal, cinematic, or hardware-lit (e.g., audio/video tools, dev observability, gaming, flagship launches). Do **not** drift to a dark canvas just because dark feels "cooler" or more premium; portfolios, photography, architecture, editorial, and consumer products usually read sharper on a light or mid-tone neutral ground. If both polarities exist, make the switch an explicit concept (e.g., a mode toggle), not an accident.
- **Signature Moment & Persistent Motif**: Pick **one** unforgettable centerpiece (e.g., a live interactive product stage, a typographic mask reveal, a scroll-choreographed visual narrative, or a spatial lighting canvas) and optionally **one persistent motif** (a recurring geometric anchor, line, or coordinate frame that transforms from intro through footer). Let the rest of the page stay quiet so it stands out.
- **Concept Twist & Copy Voice**: Consider one surprise that elevates the concept beyond static polish (a disciplined-vs-expressive toggle, a contextual stage, or playable specs), and replace marketing filler with crisp, concrete, rhythmic phrasing.

> **Frozen-Frame Test**: A great page must score high *even as a static screenshot*. Motion amplifies strong art direction; it never rescues weak typography, hierarchy, or composition.

### 2. Establish Visual Tokens, Color Discipline & Surface Craft
- Define semantic CSS custom properties first (`--bg`, `--surface`, `--ink`, `--muted`, `--hairline`, `--accent`, `--radius`, `--ease-out`).
- **Break AI Color Defaults**: Unless the user or brand explicitly requests them, **do not** default to:
  1. **Purple / indigo / violet glow gradients** (especially purple-to-cyan or neon mesh blobs),
  2. **Matrix / neon / acid greens** on dark surfaces, or
  3. **Default orange / amber / warm-yellow accents** recycled across unrelated sites.
  Consult the curated palette families in [aesthetic-directions.md](./references/aesthetic-directions.md) to pick a fresh, subject-native hue—or stay intentionally monochrome.
- **Gradient Discipline**: Prefer flat stepped surfaces, crisp `1px` hairlines, and quiet grain over gradients. When atmospheric lighting is needed, use **single-hue tonal shifts** or **low-opacity neutral light (`≤ 10%`)**—never saturated multi-hue washes.
- **Typography Pairing**: Pair fonts with intentional contrast (display vs. body vs. monospace/numeric metadata). For CJK + Latin pages, explicitly align x-height, weight, and line-height. Preload key above-the-fold font weights when using custom webfonts.
- **Surface & Depth**: Prefer layered neutral tone stepping, `1px` hairline rings (`box-shadow: 0 0 0 1px ...` or subtle borders), and quiet procedural texture (grain, fine hatching, drafting grid, soft tonal light) over heavy default drop shadows.
- **Polarity & First Paint**: If supporting light/dark themes, decide the theme before first paint in an inline `<head>` script and sync `<meta name="theme-color">` to eliminate flash.

### 3. Compose Rhythm & Living Proof
- **Break the Uniform Grid**: Vary section rhythm, scale, and alignment intentionally (e.g., full-bleed hero → asymmetric two-column proof → interactive stage → calm specification table → decisive CTA). Do not stack identical centered 3-card rows.
- **Prefer Live Artifacts Over Static Placeholders**: Where possible, build interactive product mockups, stateful code/UI previews, responsive SVG diagrams, or manipulable demos in real DOM/CSS/JS rather than flat placeholder boxes.
- **Spacing Discipline**: Use generous negative space around headlines and focal artifacts; tighten spacing inside dense data, code, or control groups to create clear visual contrast.

### 4. Choreograph Motion & Stack With Restraint
Consult [motion-vocabulary.md](./references/motion-vocabulary.md) for timing, scroll, and stack budgets, and [effect-patterns.md](./references/effect-patterns.md) when choosing signature interactive components (dither/ASCII/halftone rendering, tactile materiality, buttons/borders, spatial galleries, kinetic type, reactive fields, or procedural backgrounds). Stick to a **motion budget**:
- **1** coherent easing family (e.g., fast-out smooth deceleration for UI state, slightly longer editorial ease for reveals).
- **1–2** signature motion mechanics (e.g., scroll-linked focal transform + crisp masked headline reveal).
- **Right-Sized Tech Stack**: Use pure CSS/DOM first; reach for timeline engines (e.g., GSAP/Anime.js), smooth inertia scroll (e.g., Lenis), vector state machines (e.g., Rive), or real-time 3D/shaders (e.g., Three.js/WebGL) *only* when the signature concept genuinely benefits.
- **Small, crisp micro-feedback** on interactive elements (links, rows, toggles, buttons).
- Animate GPU-friendly properties (`transform`, `opacity`, `clip-path`, `filter`) whenever possible and budget heavy assets strictly (lazy-load, compress models/textures, target 60fps on mid-tier hardware).
- Guard hover/cursor effects with `@media (hover: hover) and (pointer: fine)` and disable or simplify non-essential motion under `prefers-reduced-motion: reduce`.
- Gate staged initial reveals cleanly so content never stays permanently invisible if JS or fonts fail.

### 5. Verify & Polish
Run through [anti-slop-checklist.md](./references/anti-slop-checklist.md) before finishing:
- Confirm visual hierarchy at desktop and mobile viewports (no clipped typography, cramped margins, or horizontal overflow).
- Check text contrast, keyboard focus states, and reduced-motion readability.
- When a browser, dev server, or screenshot tool is available, inspect the rendered output and refine spacing, timing, or contrast flaws in at least one polish pass.

## Distilling New References Into This Skill
When the user wants to absorb inspiration from a great website or template:
1. Analyze the **underlying mechanism**, not the brand, subject, or URL.
2. Extract reusable abstractions using the template at the bottom of [anti-slop-checklist.md](./references/anti-slop-checklist.md):
   - Layout cadence & grid tension
   - Typographic pairing & scale ratio
   - Surface / color / texture treatment
   - Interaction / motion primitive and easing feel
3. Append only generalized, brand-free patterns to `references/aesthetic-directions.md`, `references/motion-vocabulary.md`, or `references/effect-patterns.md`. Keep `SKILL.md` concise.
