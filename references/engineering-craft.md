# Engineering Craft, Real Interactivity & Repo Integration

Visual taste gets you halfway; engineering polish is what makes a page feel shipped by a senior product team. Apply these patterns as neutral craft primitives—they raise execution quality without locking any aesthetic style.

## 1. Modern CSS Engineering Primitives
- **Perceptual Color Derivation (`oklch` & `color-mix`)**: Build surface steps, hairlines, hover states, and translucent scrims dynamically from `--bg` and `--ink` using `color-mix(in srgb, ...)` or `oklch(from ...)` so polarity flips and contrast tuning stay mathematically consistent.
- **Fluid Type & Spacing Scales**: Use `clamp(min, preferred-vw, max)` on display headlines, section gutters, and vertical rhythm so transitions between `390px` mobile, `1024px` tablet, and `1440px+` desktop stay seamless with zero abrupt breakpoints.
- **Container Queries (`@container`)**: Make reusable cards, split stages, and dashboard widgets adapt to their *own* parent slot width rather than assuming full viewport width.
- **Optical Text Wrapping**: Apply `text-wrap: balance` to display headings and short pull-quotes, and `text-wrap: pretty` to body paragraphs to kill awkward single-word orphans (verify CJK punctuation line breaks too). Set body measure thoughtfully (`45–70ch` Latin; `28–42` CJK chars per line).
- **Grid Alignment (`subgrid`)**: Align titles, metadata rows, and footers across neighboring unequal cards without brittle fixed heights.
- **Concentric Geometry & Soft Ambient Elevation**: When using rounded surfaces (curated markets, SaaS, consumer craft), derive nested corner radii mathematically (`R_outer = R_inner + padding`, e.g., `20px` card with `10px` padding wrapping a `10–12px` media plate, plus `9999px` pill filters/buttons) and pair faint light borders (`1px solid rgba(0,0,0,0.06)` / `#ededed`) with subtle two-layer elevation (`1px` tight contact shadow + soft low-opacity ambient shadow) instead of muddy drop shadows or harsh `#0a0a0a` wireframe lines. For pill filter bars, nest `#ffffff` active pills inside a soft `#f6f7f9` capsule tray.
- **Mobile Viewport Integrity**: Prefer `100svh` / `100dvh` over `100vh` for full-height heroes and drawers so mobile browser address bars never clip bottom CTAs; respect `env(safe-area-inset-*)` on sticky bars.
- **Rendering Performance**: Use `content-visibility: auto` (with `contain-intrinsic-size`) for long below-the-fold sections, `@layer` to keep base/component/utility specificity clean, and `aspect-ratio` on media/canvas wrappers to prevent layout shifts.

## 2. Real Interactivity (Prefer Working Mechanics Over Fake Demos)
When a page showcases a tool, instrument, catalog, or workflow, build genuine client-side behavior whenever lightweight web APIs allow:
- **Audio & Media**: Use the Web Audio API (oscillators, filtered noise buffers, subtle gain envelopes, live `AnalyserNode` FFT) when demonstrating sound tools—never fake an audio player with dead animated bars if real playback takes ~40 lines of safe, user-gesture-gated JS.
- **Search, Filter & Sort**: Wire instant keyboard-friendly filtering, live counts (`tabular-nums`), empty-state recovery copy, and clear reset controls. Sync shareable filter/view state to URL query params or `localStorage` where useful.
- **Keyboard Fluency & Direct Manipulation**: Add meaningful shortcuts (`/` or `Cmd/Ctrl+K` for quick jump, `ArrowLeft`/`ArrowRight` for galleries/sliders, `Escape` to close overlays) and show subtle keycap hints. Support pointer capture for drag sliders, deck stacks, and comparison dividers.
- **State Completeness**: Every interactive view should gracefully handle **default, hover, focus-visible, active/pressed, loading, empty, error, and disabled** states—not just the happy screenshot frame.
- **Client-Side Copy & Feedback**: Give instant confirmation for copy-to-clipboard, form submission, filter updates, or theme toggles using crisp inline status feedback (`aria-live="polite"`), never blocking `alert()`.

## 3. Working Inside Existing Repositories & App UIs
This skill is not limited to greenfield single-file landing pages:
- **Audit before editing (Preserve Function, Not Mediocre Visuals)**: When working inside an existing React / Next.js / Vite / Vue / Tailwind / shadcn codebase, read its routes, data bindings, i18n, layout shell, Tailwind/CSS tokens, and shared component primitives first. Keep business logic, routes, and inner pages unbroken (no careless global resets or duplicate heavy libraries), and run the repo's build/typecheck before finishing—but when the user asks to redesign/beautify a homepage, **do not feel trapped by a generic old layout or weak palette**: scope a bold visual overhaul cleanly to the page or deliberately elevate shared tokens.
- **Component & State Discipline**: Keep components focused, typed, and composable; reuse existing headless primitives (e.g., Radix/Base UI/shadcn) for accessible dialogs, tabs, menus, and popovers instead of hand-rolling fragile focus traps.
- **High-Density Application UIs vs. Editorial Landing Pages**: Dashboards, consoles, editors, settings screens, and data tables optimize for **scan speed, alignment, and predictable affordances**—not oversized hero drama or theatrical scroll reveals. Use tighter consistent spacing grids, crisp alignment, clear hierarchy between chrome and content, sticky table headers, sensible truncation (`title` tooltips / wrap rules), and calm transitions (`100–200ms`).

## 4. Data Visualization, Accessibility & Metadata Polish
- **Data Visualizations**: Label axes/units clearly, use direct labeling or interactive crosshair tooltips (never decorative mystery bars), keep SVG `viewBox` responsive, enforce `tabular-nums`, and ensure colorblind-safe contrast or secondary shape/dash encoding rather than color alone.
- **Accessibility Baseline**:
  - Single semantic `<h1>`, logical heading outline, `<main>` / `<nav>` / `<footer>` landmarks, and proper `<button>` vs `<a href>` usage.
  - Visible `:focus-visible` outlines with crisp contrast and offset on every interactive control—never strip focus rings with `outline: none` alone.
  - Explicit accessible names (`aria-label`) for icon-only buttons, `aria-expanded` / `aria-controls` for disclosures, `role="tablist"` keyboard navigation for tabs, and minimum touch target size (`≥ 40–44px` on mobile).
- **Document Finish**: Always include proper `<html lang="...">`, `<title>`, `<meta name="viewport">`, `<meta name="description">`, an inline SVG or real favicon, `<meta name="theme-color">` synced to `--bg`, and clean Open Graph tags (`og:title`, `og:description`) for shareable pages.
