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

Build web pages that balance **aesthetic authority** (sharp point of view, typography, color & temperature discipline, negative space, strong frozen frames) with **genuine creative originality** (unexpected spatial paradigms, tactile physics, optical/3D rendering, and playable craft)—never sacrificing taste for gimmicks, and never letting restraint flatten a page into a dry vertical brochure.

## Wish-Driven Mode (Short / Vague Prompts)
Users often give a single-sentence wish (e.g., "make a personal portfolio", "build a cool product homepage", "帮我做个有创意的落地页") without design jargon. **Own the creative direction yourself**:
1. **Do not stall with a questionnaire** and **do not fall back to a generic template** just because the prompt is brief.
2. **Honor explicit user constraints first (Never roll against the user)**: If the user states polarity (`纯白` / `light` / `dark`), geometry (`圆润` / `不要直角` / `rounded` / `pill` / `sharp`), or a visual reference (e.g., `Awwwards Market`, `New API / Semi Design`, `Linear`, `Stripe`), **do not let random rolling override them**—either skip random rolling and design directly to those constraints, or lock them via `--pin` / `--light` / `--radius` (e.g., `--pin archetype=curated-market,palette=pure-white-studio,geometry=soft-rounded --light`) and drop any rolled axis that clashes with the reference.
3. **Roll ONE primary direction and commit (for open-ended wishes).** The design space spans **14 independent axes** (archetype, spatial paradigm, color strategy, palette materiality/temperature, type voice, hero, page skeleton, effect, motion physics, copy voice, surface, geometry/elevation, grid, concept twist) in [combo-axes.json](./references/combo-axes.json). When Node is available, classify the wish into 1–3 subject tags (`--list-tags`), run `node scripts/roll-direction.mjs --subject "<the user's wish>" --tags <t1,t2> --count 1` (plus any user `--pin` / `--light` / `--radius` locks), **prune/adjust any rolled axis that breaks stylistic unity** (never force an awkward hybrid like a vertical colophon onto a SaaS market), and commit. Without Node, read the JSON and deliberately pick to match the subject and user constraints.
4. **Derive everything fresh from the subject alone** — never lift literal hex codes, font names, easing curves, section chains, or textures from `references/`. Silently invent concrete **polarity**, **temperature-matched palette values** (pure white, cool neutral, stone, mineral tint, dark, or bold flat color-block—do not auto-default to cream/beige or sharp `#0a0a0a` boxes), **specific type pairing**, **concentric radius/elevation scale**, **motion timings**, and **one signature centerpiece**.
5. Briefly state your chosen creative direction in **3–4 plain lines** (no heavy jargon), then **immediately build it**.
6. At the end of your reply, offer **3–4 ultra-short steering chips** tailored dynamically to *this* page's subject and creative trade-offs (varying tone, polarity, interactivity, density, or narrative angle — never repeat a canned list of labels).

## Existing-Project Redesign Mode (Overhauling an Existing Page)
When the user drops an existing repository and asks to beautify, upgrade, or redesign its homepage (even with a vague one-liner):
1. **Preserve function, not mediocre design**: Audit the stack, routes/links/CTAs, auth/API/data bindings, i18n keys, and real brand assets first—never break working logic, navigation, or inner pages. Unless the user explicitly asks for a light polish ("微调/别大改"), **commit to a bold visual & structural overhaul** rather than timid padding tweaks.
2. **Capture Before & Diagnose**: When a dev server + browser are available, capture a **Before** screenshot via `scripts/verify-page.mjs`, note the 3–4 biggest visual/UX bottlenecks, and state your overhaul plan in 3–4 plain lines.
3. **Roll Boldly, Pin Hard Constraints & User Preferences**: Run `roll-direction.mjs --count 1` to escape the old page's layout and habits—use `--pin`, `--light`, or `--radius` for non-negotiable brand locks *and* any explicit user requests (such as pure-white ground or rounded geometry), letting `paradigm`, `hero`, `skeleton`, `type`, and `effect` transform boldly. Scope new styles cleanly to the page (or upgrade shared tokens deliberately without breaking inner routes).
4. **Verify Build + Before/After**: Run the project's build/typecheck plus `verify-page.mjs` on the live dev server, confirm zero console/runtime errors, and finish with 3–4 dynamic steering chips (including both bolder and calmer pivots).

