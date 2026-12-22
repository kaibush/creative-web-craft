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
2. **Roll candidate directions, then choose.** The design space is a combination of independent axes (archetype, palette materiality, type voice, hero, page skeleton, signature effect, motion physics, copy voice, surface, grid, concept twist) defined in [combo-axes.json](./references/combo-axes.json) (~1 trillion raw combinations). When Node is available, first classify the wish yourself into 1–3 subject tags (`--list-tags`; you understand meaning better than keyword matching), then run `node scripts/roll-direction.mjs --subject "<the user's wish>" --tags <t1,t2> --count 3` to get 3 distinct, subject-compatible candidates (re-roll, pass `--avoid <ids>` to move away from prior picks, or `--pin axis=id` to lock an axis you already know and roll the rest around it). Without Node, read the JSON and pick one option per axis yourself, deliberately avoiding whichever you would reach for by habit. Choose the best-fitting candidate or mutate **one** axis—never apply a roll blindly, and never reuse the same combo across unrelated projects.
3. **Derive everything fresh from the subject alone** — never lift literal hex codes, font names, easing curves, section chains, or textures from `references/`. Silently invent the best-fitting **polarity**, **material-derived palette values**, **specific type pairing**, **motion timings**, and **one signature centerpiece** from the subject's real-world domain, using the chosen axes as the frame.
4. Briefly state your chosen creative direction in **3–4 plain lines** (no heavy jargon), then **immediately build it**.
5. At the end of your reply, offer **3–4 ultra-short steering chips** tailored dynamically to *this* page's subject and creative trade-offs (varying tone, polarity, interactivity, density, or narrative angle — never repeat a canned list of labels).

### Translating Plain-Language Feedback
| User Says | Design & Motion Adjustment |
| :--- | :--- |
| "再高级点" / "more refined" | Increase negative space, tighten display tracking, step back to monochrome or 1 restrained accent + `1px` hairlines, replace heavy shadows with surface tone stepping, calm secondary motion. |
| "再炫酷点" / "cooler / bolder" | Upgrade the single signature centerpiece (choose a modality that fits the subject—rendering field, interactive stage, kinetic type, spatial lens, or dual-mode toggle) using high-contrast tonal lighting—never by adding purple or neon gradients. |
| "别太花哨" / "too busy" | Strip competing animations to 1 focal interaction + crisp micro-feedback; unify to one easing family and fewer accent hues. |
| "颜色太土 / 太像 AI / 换个配色" / "fix the colors" | Reset to an 85–95% neutral foundation derived from the subject's real-world materials with 0–1 grounded, low-to-mid saturation accent; strip unmotivated purple gradients, acid/matrix greens, or generic orange/amber fills. |
| "有温度 / 好玩点" / "playful" | Shift toward tactile light/paper materiality, softer geometry, physical press offsets, gentle spring physics, and one draggable/playable widget—without drifting into loud orange/yellow clichés. |
| "换个完全不同的风格" / "try a new vibe" | Commit to a *different* archetype from [aesthetic-directions.md](./references/aesthetic-directions.md) (change polarity, hue family, font genre, easing physics, and full-page skeleton—not just the accent color). |
| "太黑了 / 换个亮一点的" / "too dark" | Flip the surface polarity to a light subject-native ground with dark ink, keep the same material family and accent discipline, and re-balance hairline and shadow contrast for the light ground. |

## Workflow

