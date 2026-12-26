# Aesthetic Directions & Token Systems

These are examples for open design questions. Use the parts that fit the brief; subject labels indicate possible uses, not prescriptions. A reference or existing system can supply the entire direction.

## Core Archetypes

### 1. Editorial / Print-Inspired Precision
Best for essays, documentation-first products, indie software, independent publishing, journalism.
- **Palette**: A paper-like ground and contrasting ink, with color drawn from the publication or illustrations.
- **Typography**: Optical editorial serif display + readable grotesque or humanist body + optional monospace for metrics, shortcuts, and metadata.
- **Surface**: Pure flat planes or subtle matte grain/baseline rules; razor-thin `1px` rules separating sections; crisp subtle corners (`4px–12px` or square).
- **Motion**: Deliberate, calm deceleration with zero bounce.

### 2. Technical / Instrument UI
Best for infrastructure, AI tooling, audio/video tools, observability, hardware-adjacent products, scientific tools.
- **Palette**: Distinct surface levels and signal colors that encode instrument state.
- **Typography**: Tight-tracked neo-grotesque or technical grotesk headlines + tabular numerals (`font-variant-numeric: tabular-nums`) + sparse coordinate/status metadata.
- **Surface**: Optional faint drafting grid or ruled ticks, subtle inner rim light on raised panels, crisp dividers, live readouts or interactive mini-consoles.
- **Motion**: Mechanical, taut, zero-overshoot transitions with short settle times.

### 3. Gallery / High-Fashion Minimal
Best for creative studios, portfolios, photography, architecture, luxury objects, exhibitions.
- **Palette**: Compare light and dark surrounds with the actual work. Check how each affects its apparent brightness and edges.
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
- **Palette**: Atmospheric fields shaped by lighting, depth, and reflections from the scene.
- **Typography**: High-legibility sans or sculpted serif floating cleanly above atmospheric layers.
- **Surface**: Layered depth via subtle translucency, anti-banding tonal noise, responsive pointer lighting.
- **Motion**: Scroll-scrubbed layer progression, damped pointer tracking, quiet atmospheric drift.

### 6. Tactile / Playful Craft
Best for consumer apps, educational tools, food/lifestyle brands, creative playgrounds, community platforms.
- **Palette**: Curated low-to-mid saturation mineral, coastal, botanical, or studio pigments (sky-slate, sage, soft lilac-grey, cerulean, rose, spruce) anchored by crisp ink on a clean white or softly tinted cool/neutral ground.
- **Typography**: Friendly rounded, quirky humanist, or expressive geometric display paired with comfortable body text.
- **Surface**: Tactile geometry (soft pills, layered cut-out cards, stamped tags, gentle tilt), physical press offsets.
- **Motion**: Lively damped spring physics, magnetic hover hints, satisfying stateful micro-interactions.

### 7. Digital marketplace
When visitors compare products, keep shared attributes aligned. Give the collection a recognizable identity while preserving each product’s own colors. Try a selection or primary action in the product’s brand color and check it against both vivid previews and sparse listings. Maintain non-color cues such as weight or shape. Choose preview sizes and type hierarchy based on what buyers need to compare.

## Color strategies

Use the brief to decide where color belongs. These approaches can overlap:

- **Brand-led**: Carry a recognizable hue through related actions, selected states, or larger surfaces. Compare the actual resting page with brand materials.
- **Content-led**: Let artwork set the mood. Check how the interface reads when the media changes, is still loading, or disappears in compact views.
- **Categorical**: Where users repeatedly distinguish groups, assign consistent colors to meaningful categories with labels or icons. Keep status meanings unambiguous.
- **Atmospheric**: Let color cover enough of the composition to establish the requested mood. Test text and interactive states against the full range of underlying tones.
- **Monochrome**: When the direction calls for it, create distinctions through value, scale, texture, and shape. Preserve color in supplied assets unless the brief calls for recoloring them.

### Checking color in context

