# Bezel — Design System

Dense B2B operations UI. Dark-first. React + TypeScript + plain CSS custom
properties. The token layer is the API.

**Concept.** A bezel is the machined frame around an instrument. The system is
built on that image: warm graphite metal, engraved labels, recessed input
wells, one signal-orange indicator. Every decision below derives from it.

---

## 1. Token plan (Step A, as approved)

### Palette

Source of truth is OKLCH, written natively in `src/tokens/tokens.css`.
Internal tool, modern browsers — no hex fallback tier.

| Anchor | Value | Role |
|---|---|---|
| `graphite-925` | `oklch(0.17 0.005 75)` | Dark page background |
| `graphite-100` | `oklch(0.945 0.004 82)` | Dark text-high; light surfaces derive nearby |
| `signal-500` | `oklch(0.68 0.17 45)` | The accent — primary action, active state, focus, selection. Nothing else. |
| `ok-500` | `oklch(0.70 0.13 155)` | Success |
| `caution-500` | `oklch(0.80 0.13 90)` | Warning — yellow, because orange is spent on the accent |
| `fault-500` | `oklch(0.64 0.19 25)` | Danger — crimson, hue 25, clearly apart from signal at 45 |

- **Neutral ramp:** 16-step graphite, constant warm cast (hue 75–85, chroma
  0.003–0.006), dark end densified. Anodized metal, not slate.
- **Dark ladder:** page `0.17` → raised `0.215` → overlay `0.26`. **Inputs sit
  below their surface** (`0.145`) — recessed wells.
- **No info-blue.** Informational is neutral. Four semantic hues total.
- **Statuses render as lamps:** square 2px-radius dot + label + low-alpha
  tint. Never a bare colored pill; text always carries the meaning.
- **Light theme** is a semantic remap under `[data-bz-theme="light"]` — warm
  paper, same hue cast, wells still recessed.

### Type

**IBM Plex Sans + IBM Plex Mono** (self-hosted via `@fontsource`, all subsets
— diacritics are a requirement). Chosen because they share one skeleton, and
this system puts mono everywhere data lives: numeric columns, IDs,
timestamps, code. Weights **400 / 500 / 600** only.

| Role | Size/line | Notes |
|---|---|---|
| micro | 11/16 · 500 | ALL-CAPS, +0.06em — the "engraving": column headers, group labels, KeyValue keys |
| caption | 12/16 · 400 | Secondary text, help text; also the mono size inside body-sized contexts |
| body | 13/20 · 400 | Default. Emphasis is weight 500, never a size |
| title | 16/24 · 600 | −0.01em — panel titles |
| heading | 20/28 · 600 | −0.015em — page titles |
| display | 24/32 · 600 | −0.02em, set in mono — large metrics |

Mono sits one step down from its sans context (it runs optically larger).
`font-variant-numeric: tabular-nums` is global.

### Layout

- **Space: six steps** — 4, 8, 12, 16, 24, 32. No 2px, no 48.
- **Controls:** sm 28px / md 32px. Rows 36px, dense 28px. Only Table has a
  dense variant; there is no global density switch.
- **Radius: two values** — 4px controls, 6px containers (`full` for
  Avatar/Switch only).
- **Motion:** two durations (120ms out / 180ms in), one curve
  `cubic-bezier(0.2, 0, 0, 1)`. Reduced motion collapses to near-instant.
- Forms: single column, label above (survives long translations), measure
  capped at `--bz-measure-form` (560px).

### Signature — the bezel edge

> Raised catches light; recessed holds shadow. One physical rule.

```css
/* raised (Panel, secondary Button, overlay tier) */
border: 1px solid var(--bz-border-subtle);
box-shadow: inset 0 1px 0 var(--bz-edge-highlight);

/* recessed (Input, Select, toggles-off, EmptyState glyph, wells) */
background: var(--bz-surface-well);
box-shadow: var(--bz-shadow-well);   /* inset 0 1px 2px shade */
```

Drop shadows exist **only** on the overlay tier (Dialog, Toast, Tooltip) and
are always two layers: tight ambient + soft diffuse (`--bz-shadow-overlay`).

Focus is one recipe everywhere: `2px solid var(--bz-focus)`, offset 1px.

---

## 2. Self-critique (Step B, as approved)

What a generic pass at this brief produces vs. what shipped:

| Dimension | Generic | Bezel | Cost |
|---|---|---|---|
| Neutral cast | Cool slate | Warm graphite (hue 75) | Clashes mildly with cool-toned neighboring tools |
| Accent | Blue/indigo | Signal orange 45° | Warning forced to yellow, danger to crimson; primary buttons take dark text (white fails AA on this orange) |
| Status set | + info-blue | Info deleted | A blue "FYI" badge is not available; use neutral |
| Typeface | Inter / Geist / Space Grotesk | Plex pair | Honest cost: Plex is a known quantity and can't carry personality alone — identity comes from usage (mono density, engraved caps) |
| Elevation | shadow-sm/md/lg ladder | Bezel edge; shadows overlay-only | Cards can't "float"; hierarchy must come from border weight and spacing |
| Badges | Pills | Square lamps | More austere |
| Base size | 14–16px | 13px | Must hold AA everywhere — verified by script |
| Spacing | 8–12 steps | 6 steps | Sometimes you want 20px. You can't have it |