### 1. Define a Design Thesis (Before Writing Code)
Answer these **six** points briefly before scaffolding layout:
- **Subject & Tone**: What is the page really about, and what mood fits it? Name concrete physical or cultural touchstones from that domain rather than abstract adjectives.
- **Primary Archetype**: Choose **one** dominant direction from [aesthetic-directions.md](./references/aesthetic-directions.md). At most borrow one secondary accent—never mix three or more aesthetics.
- **Palette Intent**: Derive colors from the subject's real-world materiality (e.g., mineral pigment, paper stock, foliage, metal, ink, water, timber, ceramic, textile) — never default to AI cliché hues and never copy a canned swatch. Commit to **85–95% neutrals** (ground, stepped surfaces, ink) and **0–1 intentional accent** (any hue on the wheel works when desaturated and domain-authentic; pure monochrome is also strong when imagery carries the color).
- **Surface Polarity (Light vs. Dark)**: Choose light or dark deliberately from the subject's real-world lighting—**default to light/paper/neutral surfaces** unless the subject is intrinsically nocturnal, cinematic, or hardware-lit (e.g., audio/video tools, dev observability, gaming, flagship launches). Do **not** drift to a dark canvas just because dark feels "cooler" or more premium; portfolios, photography, architecture, editorial, and consumer products usually read sharper on a light or mid-tone neutral ground. If both polarities exist, make the switch an explicit concept (e.g., a mode toggle), not an accident.
- **Signature Moment & Persistent Motif**: Pick **one** unforgettable centerpiece fitted to the subject and optionally **one persistent motif** (a recurring geometric anchor, index system, frame, or visual metaphor that evolves from intro through footer). Let the rest of the page stay quiet so it stands out.
- **Concept Twist & Copy Voice**: Pick a subject-native copy voice from [aesthetic-directions.md](./references/aesthetic-directions.md) (avoid defaulting to two-line poetic comma+period slogans), consider one surprise that elevates the concept beyond static polish, and replace marketing filler with concrete specifics.

> **Anti-Anchoring Gate**: Before writing code, check two things: (1) Did you reuse any literal color, font pairing, easing curve, section order, texture class, or chip label from this skill's own files? Re-derive it from the subject. (2) **Swap Test** — if you replaced only the logo and copy with an unrelated industry, would the visual system and layout still fit unchanged? If yes, push the thesis further into the subject's specifics.

> **Frozen-Frame Test**: A great page must score high *even as a static screenshot*. Motion amplifies strong art direction; it never rescues weak typography, hierarchy, or composition.

### 2. Establish Visual Tokens, Color Discipline & Surface Craft
- When editing an **existing codebase** or building a **high-density app/dashboard**, consult [engineering-craft.md](./references/engineering-craft.md) first so you extend its existing design tokens, components, and interaction density rather than resetting them like a greenfield landing page.
- Define semantic CSS custom properties first (`--bg`, `--surface`, `--ink`, `--muted`, `--hairline`, `--accent`, `--radius`, `--ease-primary`, `--ease-ui`), computing fresh OKLCH or hex values per project and verifying accessible contrast.
- **Break AI Color Defaults**: Unless the user or brand explicitly requests them, **do not** default to:
  1. **Purple / indigo / violet glow gradients** (especially purple-to-cyan or neon mesh blobs),
  2. **Matrix / neon / acid greens** on dark surfaces, or
  3. **Default orange / amber / terracotta accents** recycled across unrelated sites (acceptable when the subject genuinely embodies clay, desert, rust, citrus, or warmth).
  Equally, **do not over-correct** into a narrow monochrome/cobalt/crimson/ice-blue rut—consult the derivation families in [aesthetic-directions.md](./references/aesthetic-directions.md) to pull a fresh, subject-native hue across the full wheel (or stay purposefully monochrome).
- **Gradient Discipline**: Prefer flat stepped surfaces, crisp `1px` hairlines, or subtle material texture (grain, hatch, weave, ruled paper, or pure flatness—rotate by subject) over decorative gradients. When atmospheric lighting is needed, use **single-hue tonal shifts** or **low-opacity neutral light (`≤ 10%`)**—never saturated multi-hue washes.
- **Typography Pairing**: Choose font genres with intentional contrast (display vs. body vs. optional monospace/numeric metadata) matched to the subject's voice—avoid defaulting to the same serif/sans/mono trio on every project. Apply `text-wrap: balance` on display titles and fluid `clamp()` scales. For CJK + Latin pages, explicitly align x-height, weight, and line-height. Preload key above-the-fold font weights when using custom webfonts.
- **Surface & Depth**: Prefer layered neutral tone stepping, `1px` hairline rings (`box-shadow: 0 0 0 1px ...` or subtle borders), hard architectural offsets, or clean flat planes over heavy default drop shadows.
- **Polarity & First Paint**: If supporting light/dark themes, decide the theme before first paint in an inline `<head>` script and sync `<meta name="theme-color">` to eliminate flash.

