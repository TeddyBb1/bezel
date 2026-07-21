/**
 * Bezel docs — the reference: foundations plus a live example of every
 * component, with its "when not to use" distilled to one line.
 * Reached at #/docs; a consumer of the system like any other app.
 */
import { useState, type ReactNode } from "react";
import { applyTheme } from "../tokens/tokens";
import { Accordion } from "../components/Accordion";
import { Alert } from "../components/Alert";
import { Avatar } from "../components/Avatar";
import { Badge } from "../components/Badge";
import { BarChart } from "../components/BarChart";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { Button } from "../components/Button";
import { Checkbox } from "../components/Checkbox";
import { Combobox } from "../components/Combobox";
import { DateField } from "../components/DateField";
import { DateRangeField } from "../components/DateRangeField";
import { Dialog } from "../components/Dialog";
import { Divider } from "../components/Divider";
import { Drawer } from "../components/Drawer";
import { EmptyState } from "../components/EmptyState";
import { FileDrop } from "../components/FileDrop";
import { FormField, Label } from "../components/Label";
import { Icon, type IconName } from "../components/Icon";
import { Input } from "../components/Input";
import { Kbd } from "../components/Kbd";
import { KeyValue } from "../components/KeyValue";
import { KpiTile } from "../components/KpiTile";
import { LineChart } from "../components/LineChart";
import { Menu } from "../components/Menu";
import { MultiSelect } from "../components/MultiSelect";
import { Pagination } from "../components/Pagination";
import { Panel } from "../components/Panel";
import { Popover } from "../components/Popover";
import { ProgressBar } from "../components/ProgressBar";
import { Radio } from "../components/Radio";
import { SegmentedControl } from "../components/SegmentedControl";
import { Select } from "../components/Select";
import { Skeleton } from "../components/Skeleton";
import { Slider } from "../components/Slider";
import { Spinner } from "../components/Spinner";
import { Stack } from "../components/Stack";
import { Stepper } from "../components/Stepper";
import { Switch } from "../components/Switch";
import { Table, type Column } from "../components/Table";
import { Tabs } from "../components/Tabs";
import { Tag } from "../components/Tag";
import { Textarea } from "../components/Textarea";
import { Tooltip } from "../components/Tooltip";
import { TreeView } from "../components/TreeView";
import { useToast } from "../components/Toast";
import "./docs.css";

function Section({ id, title, note, children }: { id: string; title: string; note: string; children: ReactNode }) {
  return (
    <section id={id} className="docs-section">
      <h2 className="docs-section__title">{title}</h2>
      <p className="docs-section__note">{note}</p>
      <div className="docs-example">{children}</div>
    </section>
  );
}

const NAV_GROUPS: { label: string; items: [string, string][] }[] = [
  {
    label: "Foundations",
    items: [
      ["f-color", "Color"],
      ["f-type", "Type"],
      ["f-space", "Space"],
      ["f-icons", "Icons"],
    ],
  },
  {
    label: "Primitives",
    items: [
      ["c-button", "Button"],
      ["c-input", "Input"],
      ["c-select", "Select"],
      ["c-checkbox", "Checkbox"],
      ["c-radio", "Radio"],
      ["c-switch", "Switch"],
      ["c-formfield", "Label + FormField"],
      ["c-badge", "Badge"],
      ["c-avatar", "Avatar"],
      ["c-tag", "Tag"],
      ["c-kbd", "Kbd"],
      ["c-spinner", "Spinner"],
    ],
  },
  {
    label: "Forms",
    items: [
      ["c-textarea", "Textarea"],
      ["c-combobox", "Combobox"],
      ["c-multiselect", "MultiSelect"],
      ["c-datefield", "DateField"],
      ["c-daterange", "DateRangeField"],
      ["c-slider", "Slider"],
      ["c-filedrop", "FileDrop"],
    ],
  },
  {
    label: "Layout & navigation",
    items: [
      ["c-stack", "Stack / Grid / Divider"],
      ["c-panel", "Panel"],
      ["c-breadcrumbs", "Breadcrumbs"],
      ["c-tabs", "Tabs"],
      ["c-segmented", "SegmentedControl"],
      ["c-accordion", "Accordion"],
      ["c-stepper", "Stepper"],
      ["c-tree", "TreeView"],
    ],
  },
  {
    label: "Data",
    items: [
      ["c-table", "Table"],
      ["c-keyvalue", "KeyValue"],
      ["c-empty", "EmptyState"],
      ["c-skeleton", "Skeleton"],
      ["c-pagination", "Pagination"],
      ["c-kpi", "KpiTile + Sparkline"],
      ["c-progress", "ProgressBar"],
      ["c-barchart", "BarChart"],
      ["c-linechart", "LineChart"],
    ],
  },
  {
    label: "Overlay & feedback",
    items: [
      ["c-alert", "Alert"],
      ["c-tooltip", "Tooltip"],
      ["c-popover", "Popover"],
      ["c-menu", "Menu"],
      ["c-dialog", "Dialog"],
      ["c-drawer", "Drawer"],
      ["c-toast", "Toast"],
      ["c-palette", "CommandPalette"],
    ],
  },
];

