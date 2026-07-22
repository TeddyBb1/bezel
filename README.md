# Bezel

A React component library and design-token system for dense internal tools —
dashboards, admin panels, operations screens. It is dark-first, ships tokens in
OKLCH, and is themeable through a brand tier without touching component code.

The design rationale and the record of rejected directions live in
[`DESIGN.md`](DESIGN.md) and [`NOTES.md`](NOTES.md).

## Install

```bash
npm install bezel-ui
```

Import the stylesheet once at your root, and bring the fonts you use (Bezel
does not bundle fonts):

```tsx
import "bezel-ui/styles.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
```

## Usage

```tsx
import { Button, Panel, ToastProvider } from "bezel-ui";

function Example() {
  return (
    <ToastProvider>
      <Panel title="Runs">
        <Button variant="primary">New run</Button>
      </Panel>
    </ToastProvider>
  );
}
```

Components read semantic tokens only (`--bz-surface-raised`, `--bz-text-muted`,
and so on). The primitive and brand tiers are not exported; if you need a value
that isn't in the semantic set, that's a gap to raise rather than reach around.

## Theming

Three tiers: primitives → brand → semantics. Components consume the semantic
tier; a theme overrides the brand tier.

- **Mode.** Dark is the default. Light is one attribute:
  `document.documentElement.setAttribute("data-bz-theme", "light")`, or the
  `applyTheme("light" | "dark")` helper.
- **Brand.** A theme can change the accent, the neutral cast, the typefaces,
  and the radius scale by overriding `--bz-brand-*`. `Graphite` (warm neutral,
  orange accent) is the default; `Slate` (cool neutral, teal accent, Inter,
  sharper radius) ships as a second theme under `data-bz-brand="slate"`.
- **Density.** `data-bz-density="compact" | "comfortable"` (default is neither)
  remaps control and row heights only — not type scale, spacing, or border
  weight. Use `applyDensity()`.

Every text and meaningful-border color pair is checked against WCAG AA by
`npm run check:contrast`, in both modes of both shipped themes.

## Components

Primitives: Button, Input, Select, Checkbox, Radio, Switch, Label, FormField,
Badge, Avatar, Tag, Kbd, Spinner, Icon.
Forms: Textarea, Combobox, MultiSelect, DateField, DateRangeField, Slider,
FileDrop.
Layout and navigation: Stack, Grid, Divider, Panel, PageHeader, Breadcrumbs,
Tabs, SegmentedControl, Accordion, Stepper, TreeView.
Data: Table, KeyValue, EmptyState, Skeleton, Pagination, KpiTile, Sparkline,
ProgressBar, BarChart, LineChart.
Overlay and feedback: Toast, Dialog, Drawer, Tooltip, Alert, Popover, Menu,
CommandPalette.

The authoritative list is the export map in [`src/index.ts`](src/index.ts).

## Development

```bash
npm install
npm run dev              # the Ops demo at /, the reference at #/docs
npm run check:contrast   # AA gate; exits non-zero on failure
npm run build            # tsc + vite
npm run build:lib        # the publishable library build
```

## Browser support

Modern evergreen browsers. Tokens are authored in OKLCH and the accent tints
use `color-mix()`, with no sRGB fallback tier — this is a tool for internal
apps, not a public marketing site.

## Contributing

See [`DESIGN.md`](DESIGN.md) for the constraints a change is expected to hold
(semantic-token-only components, the state/keyboard/accessibility bar, the AA
gate). New color pairs go into `scripts/contrast.mjs` before they ship.

## License

MIT © Teodor Baba