### Translating Plain-Language Feedback
| User Says | Design & Motion Adjustment |
| :--- | :--- |
| "再高级点" / "more refined" | Increase negative space, tighten display tracking, step back to monochrome or 1 restrained accent + `1px` hairlines, replace heavy shadows with surface tone stepping, calm secondary motion. |
| "再炫酷点" / "cooler / bolder" | Upgrade the single signature centerpiece (choose a modality that fits the subject—rendering field, interactive stage, kinetic type, spatial lens, or dual-mode toggle) using high-contrast tonal lighting—never by adding purple or neon gradients. |
| "别太花哨" / "too busy" | Strip competing animations to 1 focal interaction + crisp micro-feedback; unify to one easing family and fewer accent hues. |
| "颜色太土 / 太像 AI / 换个配色" / "fix the colors" | Reset to a crisp subject-native foundation (pure white, cool slate/mist, deep charcoal, or bold flat duotone) with 0–1 intentional hue; drop unrequested multi-hue glows, acid neon, or warm-beige/rust defaults. |
| "有温度 / 好玩点" / "playful" | Soften geometry, add tactile press offsets, gentle spring physics, one playable widget, and clear mineral/pastel color contrast—without defaulting to beige cream or loud primary yellow-orange. |
| "换个完全不同的风格" / "try a new vibe" | Commit to a *different* archetype from [aesthetic-directions.md](./references/aesthetic-directions.md) (change polarity, hue family, font genre, easing physics, and full-page skeleton—not just the accent color). |
| "太黑了 / 换个亮一点的" / "too dark" | Flip the surface polarity to a light subject-native ground with dark ink, keep the same material family and accent discipline, and re-balance hairline and shadow contrast for the light ground. |

## Workflow

### 1. Define a Design Thesis (Before Writing Code)
Answer these **six** points briefly before scaffolding layout:
- **Subject & Tone**: What is the page really about, and what mood fits it? Name concrete physical or cultural touchstones from that domain rather than abstract adjectives.
- **Primary Archetype**: Choose **one** dominant direction from [aesthetic-directions.md](./references/aesthetic-directions.md). At most borrow one secondary accent—never mix three or more aesthetics.
- **Color Strategy & Palette Intent**: Pick a color architecture from `combo-axes.json` (`restrained-neutral`, `flat-color-blocks`, `alternating-polarity`, `duotone-contrast`, `monochrome-imagery-led`, or `tinted-monochromatic`). Derive hues from the subject across the *entire* color wheel—cool whites, mist greys, blues, greens, slates, plum, or crisp flat chromatic blocks. Reserve cream/beige grounds strictly for explicit print, archival, or heritage subjects.
- **Surface Polarity (Light vs. Dark)**: Choose light or dark deliberately from the subject's real-world lighting—**default to light neutral surfaces** (pure white, cool mist, silver-grey, or mineral tint—**not** automatic warm beige) unless the subject is intrinsically nocturnal, cinematic, or hardware-lit (e.g., audio/video tools, dev observability, gaming, flagship launches). If both polarities exist, alternate them boldly by chapter or expose an explicit mode toggle.
- **Signature Moment & Persistent Motif**: Pick **one** unforgettable centerpiece fitted to the subject and optionally **one persistent motif** (a recurring geometric anchor, index system, frame, or visual metaphor that evolves from intro through footer). Let the rest of the page stay quiet so it stands out.
- **Concept Twist & Copy Voice**: Pick a subject-native copy voice from [aesthetic-directions.md](./references/aesthetic-directions.md) (avoid defaulting to two-line poetic comma+period slogans), consider one surprise that elevates the concept beyond static polish, and replace marketing filler with concrete specifics.

> **Anti-Anchoring Gate**: Before writing code, check two things: (1) Did you reuse any literal color, font pairing, easing curve, section order, texture class, or chip label from this skill's own files? Re-derive it from the subject. (2) **Swap Test** — if you replaced only the logo and copy with an unrelated industry, would the visual system and layout still fit unchanged? If yes, push the thesis further into the subject's specifics.

> **Frozen-Frame Test**: A great page must score high *even as a static screenshot*. Motion amplifies strong art direction; it never rescues weak typography, hierarchy, or composition.

