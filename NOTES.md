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