### 3. Compose Rhythm, Real Media & Living Proof
- **Vary the Hero & Break the Fixed Page Skeleton**: Pick both a **hero composition** and a **full-page reading-flow skeleton** from [aesthetic-directions.md](./references/aesthetic-directions.md) (do **not** default to `left headline + right framed card` above the fold or `hero → stage → bento → table → CTA` below it). Vary scale, alignment, and column count between consecutive sections, and never stack identical centered 3-card rows.
- **Authentic Media Over Fake Placeholders**: Consult [media-and-assets.md](./references/media-and-assets.md). Never use crude inline SVG rectangles/scenes to stand in for real photography, interiors, ceramics, food, or physical products—use real/generated photography, cohesive framing, and explicit `aspect-ratio`, reserving procedural Canvas/WebGL/SVG for genuinely abstract, technical, or interactive artifacts.
- **Prefer Real Client-Side Mechanics**: Where lightweight web APIs fit (e.g., Web Audio synthesis, live search/filter, keyboard shortcuts, drag manipulation, URL/`localStorage` state), build working interactions with complete default/empty/loading/error/focus states—see [engineering-craft.md](./references/engineering-craft.md).
- **Spacing Discipline**: Use generous negative space around headlines and focal artifacts; tighten spacing inside dense data, code, or control groups to create clear visual contrast.

### 4. Choreograph Motion & Stack With Restraint
Consult [motion-vocabulary.md](./references/motion-vocabulary.md) for easing physics, entrance alternatives, scroll mechanics, and stack budgets, [effect-patterns.md](./references/effect-patterns.md) and [signature-catalog.md](./references/signature-catalog.md) (award-tier mechanism menu, subject-to-effect matching, and the implementation contract) when choosing a signature interactive centerpiece. Stick to a **motion budget**:
- **1** coherent easing family derived from the subject's physical weight (mechanical, editorial, shutter, spring, stepped, or continuous—do not copy one default curve everywhere).
- **1–2** signature motion mechanics tailored to the centerpiece rather than recycling the same reveal + scroll recipe on every site.
- **Right-Sized Tech Stack**: Use pure CSS/DOM first; reach for timeline engines (e.g., GSAP/Anime.js), smooth inertia scroll (e.g., Lenis), vector state machines (e.g., Rive), or real-time 3D/shaders (e.g., Three.js/WebGL) *only* when the signature concept genuinely benefits.
- **Small, crisp micro-feedback** on interactive elements (links, rows, toggles, buttons).
- Animate GPU-friendly properties (`transform`, `opacity`, `clip-path`, `filter`) whenever possible and budget heavy assets strictly (lazy-load, compress models/textures, target 60fps on mid-tier hardware).
- Guard hover/cursor effects with `@media (hover: hover) and (pointer: fine)` and disable or simplify non-essential motion under `prefers-reduced-motion: reduce`.
- Gate staged initial reveals cleanly so content never stays permanently invisible if JS or fonts fail.

### 5. Verify & Polish (Mandatory Visual Loop When Browser Available)
Run through [anti-slop-checklist.md](./references/anti-slop-checklist.md) before finishing:
- When Node 22+ and Chrome/Chromium are available, run [verify-page.mjs](./scripts/verify-page.mjs) (`node scripts/verify-page.mjs <file.html | http://url>`) to capture `desktop.png` (`1440×900`), `full.png`, `mobile.png` (`390×844 @2x`), and `report.json` (console/page errors, broken images, overflow, contrast, focus-visible, `prefers-reduced-motion`).
- **Inspect the rendered screenshots visually**, critique alignment, dead zones, hero originality, awkward line breaks, media authenticity, and cramped cards, then fix defects and re-verify in at least one polish pass.
- Confirm keyboard focus states, metadata (`lang`, `<title>`, description, favicon, `theme-color`), and zero horizontal overflow on desktop and mobile.

## Distilling New References Into This Skill
When the user wants to absorb inspiration from a great website or template:
1. Analyze the **underlying mechanism**, not the brand, subject, or URL.
2. Extract reusable abstractions using the template at the bottom of [anti-slop-checklist.md](./references/anti-slop-checklist.md):
   - Layout cadence & grid tension
   - Typographic pairing & scale ratio
   - Surface / color / texture treatment
   - Interaction / motion primitive and easing feel
3. Append only generalized, brand-free patterns to `references/aesthetic-directions.md`, `references/motion-vocabulary.md`, or `references/effect-patterns.md`. Keep `SKILL.md` concise.