### 2. Establish Visual Tokens, Color Discipline & Surface Craft
- When editing an **existing codebase** or building a **high-density app/dashboard**, consult [engineering-craft.md](./references/engineering-craft.md) first so you extend its existing design tokens, components, and interaction density rather than resetting them like a greenfield landing page.
- Define semantic CSS custom properties first (`--bg`, `--surface`, `--ink`, `--muted`, `--hairline`, `--accent`, `--radius`, `--ease-primary`, `--ease-ui`), computing fresh OKLCH or hex values per project and verifying accessible contrast.
- **Break Color Clichés (Without Warm-Beige Collapse)**: Avoid purple/cyan glow gradients, neon-on-black terminal clichés, and unmotivated warm-orange or cream-parchment defaults. Equally, do not collapse every site into beige serif editorial with `1px` rules—rotate freely across pure white, cool greys, mineral blues/greens, deep darks, and flat chromatic color-blocking (see [aesthetic-directions.md](./references/aesthetic-directions.md)).
- **Gradient Discipline**: Prefer flat stepped surfaces, crisp `1px` hairlines, full-bleed solid color bands, or subtle material texture (grain, hatch, weave, ruled grid, or pure flatness—rotate by subject) over decorative gradients. When atmospheric lighting is needed, use **single-hue tonal shifts** or **low-opacity neutral light (`≤ 10%`)**—never saturated multi-hue washes.
- **Typography Pairing**: Choose font genres with intentional contrast (display vs. body vs. optional monospace/numeric metadata) matched to the subject's voice—avoid defaulting to the same serif/sans/mono trio on every project. Apply `text-wrap: balance` on display titles and fluid `clamp()` scales. For CJK + Latin pages, explicitly align x-height, weight, and line-height. Preload key above-the-fold font weights when using custom webfonts.
- **Surface, Geometry & Depth**: Choose geometry deliberately from the `geometry` axis—either crisp sharp corners (`0–4px`) with `1px` architectural rules *or* generous concentric radii (`16–24px` outer cards, `12px` inner media, `9999px` pill controls) paired with light neutral borders (`#ededed`-range) and subtle two-layer ambient elevation (`1px` contact + soft diffused shadow). Never force heavy `#0a0a0a` wireframe boxes onto rounded product/SaaS showcases, and avoid oversized muddy drop shadows.
- **Polarity & First Paint**: If supporting light/dark themes, decide the theme before first paint in an inline `<head>` script and sync `<meta name="theme-color">` to eliminate flash.

### 3. Compose Rhythm, Real Media & Living Proof
- **Vary the Hero, Paradigm & Page Skeleton**: Pick a **spatial paradigm** from [creative-paradigms.md](./references/creative-paradigms.md) (15 non-brochure forms: tactile hardware, windowed workspace, pannable canvas, physics stage, scroll cinema, East-Asian vertical, split dual-world, horizontal exhibition, 3D diorama, interactive book, command palette, living archive, node constellation, kinetic poster, or light-table desk) or a classic high-craft editorial/market cadence (`classic-editorial-scroll` / `market-showcase`) when the product genuinely calls for scannable browsing. Never default to `left headline + right framed card` above the fold or `hero → stage → bento → table → CTA` below it, and avoid generic 3-column "icon + title + 2-line blurb" marketing cards (clean 3-column grids are fine for authentic media-first catalogs and curated marketplaces).
- **Authentic Media Over Fake Placeholders**: Consult [media-and-assets.md](./references/media-and-assets.md). Never use crude inline SVG rectangles/scenes to stand in for real photography, interiors, ceramics, food, or physical products—use real/generated photography, cohesive framing, and explicit `aspect-ratio`, reserving procedural Canvas/WebGL/SVG for genuinely abstract, technical, or interactive artifacts.
- **Prefer Real Client-Side Mechanics**: Where lightweight web APIs fit (e.g., Web Audio synthesis, live search/filter, keyboard shortcuts, drag manipulation, URL/`localStorage` state), build working interactions with complete default/empty/loading/error/focus states—see [engineering-craft.md](./references/engineering-craft.md).
- **Spacing Discipline**: Use generous negative space around headlines and focal artifacts; tighten spacing inside dense data, code, or control groups to create clear visual contrast.

### 4. Choreograph Motion & Stack With Restraint
Consult [motion-vocabulary.md](./references/motion-vocabulary.md) for easing physics, entrance alternatives, scroll mechanics, and stack budgets, [effect-patterns.md](./references/effect-patterns.md), [signature-catalog.md](./references/signature-catalog.md), and [creative-craft-recipes.md](./references/creative-craft-recipes.md) (SVG optical filters, lightweight WebGL/3D, 2D physics, Web Audio micro-sound, playable micro-toys) when choosing and building the signature interactive centerpiece. Stick to a **motion budget**:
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
