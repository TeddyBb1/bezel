<div align="center">

# B E Z E L

### The design system for people who read numbers for a living.

*Machined, not decorated.*

![tokens](https://img.shields.io/badge/design_tokens-OKLCH-1a1917?style=flat-square&labelColor=e06d2e)
![contrast](https://img.shields.io/badge/WCAG_AA-25%2F25_pass-1a1917?style=flat-square&labelColor=2ea043)
![typescript](https://img.shields.io/badge/TypeScript-strict-1a1917?style=flat-square&labelColor=555)
![css](https://img.shields.io/badge/CSS--in--JS-none-1a1917?style=flat-square&labelColor=555)
![accent](https://img.shields.io/badge/accents_per_screen-one-1a1917?style=flat-square&labelColor=e06d2e)

<br/>

![Bezel in motion](docs/media/bezel-demo.gif)

</div>

---

**Old money doesn't shout.** No gradients. No glassmorphism. No floating
cards begging for attention. Bezel is built the way a Swiss instrument is
built: warm graphite, engraved labels, recessed wells, and exactly one
signal-orange indicator — because when everything is highlighted, nothing is.

This is a system for operators: the person with six windows open, reading
figures under pressure, four to eight hours a day. Every token exists to
make that person faster. Everything else was refused.

<br/>

<div align="center">

| Dark — the designed theme | Light — the derived theme |
|:---:|:---:|
| ![Dark](docs/media/bezel-dark.jpg) | ![Light](docs/media/bezel-light.jpg) |

</div>

## The doctrine

1. **Restriction over options.** Six spacing steps. Six type sizes. Three
   weights. Two radii. Two motion durations. One accent. If you want a
   value that doesn't exist, the system is telling you something.
2. **Raised catches light, recessed holds shadow.** The signature *bezel
   edge*: every raised surface carries a 1px border and a 1px inset top
   highlight — machined metal catching light. Inputs sit *below* their
   surface, like cutouts. Drop shadows exist only above the page: dialogs,
   toasts, tooltips. Always two layers.
3. **The accent has one job.** Signal orange marks the primary action and
   the active state. It appears on perhaps 2% of any screen. That is why
   you see it instantly.
4. **Numbers are first-class citizens.** IBM Plex Mono everywhere data
   lives — IDs, durations, timestamps, metrics — tabular, aligned,
   one optical step down from its context.
5. **Statuses are lamps, not confetti.** A square dot, a label, a whisper
   of tint. Four tones. There is no info-blue; informational is neutral.
6. **Dark first.** Dark is designed; light is derived. Both hold WCAG AA
   on every text and meaningful border — enforced by a script, not a
   promise (`npm run check:contrast`).

## The inventory

**22 components.** Primitives: Button, Input, Select, Checkbox, Radio,
Switch, Label + FormField, Badge, Avatar. Layout: Stack, Grid, Divider,
Panel, PageHeader. Data: Table (sortable · sticky header · row selection ·
dense), KeyValue, EmptyState, Skeleton. Feedback: Toast, Dialog, Tooltip,
Alert. Each one ships with every state — hover, active, focus-visible,
disabled, loading — keyboard behavior, and a note on when *not* to use it.

```css
/* The bezel edge — the one detail everything else answers to */
border: 1px solid var(--bz-border-subtle);
box-shadow: inset 0 1px 0 var(--bz-edge-highlight);
```

## Quick start

```bash
npm install
npm run dev              # the proof: a live ops dashboard, not a component zoo
npm run check:contrast   # 25 color pairs, AA-gated, exits 1 on failure
npm run build            # tsc strict + vite
```

Theme is an attribute, not a rebuild: `<html data-bz-theme="light">`.
Components consume **semantic tokens only** — primitives are not exported.

## Papers of record

- [`DESIGN.md`](DESIGN.md) — the token plan, the self-critique, and the ten
  rules every contributor signs up to.
- [`NOTES.md`](NOTES.md) — every direction we tried and rejected, so no one
  circles back to it.

---

<div align="center">

*Built once, argued about never.*

**Bezel** · React 18 · TypeScript strict · plain CSS custom properties · zero runtime styling

</div>