- Separate lightness from temperature. A request for a lighter result might concern a specific surface, text contrast, or the whole theme. Keep unrelated choices intact.
- Compare colors at their rendered area, not only as swatches. Check the visibility of text, focus, and selection on the least favorable parts of images and gradients in each supported theme.
- Reuse semantic roles for recurring states. If brand colors lack contrast in a given pairing, adjust placement or the surrounding surface before changing a specified color.

## Opening compositions
If an opening feature helps, choose a composition based on what visitors need to notice first:
- **Panoramic Plate / Full-Bleed Frame**: Full-width photography, film frame, or spatial canvas dominates `75–100%` of the viewport; title and single quiet action anchor an edge, corner, or clean lower band.
- **Monumental Centered Masthead**: Oversized centered or symmetrical display wordmark/statement spanning the viewport width, balanced above a crisp visual artifact or clean scroll entry.
- **Edge-to-Edge 50/50 Split Bleed**: Hard full-height seam dividing a rich edge-bleed photograph/object on one half from generous quiet typography on the other—zero floating inner box card.
- **Typographic Masthead Over Viewport**: Giant condensed/display title stretched across the top edge like a print broadsheet or poster, pushing imagery, index rows, or live artifact neatly across the lower fold.
- **Full-Viewport Interactive Canvas**: Live procedural scene, shader, WebGL artifact, or manipulable stage fills `100svh`; minimal headline, readout, and single trigger float softly in quiet negative space.
- **Index-As-Hero**: Skip the marketing hero entirely—open directly on a clean masthead plus a rich, interactive list/grid of works, issues, specimens, or tracks with instant hover preview.
- **Offset / Asymmetric Vertical Stack**: Narrow editorial column anchored off-center (e.g., left-third or right-third) leaving vast intentional negative space, punctuated by a tall cropped plate or overlapping index strip.

## Copy voice examples
When writing original copy, use the project’s voice and verifiable details:
- **Direct Technical Claim**: Plain, literal engineering statement naming what it actually does, with numbers or constraints inline (no poetic metaphor).
- **Editorial Narrative**: Short declarative sentence or essay title paired with a thoughtful, grounded lead paragraph.
- **Matter-of-Fact Catalog**: Name, place, year, discipline, or collection count—letting the work carry the emotion instead of a slogan.
- **Conversational / Human**: Warm, everyday phrasing spoken by the maker or team, free of hype words and forced symmetry.
- **Data / Benchmark Lead**: One concrete, verifiable figure or before/after delta carrying the focal scale, explained by a single crisp line.
- **Imperative / Utility**: Short verb-led prompt that invites immediate action inside the live tool or playground.

## Full-Page Skeletons & Composition Patterns
Examples of reading orders for different tasks:
- **Index-First Directory**: Compact masthead → sortable or hover-previewed project/catalog index → expandable specimen plates → quiet colophon.
- **Pinned Dual-Pane Monograph**: Sticky interactive artifact/specimen/visual column paired with scrolling narrative chapters → full-bleed interlude → closing note.
- **Exhibition Wall Sequence**: Poised opening plate → alternating wide, narrow, and offset media rhythms with generous silence → metadata/colophon sheet.
- **Interactive Workbench / Spec**: Minimal thesis line → live interactive simulator/stage → focused parameter strip → direct comparison or proof → decisive action.
- **Poster Manifesto & Chapters**: High-contrast typographic statement → rhythmic horizontal pinned or stepped beats → exposed schedule/index → bold closing band.
- **Editorial Broadsheet / Dossier**: Asymmetric newspaper columns → pull-quote or diagram break → annotated notes → footnote CTA.

## Typography and tokens

- Compare the actual CJK and Latin glyphs at the intended size. Check apparent weight, baselines, punctuation, and where long titles wrap after fonts load. Adjust fallback families and line height where the scripts diverge.
- Use tabular numerals for aligned values or changing counters. Check that units and labels stay attached at narrow widths.
- Follow the existing token system. For new systems, extract repeated roles from the design as they emerge. Name distinct roles separately if their values need to diverge across themes or states.