Verified against both failure modes: not glass-and-gradient, and not
cream-serif-terracotta or black-and-acid-green. The gestalt — warm metal,
engraved caps, recessed wells, one orange lamp — does not fall out of a
different brief.

**Found during build (Step E and testing):**
- Dark fault text was 4.39:1 — below AA. `fault-500` raised to L 0.64; the
  danger button hover consequently **darkens** (`fault-700`), because
  lightening the fill would break the white label.
- The global `* { margin: 0 }` reset removed the UA's `dialog { margin: auto }`
  centering — restored in `dialog.css`.
- Toggles stretched full-width as flex children (a click in empty space
  flipped a Switch). Toggles now `align-self: flex-start`.
- **Removed one thing:** active nav item had both the 2px accent bar and an
  accent-tint background — the same word twice. The tint is gone.

---

## 2b. v2 additions (2026-07-21, user-directed)

Scope grew deliberately from "one ops screen" to "a kit for many products".
21 new components, same doctrine:

- **Overlay:** Popover, Menu, Drawer, CommandPalette (⌘K, `useCommandK`)
- **Forms:** Textarea, Combobox, DateField (native on purpose), Slider,
  FileDrop, Tag
- **Navigation:** Tabs, SegmentedControl, Breadcrumbs, Pagination,
  Accordion, Stepper
- **Data/feedback:** KpiTile, Sparkline, ProgressBar, Kbd, Spinner

### Data-viz tokens (`--bz-viz-*`)

Categorical palette: **four slots, fixed order** (blue → violet → teal →
magenta), stepped per theme and **validated by script** for CVD
separation, normal-vision separation, lightness band, chroma floor, and
contrast on the actual Bezel surfaces — both modes pass every check with
no waivers. Five or more series folds to "Other" or facets; that is a cap,
not a limitation to engineer around. Statuses and the accent are reserved
and never appear as series colors. `--bz-viz-pos/neg` are the only delta
colors; `--bz-viz-seq-lo/hi` are the sequential-blue ramp ends.

Mechanism note: adjacent slots alternate light/dark (ΔL ≥ 0.12) because
lightness is the channel that survives color-vision deficiency — hue
alone is not a safety mechanism.

One documented deviation from the generic viz guidance: KPI values are
set in **Plex Mono** (the guidance prefers proportional sans at display
sizes). Numbers-are-mono is Bezel's identity; the slightly loose digit
spacing is the accepted cost.

## 2c. v3 (2026-07-21): package, charts, docs

- **npm package `bezel-ui`** — library build (`npm run build:lib`):
  one ES module, one CSS (`bezel-ui/styles.css`), rolled-up types.
  React is a peer; fonts are the consumer's install. Only the semantic
  API is exported — primitives stay internal.
- **BarChart + LineChart** — own SVG, zero dependencies, the system's
  mark contract baked in (≤24px columns, 4px rounded caps square at the
  baseline, 2px lines, surface-ringed markers, hairline solid grid,
  hover tooltips, legend at ≥2 series, series hard-capped at four).
- **MultiSelect, DateRangeField, TreeView** — forms and hierarchy fill-ins.
- **`#/docs`** — the live reference, written in Bezel itself: foundations
  plus every component with its "when not to use" line. Ships in the same
  build; no second toolchain.

## 3. Rules for contributors

1. **Components consume semantic tokens only.** If you type `--bz-graphite-*`
   or a literal color/size in a component, stop: the semantic set is missing
   a token. Raise that; don't work around it.
2. **The accent means action or active. Nothing else.** No orange icons,
   headings, borders, or "brand moments". If more than ~5% of a screen is
   orange, something is misusing it.
3. **Raised catches light, recessed holds shadow.** New surfaces must pick
   one and use the standard recipe. Drop shadows only on the overlay tier,
   always two layers.
4. **No new grays, no new sizes, no new radii.** Six spacing steps, six type
   sizes, three weights, two radii, two durations. A new value needs a
   design review, not a PR comment.
5. **Numbers are mono and tabular.** Any column of figures, ID, timestamp,
   or metric is `--bz-font-mono`, one type step down from its context,
   right-aligned when compared vertically.
6. **Engraved caps** (micro/500/+0.06em/uppercase) are for labels-of-things:
   column headers, group labels, KeyValue keys. Never running text.
7. **Statuses are lamps** — dot + label + tint. Text must carry the meaning
   with color removed. There are four tones; "info" is neutral.
8. **Every interactive element defines** hover, active, focus-visible,
   disabled, and (where async) loading — width-stable, no layout shift.
   Reserve space for validation lines (`FormField` does this for you).
9. **Dark first.** Design and verify in dark, then check the light remap.
   Any new color pair goes into `scripts/contrast.mjs` before it ships
   (`npm run check:contrast` — CI-fails below AA).
10. **Additions to v1 scope** (combobox, textarea, date picker, banner…)
    get raised and designed, not improvised from primitives.

## 4. Repository map

```
src/tokens/tokens.css    primitives + semantic tiers, dark default + light remap
src/tokens/tokens.ts     typed mirror of the semantic tier (bz() helper)
src/styles/base.css      reset, global type, focus recipe, reduced-motion
src/components/*         one component per file, one css file per component
src/demo/                Bezel Ops — the proof screen (a consumer, not the system)
scripts/contrast.mjs     WCAG AA gate for every meaningful color pair
```