const SWATCHES: [string, string][] = [
  ["surface-page", "var(--bz-surface-page)"],
  ["surface-raised", "var(--bz-surface-raised)"],
  ["surface-overlay", "var(--bz-surface-overlay)"],
  ["surface-well", "var(--bz-surface-well)"],
  ["accent", "var(--bz-accent)"],
  ["status-ok", "var(--bz-status-ok-dot)"],
  ["status-caution", "var(--bz-status-caution-dot)"],
  ["status-fault", "var(--bz-status-fault-dot)"],
  ["viz-1", "var(--bz-viz-1)"],
  ["viz-2", "var(--bz-viz-2)"],
  ["viz-3", "var(--bz-viz-3)"],
  ["viz-4", "var(--bz-viz-4)"],
];

const ICON_NAMES: IconName[] = ["chevron-up", "chevron-down", "chevron-right", "sort", "check", "minus", "x", "search", "warning", "plus", "refresh"];

interface DocRow {
  id: string;
  region: string;
  latencyMs: number;
}

const DOC_ROWS: DocRow[] = [
  { id: "nod_eu1", region: "eu-central", latencyMs: 23 },
  { id: "nod_us1", region: "us-east", latencyMs: 87 },
  { id: "nod_ap1", region: "ap-south", latencyMs: 142 },
];

const DOC_COLUMNS: Column<DocRow>[] = [
  { key: "id", header: "Node", mono: true, render: (r) => r.id },
  { key: "region", header: "Region", render: (r) => r.region },
  { key: "latencyMs", header: "Latency", align: "right", mono: true, render: (r) => `${r.latencyMs} ms` },
];

