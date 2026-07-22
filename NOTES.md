# NOTES — directions tried and rejected

Running log so we don't circle. Newest at the bottom.

- **Cool slate neutrals** — rejected before build: it's the default dark
  dashboard look. Warm graphite (hue 75–85) chosen to read as anodized
  metal and match the "bezel" concept.
- **Blue/indigo accent** — rejected: default for the category. Signal
  orange (hue 45) adopted; consequences accepted: warning=yellow,
  danger=crimson, dark text on primary buttons.
- **Info-blue status** — deliberately deleted, not deferred. Informational
  content uses the neutral lamp. Revisit only with a concrete case that
  neutral demonstrably fails.
- **White text on danger buttons at fault-500** — fails AA (~3.2:1).
  Danger fill is fault-600 with white text; hover darkens to fault-700
  instead of lightening. Asymmetric with primary (which lightens) — accepted.
- **fault-500 at L 0.62** — 4.39:1 on raised dark surface, just under AA.
  Raised to L 0.64 (4.5+). Caught by scripts/contrast.mjs.
- **Custom Select listbox** — rejected for v1: native <select> keeps OS
  keyboard/SR behavior. Styling the closed control is enough for now.
- **Custom focus-trap Dialog** — rejected: native <dialog>.showModal()
  provides trap/Esc/inert/top-layer. Note: global `* {margin:0}` reset
  breaks UA centering — dialog.css restores `margin:auto`.
- **Toggles as plain flex children** — they stretched full width; clicking
  empty space flipped a Switch (found in browser testing). Toggles now
  `align-self: flex-start` in the system CSS.
- **"Save changes" as a primary button** — rejected: one primary per view,
  and the page's primary action is "New run" in the header. Save is
  secondary. If a real settings *page* exists later, Save is its primary.
- **Nav active tint + bar (Step E removal)** — the active nav item said
  "here" twice (accent bar and accent tint). Tint removed; bar stays.
  Same duplication was deliberately KEPT on table rows: selection there is
  a checkbox state, the tint is the row surface, and the bar marks the
  active record — three different words, not one word twice.
- **Chromium quirk observed, not fixed:** toggling `color-scheme`
  (theme switch) can reset the main scroll position. Cosmetic in the demo;
  investigate only if the host app keeps long scroll state across theme
  changes.

## v2 (2026-07-21, user-directed expansion)

- **First viz palette attempt FAILED validation** — teal↔magenta ΔE 2.3
  under deutan simulation, violet↔magenta 11.7 normal-vision. Root cause:
  relying on hue to separate adjacent slots. Fix: alternate lightness
  (ΔL ≥ 0.12 between neighbors); both modes then pass every check.
  Lesson recorded: hue is not a CVD-safety mechanism, lightness is.
- **Six categorical slots** — rejected; all-pairs validation caps at
  four anyway (scatter/choropleth cases), and four matches "restriction
  over options". Slot 5 is named "Other".
- **KPI values in proportional sans** (generic viz guidance) — rejected
  in favor of Plex Mono: numbers-are-mono is the system's identity.
- **Custom calendar popover for DateField** — deferred to v3; native
  date input wins on keyboard/locale/SR today.
- **Height animation on Accordion** — rejected; animating auto-height is
  jank dressed as polish. Chevron turns, content appears.
- **Primary button inside Drawer/Dialog footers** — allowed: overlays are
  their own view layer, so "one primary per view" holds per layer.
- **Infinite scroll for the table** — rejected permanently for data
  tables; operators need stable positions. Pagination only.
- **Popover viewport flipping** — deferred; four fixed placements in v2.
  Revisit only with a real clipping case in a consumer app.

## v3 (2026-07-21, packaging + charts + docs)

- **Hidden toggle inputs positioned against the page** — the docs page
  surfaced it: `.bz-check__input`/`.bz-radio__input` are absolute and had
  no positioned ancestor, so deep-in-page toggles inflated the document
  scroll area. Labels are now `position: relative`. A component is not
  done until it has lived low on a long page.
- **Charts as a dependency (recharts & co.)** — rejected: the mark
  contract (24px caps, rounded data-ends, surface gaps/rings, token
  colors) is most of a chart lib's surface anyway; own SVG keeps the
  bundle at zero added deps.
- **Series cap enforcement** — charts `console.warn` and slice past four
  series rather than throwing: a dashboard that renders slightly wrong
  beats one that white-screens on a data change.
- **Docs as a separate site/tool (Storybook)** — rejected for now: a
  second toolchain to maintain; the `#/docs` page ships in the same
  build and is written in the system itself (dogfooding).
- **Fonts bundled in the npm package** — rejected: fonts are the
  consumer's install (subsets, weights, licensing stay in their hands).
  README shows the four imports.

## v2 depth (brand tier, density, second theme, doc voice)

- **Where to put the brand knobs** — chose a tier between primitives and
  semantics rather than letting themes redefine the primitive ramps.
  Primitives stay shared and un-consumed; a theme overrides `--bz-brand-*`
  and the semantic map re-resolves. Cost is 16 neutral aliases + 4 accent
  aliases per theme, which is the real price of neutral-cast theming.
- **Accent tints as literals vs. color-mix** — switched to
  `color-mix(in oklab, var(--bz-brand-accent) N%, transparent)` so tints
  track the accent. Verified the default values are unchanged.
- **Blue/indigo accent for Slate** — rejected. A dark accent needs one
  lightness for the fill (with white text) and a lighter one for accent
  *text* on a dark surface, which the semantic map does not separate
  (accent and text-accent share a step in dark mode). Picked a light,
  saturated teal instead, which behaves like signal orange: dark text on
  the fill, legible as text on dark. This is a real limit of the current
  semantic map, recorded rather than papered over.
- **Border-weight theming** — deferred. Section 4 lists it, but every
  component hardcodes `border: 1px`; migrating them to a token belongs in
  the component pass. A half-migration would be worse than none. The edge
  highlight is already themeable (`--bz-edge-highlight: transparent`).
- **A second full primitive ramp with no consumer** — not added. Slate's
  slate/teal ramps ship only because Slate uses them. Pre-built scaffolding
  with no consumer is the "generated" tell this phase is trying to remove.
- **Density remapping the space scale** — rejected. Density remaps control
  and row heights only; remapping `--bz-space-*` would change the spacing
  rhythm, so a compact table and a comfortable form would fall off the same
  baseline. Padding-level density waits for the component pass.
- **The "billionaire" README and doctrine voice** — removed (archived as
  `README-marketing.md`). README/DESIGN are now plain maintainer voice.
  The per-component "when not to use" doc-comments are still in the older
  performance register; rewriting those is remaining work, not done here.
