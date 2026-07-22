# Design decisions

This is the reasoning behind Bezel's choices and the constraints a change is
expected to hold. It is meant for people editing the system, not for marketing.
Directions that were tried and dropped are in [`NOTES.md`](NOTES.md).

## Scope

Bezel targets dense internal tools: tables of records, forms, dashboards,
operations screens. The person using them has several windows open and reads
figures under time pressure for hours at a stretch. That user, not a landing
page, is what the defaults are tuned for — small base size, tight rows, muted
surfaces, numbers that align.

## Token architecture

Three tiers, in `src/tokens/tokens.css`:

1. **Primitives** — raw ramps (`--bz-graphite-*`, `--bz-signal-*`, the status
   hues, and the Slate theme's `--bz-slate-*` / `--bz-teal-*`). Consumed only
   by the tiers below.
2. **Brand** (`--bz-brand-*`) — the knobs a theme sets: which neutral ramp and
   accent the system uses, the typefaces, and the radius scale.
3. **Semantics** (`--bz-surface-*`, `--bz-text-*`, `--bz-border-*`, …) — written
   against the brand tier. The only tokens components read.

The brand tier exists so a theme can change accent, neutral cast, typeface, and
radius without editing components or forking the semantic map. It is not
speculative generality: it is what made the Slate theme possible without
touching a single component file. Components that reach past the semantic tier
to a primitive are a bug — the semantic set is missing a token; add it.

## Color

- **OKLCH, no hex fallback.** The audience runs modern browsers, and OKLCH keeps
  lightness perceptually even across a ramp, which matters when a whole UI is
  built from one neutral. Accent tints use `color-mix()` off the accent so
  recoloring the accent recolors selection and focus with it.
- **Warm graphite neutral (default theme).** Hue 75–85, very low chroma. It
  reads as anodized metal rather than the blue-gray that most dark dashboards
  default to. The cost is that it sits slightly warm next to cool-toned
  neighboring tools; accepted.
- **One accent.** Signal orange (hue 45) marks the primary action, the active
  state, focus, and selection, and nothing else. Because it is spent on action,
  warning falls to yellow and danger to crimson, and primary buttons take dark
  text (white fails AA on this orange). If more than a few percent of a screen
  is accent-colored, something is misusing it.
- **No informational blue.** Informational content uses the neutral lamp. Four
  semantic hues total (accent, ok, caution, fault). Status and viz colors are
  system-level and are deliberately not part of the brand tier — a theme changes
  what "primary" looks like, not what "error" looks like.
- **Statuses are lamps**, not filled pills: a square dot, a label, a low-alpha
  tint. The text carries the meaning with color removed.

## Type

- **IBM Plex Sans + Plex Mono.** They share a skeleton, and the system puts mono
  wherever data lives — IDs, durations, timestamps, metrics — so numbers align
  in a column and read as data, not prose. Mono sits one step down from its sans
  context because it runs optically larger. `font-variant-numeric: tabular-nums`
  is global.
- **Six sizes, three weights.** 11 / 12 / 13 / 16 / 20 / 24, weights 400/500/600.
  Emphasis is weight, never an in-between size. A themed brand may swap the UI
  face (Slate uses Inter); the mono face stays Plex, so numerals read the same
  across themes.

## Space, sizing, density

- **Six spacing steps** (4/8/12/16/24/32). The step you occasionally wish for
  (20) doesn't exist; the constraint keeps rhythm consistent across dozens of
  components sharing a screen.
- **Control and row heights are the density axis.** Default controls are 28/32px
  and rows 36/28px because a table needs its header, toolbar, ten rows, and
  pager to clear a 900px viewport without scrolling the chrome.
  `data-bz-density="compact" | "comfortable"` remaps only those heights — not
  type, spacing, or border weight — so a compact grid and a comfortable form
  stay on the same baseline and a screen can mix them.
- **Two radii** (4px control, 6px container), both themeable via the brand tier;
  Slate sharpens them to 2/4.

## Elevation

One physical rule: raised surfaces catch light, recessed surfaces hold shadow.
A raised surface (Panel, secondary Button) carries a 1px border and a 1px inset
top highlight. Inputs sit in recessed wells with an inset shadow. Drop shadows
appear only on the overlay tier (Dialog, Drawer, Toast, Tooltip), always as two
layers. A theme can drop the raised highlight entirely by setting
`--bz-edge-highlight: transparent`.

## Themes

`Graphite` is the default (warm neutral, orange accent, dark-first). `Slate` is
a second theme with deliberately different character — cool neutral cast, teal
accent, Inter for the UI face, sharper radius — set with `data-bz-brand="slate"`
and available in both light and dark because it overrides only the brand tier.
Its palette was validated the same way Graphite's was, by `check:contrast`.

## Accessibility and the component bar

- Every text and meaningful-border color pair holds WCAG AA, enforced by
  `scripts/contrast.mjs` (`npm run check:contrast`), which fails the build below
  threshold. New pairs go in before they ship.
- Interactive components define hover, active, focus-visible, and disabled
  states, plus loading where an action is async, all width-stable so nothing
  shifts. Focus is one recipe everywhere: a 2px accent outline, 1px offset.
- Anything that traps or moves focus (Dialog, Drawer, Menu, CommandPalette) uses
  the platform where it can — native `<dialog>` for the modal surfaces — so trap,
  Esc, and the top layer come from the browser rather than a hand-rolled trap.

## Constraints for changes

1. Components consume semantic tokens only.
2. No new grays, sizes, radii, or durations without a design review — the point
   of the small scales is that they stay small.
3. A new color pair goes into `check:contrast` before it ships.
4. Design and verify in dark first, then check the light remap and the second
   theme.
5. A component that is only a styled `div` belongs as a variant of something
   else, not as its own export.