export function Docs() {
  const { toast } = useToast();
  const [light, setLight] = useState(document.documentElement.getAttribute("data-bz-theme") === "light");
  const [checked, setChecked] = useState(true);
  const [radioVal, setRadioVal] = useState("a");
  const [switchOn, setSwitchOn] = useState(true);
  const [combo, setCombo] = useState<string | null>("eu-central");
  const [multi, setMulti] = useState<string[]>(["eu-central"]);
  const [date, setDate] = useState("2026-07-21");
  const [from, setFrom] = useState("2026-07-01");
  const [to, setTo] = useState("2026-07-21");
  const [sliderVal, setSliderVal] = useState(12);
  const [files, setFiles] = useState<File[]>([]);
  const [tab, setTab] = useState("first");
  const [segment, setSegment] = useState("hour");
  const [treeSel, setTreeSel] = useState("prod");
  const [page, setPage] = useState(3);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const regionOptions = [
    { value: "eu-central", label: "eu-central" },
    { value: "us-east", label: "us-east" },
    { value: "ap-south", label: "ap-south" },
    { value: "sa-east", label: "sa-east" },
  ];

  return (
    <div className="docs-app">
      <aside className="docs-sidebar">
        <div className="docs-sidebar__group">
          <button type="button" className="docs-sidebar__link" onClick={() => (location.hash = "#/")}>
            ← Bezel Ops demo
          </button>
          <div style={{ padding: "var(--bz-space-2)" }}>
            <Switch
              checked={light}
              onCheckedChange={(next) => {
                setLight(next);
                applyTheme(next ? "light" : "dark");
              }}
            >
              Light theme
            </Switch>
          </div>
        </div>
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="docs-sidebar__group">
            <div className="docs-sidebar__group-label">{group.label}</div>
            {group.items.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="docs-sidebar__link"
                onClick={() => document.getElementById(id)?.scrollIntoView()}
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </aside>

      <main className="docs-main">
        <Section id="f-color" title="Color" note="Warm graphite neutrals, one accent, three statuses, four validated series slots. Components consume semantic tokens only — primitives are not exported.">
          <div className="docs-swatches">
            {SWATCHES.map(([name, varRef]) => (
              <div key={name} className="docs-swatch">
                <div className="docs-swatch__chip" style={{ background: varRef }} />
                <div className="docs-swatch__name">--bz-{name}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="f-type" title="Type" note="IBM Plex Sans + Mono, six sizes, three weights. Emphasis is weight, never an in-between size. Mono wherever data lives.">
          <Stack gap={3}>
            <span className="bz-micro bz-text-faint">Micro — engraved labels</span>
            <span className="bz-caption bz-text-muted">Caption 12 — secondary text</span>
            <span className="bz-body">Body 13 — the working size</span>
            <span className="bz-title">Title 16 — panel titles</span>
            <span className="bz-heading">Heading 20 — page titles</span>
            <span className="bz-display">24 782</span>
          </Stack>
        </Section>

        <Section id="f-space" title="Space" note="Six steps: 4, 8, 12, 16, 24, 32. If you want 20px, the system is telling you something.">
          <Stack gap={2}>
            {[4, 8, 12, 16, 24, 32].map((px) => (
              <div key={px} style={{ display: "flex", alignItems: "center", gap: "var(--bz-space-3)" }}>
                <span className="bz-mono bz-text-faint" style={{ width: 32 }}>
                  {px}
                </span>
                <div className="docs-space-bar" style={{ width: px * 6 }} />
              </div>
            ))}
          </Stack>
        </Section>

        <Section id="f-icons" title="Icons" note="Eleven glyphs, 12px grid, drawn in-house. A screen needing a twelfth glyph is a design decision, not an import.">
          <div className="docs-icon-grid">
            {ICON_NAMES.map((name) => (
              <span key={name}>
                <Icon name={name} />
                {name}
              </span>
            ))}
          </div>
        </Section>

        <Section id="c-button" title="Button" note="One primary per view layer. Danger never sits beside primary — it lives behind its own confirm step.">
          <Stack direction="row" gap={2} wrap>
            <Button variant="primary">
              <Icon name="plus" />
              Primary
            </Button>
            <Button>Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
            <Button size="sm">Small</Button>
          </Stack>
        </Section>

        <Section id="c-input" title="Input" note="A recessed well — the inverse of the bezel edge. Not for multi-line (Textarea) or known sets (Select).">
          <Stack gap={3}>
            <Input placeholder="Search runs…" icon="search" aria-label="Example search" />
            <Input mono placeholder="run_9f3k2m1c" aria-label="Example mono" />
            <Input invalid defaultValue="not-an-email" aria-label="Example invalid" />
          </Stack>
        </Section>

        <Section id="c-select" title="Select" note="Native on purpose — the OS listbox wins on keyboard and screen readers. Past ~15 options, use a Combobox.">
          <Select aria-label="Example select" defaultValue="UTC">
            <option value="UTC">UTC</option>
            <option value="Europe/Bucharest">Europe/Bucharest</option>
            <option value="America/New_York">America/New_York</option>
          </Select>
        </Section>

        <Section id="c-checkbox" title="Checkbox" note="For form choices that apply on submit. Instant-effect settings are a Switch.">
          <Stack gap={2}>
            <Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)}>
              Notify on completion
            </Checkbox>
            <Checkbox indeterminate onChange={() => undefined}>
              Partially selected
            </Checkbox>
            <Checkbox disabled>Disabled</Checkbox>
          </Stack>
        </Section>

        <Section id="c-radio" title="Radio" note="Mutually exclusive, all options visible. Past ~5 options, use a Select.">
          <Stack direction="row" gap={4}>
            {["a", "b", "c"].map((v) => (
              <Radio key={v} name="docs-radio" checked={radioVal === v} onChange={() => setRadioVal(v)}>
                Option {v.toUpperCase()}
              </Radio>
            ))}
          </Stack>
        </Section>

        <Section id="c-switch" title="Switch" note="Instant on/off. If it needs a Save button, it is a Checkbox.">
          <Switch checked={switchOn} onCheckedChange={setSwitchOn}>
            Page the owning team on failure
          </Switch>
        </Section>

        <Section id="c-formfield" title="Label + FormField" note="FormField reserves the hint/error line — validation never shifts layout. Engraved labels are for labels-of-things, never running text.">
          <div style={{ maxWidth: 360 }}>
            <FormField label="Workspace name" htmlFor="docs-ws" required hint="Shown in the audit log.">
              <Input id="docs-ws" defaultValue="Meridian Operations" />
            </FormField>
            <Label engraved>Engraved group label</Label>
          </div>
        </Section>

        <Section id="c-badge" title="Badge" note="The status lamp: square dot, label, whisper of tint. Four tones; informational is neutral — there is no info-blue.">
          <Stack direction="row" gap={2} wrap>
            <Badge tone="ok">Completed</Badge>
            <Badge tone="caution">Degraded</Badge>
            <Badge tone="fault">Failed</Badge>
            <Badge>Queued</Badge>
          </Stack>
        </Section>

        <Section id="c-avatar" title="Avatar" note="One material for all users — no per-user hue confetti. Always an anchor for a visible name.">
          <Stack direction="row" gap={2}>
            <Avatar name="Anaïs Lefèvre" />
            <Avatar name="Björn Þórsson" />
            <Avatar name="Zoë Okafor" size="md" />
          </Stack>
        </Section>

        <Section id="c-tag" title="Tag" note="Values in hand: filters, params. Status is a Badge; actions are Buttons.">
          <Stack direction="row" gap={1} wrap>
            <Tag mono onRemove={() => undefined} removeLabel="Remove env=prod">
              env=prod
            </Tag>
            <Tag mono>region=eu-central</Tag>
            <Tag>Manual review</Tag>
          </Stack>
        </Section>

        <Section id="c-kbd" title="Kbd" note="Machined key caps for shortcut hints. Inert — never a button.">
          <Stack direction="row" gap={1}>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </Stack>
        </Section>

        <Section id="c-spinner" title="Spinner" note="Unknown short waits, paired with text. Known shapes take a Skeleton; determinate work takes a ProgressBar.">
          <Stack direction="row" gap={2} align="center">
            <Spinner />
            <span className="bz-caption bz-text-muted">Loading runs…</span>
          </Stack>
        </Section>

        <Section id="c-textarea" title="Textarea" note="Vertical resize only, so columns never break. Structured data does not belong in one.">
          <Textarea placeholder="Notes for the audit log…" aria-label="Example notes" />
        </Section>

        <Section id="c-combobox" title="Combobox" note="Searchable single-select. Under ~8 options, a Select is one keystroke faster.">
          <div style={{ maxWidth: 280 }}>
            <Combobox options={regionOptions} value={combo} onValueChange={setCombo} placeholder="Select region…" aria-label="Region" />
          </div>
        </Section>

        <Section id="c-multiselect" title="MultiSelect" note="Several values from a known list; chosen ones sit as removable Tags. Backspace on empty input removes the last.">
          <div style={{ maxWidth: 360 }}>
            <MultiSelect options={regionOptions} values={multi} onValuesChange={setMulti} placeholder="Add regions…" aria-label="Regions" />
          </div>
        </Section>

        <Section id="c-datefield" title="DateField" note="Native picker, mono digits — a date is data. A designed calendar is a v3 decision, not an improvisation.">
          <div style={{ maxWidth: 200 }}>
            <DateField value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date" />
          </div>
        </Section>

        <Section id="c-daterange" title="DateRangeField" note="From/to pair; inverting the range marks both wells invalid. Relative ranges (last 30 days) are a Select of presets.">
          <DateRangeField from={from} to={to} onFromChange={setFrom} onToChange={setTo} />
        </Section>

        <Section id="c-slider" title="Slider" note="Magnitude, not data entry — exact values users type belong in an Input.">
          <div style={{ maxWidth: 320 }}>
            <Slider min={1} max={32} value={sliderVal} onValueChange={setSliderVal} format={(v) => `${v} runs`} aria-label="Concurrency" />
          </div>
        </Section>

        <Section id="c-filedrop" title="FileDrop" note="A recessed tray; drag-over is the accent doing its active-state job. Mono file list with sizes.">
          <div style={{ maxWidth: 360 }}>
            <FileDrop files={files} onFilesChange={setFiles} multiple hint="JSON or YAML" />
          </div>
        </Section>

        <Section id="c-stack" title="Stack / Grid / Divider" note="Gaps come only from the six-step scale. Children needing individual margins signal a wrong composition.">
          <Stack gap={2}>
            <Stack direction="row" gap={2}>
              <Badge tone="ok">One</Badge>
              <Badge>Two</Badge>
            </Stack>
            <Divider />
            <span className="bz-caption bz-text-muted">Stack column, gap 2, divided.</span>
          </Stack>
        </Section>

        <Section id="c-panel" title="Panel" note="THE raised surface — 1px border plus inset top highlight, never a drop shadow. Bezels don't nest.">
          <Panel title="Run detail" actions={<Button size="sm" variant="ghost">Export</Button>}>
            <span className="bz-caption bz-text-muted">Panel body content.</span>
          </Panel>
        </Section>

        <Section id="c-breadcrumbs" title="Breadcrumbs" note="Location trail above the PageHeader; the last item is inert. More than 4 levels means the IA needs fixing.">
          <Breadcrumbs items={[{ label: "Meridian" }, { label: "Operations" }, { label: "Runs" }]} />
        </Section>

        <Section id="c-tabs" title="Tabs" note="Section switcher within a view — the accent underline marks the active one. Page navigation belongs to the sidebar.">
          <Tabs
            aria-label="Example tabs"
            tabs={[
              { id: "first", label: "Detail" },
              { id: "second", label: "Activity" },
            ]}
            active={tab}
            onActiveChange={setTab}
          />
          <p className="bz-caption bz-text-muted" style={{ paddingTop: "var(--bz-space-3)" }}>
            {tab === "first" ? "Detail panel content." : "Activity feed content."}
          </p>
        </Section>

        <Section id="c-segmented" title="SegmentedControl" note="2–4 short exclusive options in a recessed rail; the chosen one is a raised chip. More options: Select.">
          <SegmentedControl
            aria-label="Granularity"
            options={[
              { value: "hour", label: "Hour" },
              { value: "day", label: "Day" },
              { value: "week", label: "Week" },
            ]}
            value={segment}
            onValueChange={setSegment}
          />
        </Section>

        <Section id="c-accordion" title="Accordion" note="No height animation on purpose — the chevron turns, content appears. Primary content never starts hidden.">
          <Accordion
            items={[
              { id: "one", title: "Advanced settings", content: <span className="bz-caption bz-text-muted">Webhook, concurrency, log level.</span> },
              { id: "two", title: "Danger zone", content: <span className="bz-caption bz-text-muted">Deletion and transfer.</span> },
            ]}
          />
        </Section>

        <Section id="c-stepper" title="Stepper" note="Where a person stands in a linear flow. Display-only — navigation belongs to the flow's own buttons.">
          <Stepper
            steps={[
              { id: "a", label: "Configure" },
              { id: "b", label: "Review" },
              { id: "c", label: "Queue" },
            ]}
            activeIndex={1}
          />
        </Section>

        <Section id="c-tree" title="TreeView" note="Hierarchy browser with the full ARIA tree keyboard contract. Flat lists belong in a Table.">
          <div style={{ maxWidth: 280 }}>
            <TreeView
              aria-label="Environments"
              selectedId={treeSel}
              onSelect={setTreeSel}
              defaultExpanded={["envs"]}
              nodes={[
                {
                  id: "envs",
                  label: "Environments",
                  children: [
                    { id: "prod", label: "production", count: 14 },
                    { id: "staging", label: "staging", count: 6 },
                    { id: "dev", label: "development", count: 22 },
                  ],
                },
                { id: "archive", label: "Archive", children: [{ id: "q2", label: "2026 Q2", count: 118 }] },
              ]}
            />
          </div>
        </Section>

        <Section id="c-table" title="Table" note="Sortable, sticky header, row selection, dense variant, skeleton loading at true row height. Under ~5 records with no comparison: KeyValue.">
          <Table<DocRow> aria-label="Example nodes" columns={DOC_COLUMNS} rows={DOC_ROWS} rowKey={(r) => r.id} />
        </Section>

        <Section id="c-keyvalue" title="KeyValue" note="The detail-view counterpart to a table row. Engraved keys, aligned values, mono for data.">
          <KeyValue
            items={[
              { key: "id", label: "Run ID", value: "run_9f3k2m1c", mono: true },
              { key: "status", label: "Status", value: <Badge tone="ok">Completed</Badge> },
              { key: "duration", label: "Duration", value: "1 m 24 s", mono: true },
            ]}
          />
        </Section>

        <Section id="c-empty" title="EmptyState" note="A quiet recessed well, never a marketing hero. Says what is absent and the one way out. Loading is a Skeleton; errors are Alerts.">
          <EmptyState title="No runs match" description="Nothing in the last 24 hours matches these filters." action={<Button size="sm">Clear filters</Button>} />
        </Section>

        <Section id="c-skeleton" title="Skeleton" note="Sized to the content it stands in for; static under reduced motion. Keep stale data visible during background refreshes.">
          <Stack gap={2}>
            <Skeleton width="60%" />
            <Skeleton width="80%" />
            <Skeleton width="40%" />
          </Stack>
        </Section>

        <Section id="c-pagination" title="Pagination" note="Stable positions for operators — infinite scroll is banned on data tables. Renders nothing at one page.">
          <Pagination page={page} pageCount={12} onPageChange={setPage} />
        </Section>

        <Section id="c-kpi" title="KpiTile + Sparkline" note="Engraved label, mono display value, delta colored by direction × whether up is good. The sparkline's endpoint carries the delta color.">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--bz-space-3)" }}>
            <KpiTile
              label="Runs · 24 h"
              value="1 284"
              delta={{ text: "+12%", period: "vs prior 24 h", direction: "up", upIsGood: true }}
              trend={[42, 48, 45, 52, 49, 55, 58, 54, 61, 59, 64, 68]}
            />
            <KpiTile
              label="Failure rate"
              value="4.7%"
              delta={{ text: "−0.8 pp", period: "vs prior 24 h", direction: "down", upIsGood: false }}
              trend={[6.8, 6.2, 6.5, 5.9, 5.6, 5.8, 5.2, 5.5, 5.1, 4.9, 4.8, 4.7]}
            />
          </div>
        </Section>

        <Section id="c-progress" title="ProgressBar" note="Machine progress; tone follows meaning. People in flows get a Stepper; unknown waits get a Spinner.">
          <Stack gap={3}>
            <ProgressBar value={62} showValue aria-label="Backfill" />
            <ProgressBar tone="caution" value={91} showValue aria-label="Quota" />
            <ProgressBar aria-label="Working" />
          </Stack>
        </Section>

        <Section id="c-barchart" title="BarChart" note="Grouped columns, max four series — the validated palette cap. Rounded caps, square baselines, surface gaps; hover for exact values.">
          <BarChart
            aria-label="Runs per pipeline"
            categories={["ledger", "invoice", "risk", "customer", "payout"]}
            series={[
              { name: "Completed", values: [124, 96, 143, 88, 61] },
              { name: "Failed", values: [8, 12, 5, 9, 14] },
            ]}
          />
        </Section>

        <Section id="c-linechart" title="LineChart" note="Change over time; crosshair + tooltip on hover. Never dual-axis — two measures of different scale means two charts.">
          <LineChart
            aria-label="P95 duration by hour"
            labels={["04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00"]}
            series={[
              { name: "ledger-reconcile", values: [228, 232, 236, 231, 240, 252, 245, 242] },
              { name: "invoice-ingest", values: [110, 121, 96, 118, 132, 128, 141, 122] },
            ]}
            formatValue={(v) => `${v} s`}
          />
        </Section>

        <Section id="c-alert" title="Alert" note="Inline, contextual, persistent — next to the thing it concerns. Transient confirmations are Toasts; blocking decisions are Dialogs.">
          <Stack gap={2}>
            <Alert tone="caution" title="Retention changes apply at the next cycle">
              Shortening retention deletes older history. This cannot be undone.
            </Alert>
            <Alert tone="fault" title="Webhook unreachable">
              The last 3 deliveries failed with HTTP 503.
            </Alert>
          </Stack>
        </Section>

        <Section id="c-tooltip" title="Tooltip" note="A label on hover and focus, 350ms intent delay. Content required to proceed goes in the UI, not a tooltip.">
          <Tooltip label="Reload run history">
            <Button iconOnly aria-label="Refresh">
              <Icon name="refresh" />
            </Button>
          </Tooltip>
        </Section>

        <Section id="c-popover" title="Popover" note="Anchored overlay for arbitrary content. Action lists take a Menu; blocking decisions take a Dialog.">
          <Popover
            open={popoverOpen}
            onOpenChange={setPopoverOpen}
            trigger={
              <Button onClick={() => setPopoverOpen((v) => !v)} aria-expanded={popoverOpen}>
                Column settings
              </Button>
            }
          >
            <Stack gap={2}>
              <Checkbox defaultChecked>Owner</Checkbox>
              <Checkbox defaultChecked>Duration</Checkbox>
              <Checkbox>Trigger</Checkbox>
            </Stack>
          </Popover>
        </Section>

        <Section id="c-menu" title="Menu" note="Dropdown action list with the full menu keyboard contract. Values that stay chosen belong in a Select.">
          <Menu
            trigger={
              <Button>
                Actions
                <Icon name="chevron-down" />
              </Button>
            }
            items={[
              { id: "rerun", label: "Re-run", icon: "refresh", onSelect: () => toast("Re-queued", "ok") },
              { id: "copy", label: "Copy ID", hint: <Kbd>C</Kbd>, onSelect: () => toast("Copied") },
              { id: "cancel", label: "Cancel run", icon: "x", danger: true, section: true, onSelect: () => toast("Canceled", "fault") },
            ]}
          />
        </Section>

        <Section id="c-dialog" title="Dialog" note="Blocking confirmation on the native dialog element — browser-grade trap, Esc, top layer. Reversible actions don't get confirms; just do them.">
          <Button variant="danger" onClick={() => setDialogOpen(true)}>
            Delete workspace
          </Button>
          <Dialog
            open={dialogOpen}
            onClose={() => setDialogOpen(false)}
            title="Delete this workspace?"
            footer={
              <>
                <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    setDialogOpen(false);
                    toast("Deletion scheduled", "fault");
                  }}
                >
                  Delete
                </Button>
              </>
            }
          >
            All runs and members are removed after a 24-hour grace period.
          </Dialog>
        </Section>

        <Section id="c-drawer" title="Drawer" note="Right-hand slide-over for focused work beside context. Content that IS the page should navigate instead.">
          <Button onClick={() => setDrawerOpen(true)}>Open drawer</Button>
          <Drawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            title="New run"
            footer={
              <>
                <Button variant="ghost" onClick={() => setDrawerOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    setDrawerOpen(false);
                    toast("Run queued", "ok");
                  }}
                >
                  Queue run
                </Button>
              </>
            }
          >
            <span className="bz-caption bz-text-muted">Drawer body — forms, detail, flows.</span>
          </Drawer>
        </Section>

        <Section id="c-toast" title="Toast" note="Transient confirmation, auto-dismissing, pausing while hovered. A toast the user must act on is a Dialog in disguise.">
          <Stack direction="row" gap={2}>
            <Button onClick={() => toast("Workspace settings saved", "ok")}>Show ok toast</Button>
            <Button onClick={() => toast("Export failed — retrying", "fault")}>Show fault toast</Button>
          </Stack>
        </Section>

        <Section id="c-palette" title="CommandPalette" note="The ⌘K surface. Wire useCommandK(open) once at the app root; destructive commands keep their own confirm steps. Try it in the Ops demo.">
          <Stack direction="row" gap={2} align="center">
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
            <span className="bz-caption bz-text-muted">— live in the Ops demo (link top-left).</span>
          </Stack>
        </Section>
      </main>
    </div>
  );
}
