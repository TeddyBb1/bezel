/**
 * Bezel Ops — the proof screen. One realistic dense page: KPI headline
 * row, records table with filters + pagination, detail rail with tabs,
 * settings form with an advanced accordion, a create-run drawer, a
 * confirmation dialog, and the ⌘K command palette over everything.
 * This file is a CONSUMER of the system: semantic tokens and components
 * only, no reaching into primitives.
 */
import { useMemo, useRef, useState } from "react";
import { applyTheme, applyDensity, type BzDensity } from "../tokens/tokens";
import { Accordion } from "../components/Accordion";
import { Alert } from "../components/Alert";
import { Avatar } from "../components/Avatar";
import { Badge, type BadgeTone } from "../components/Badge";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { Button } from "../components/Button";
import { Combobox } from "../components/Combobox";
import { CommandPalette, useCommandK, type CommandGroup } from "../components/CommandPalette";
import { DateField } from "../components/DateField";
import { Dialog } from "../components/Dialog";
import { Divider } from "../components/Divider";
import { Drawer } from "../components/Drawer";
import { EmptyState } from "../components/EmptyState";
import { FileDrop } from "../components/FileDrop";
import { FormField, Label } from "../components/Label";
import { Icon } from "../components/Icon";
import { Input } from "../components/Input";
import { Kbd } from "../components/Kbd";
import { KeyValue } from "../components/KeyValue";
import { KpiTile } from "../components/KpiTile";
import { Menu } from "../components/Menu";
import { PageHeader } from "../components/PageHeader";
import { Pagination } from "../components/Pagination";
import { Panel } from "../components/Panel";
import { ProgressBar } from "../components/ProgressBar";
import { Radio } from "../components/Radio";
import { SegmentedControl } from "../components/SegmentedControl";
import { Select } from "../components/Select";
import { Slider } from "../components/Slider";
import { Stack } from "../components/Stack";
import { Stepper } from "../components/Stepper";
import { Switch } from "../components/Switch";
import { Table, type Column, type SortState } from "../components/Table";
import { Tabs } from "../components/Tabs";
import { Tag } from "../components/Tag";
import { Textarea } from "../components/Textarea";
import { Tooltip } from "../components/Tooltip";
import { useToast } from "../components/Toast";
import {
  ACTIVITY,
  KPIS,
  PIPELINE_OPTIONS,
  RUNS,
  STATUS_LABEL,
  formatDuration,
  formatTimestamp,
  type Run,
  type RunStatus,
} from "./data";
import "./demo.css";

const STATUS_TONE: Record<RunStatus, BadgeTone> = {
  completed: "ok",
  running: "neutral",
  failed: "fault",
  degraded: "caution",
  queued: "neutral",
};

const NAV = ["Overview", "Runs", "Records", "Users", "Settings"] as const;
const PAGE_SIZE = 10;

export function App() {
  const { toast } = useToast();

  // chrome
  const [light, setLight] = useState(false);
  const [brand, setBrand] = useState<"graphite" | "slate">("graphite");
  const [nav, setNav] = useState<(typeof NAV)[number]>("Runs");
  const [paletteOpen, setPaletteOpen] = useState(false);

  // table state
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | RunStatus>("all");
  const [sort, setSort] = useState<SortState>({ key: "startedAt", dir: "desc" });
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
  const [activeKey, setActiveKey] = useState<string>(RUNS[0].id);
  const [density, setDensity] = useState<BzDensity>("default");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [railTab, setRailTab] = useState("detail");
  const refreshTimer = useRef<number | undefined>(undefined);

  // settings form
  const [wsName, setWsName] = useState("Meridian Operations");
  const [timezone, setTimezone] = useState("UTC");
  const [notify, setNotify] = useState(true);
  const [retention, setRetention] = useState("90");
  const [webhook, setWebhook] = useState("");
  const [concurrency, setConcurrency] = useState(8);
  const [logLevel, setLogLevel] = useState("warn");
  const [confirmOpen, setConfirmOpen] = useState(false);

  // new-run drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerStep, setDrawerStep] = useState(0);
  const [newPipeline, setNewPipeline] = useState<string | null>(null);
  const [newDate, setNewDate] = useState("2026-07-22");
  const [newPriority, setNewPriority] = useState(2);
  const [newNotes, setNewNotes] = useState("");
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [newParams, setNewParams] = useState(["env=prod", "region=eu-central"]);

  useCommandK(() => setPaletteOpen(true));

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    const rows = RUNS.filter((run) => {
      if (statusFilter !== "all" && run.status !== statusFilter) return false;
      if (q === "") return true;
      return (
        run.id.toLocaleLowerCase().includes(q) ||
        run.pipeline.toLocaleLowerCase().includes(q) ||
        (run.owner?.toLocaleLowerCase().includes(q) ?? false)
      );
    });
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      switch (sort.key) {
        case "pipeline":
          return a.pipeline.localeCompare(b.pipeline) * dir;
        case "durationMs":
          return ((a.durationMs ?? -1) - (b.durationMs ?? -1)) * dir;
        case "startedAt":
          return a.startedAt.localeCompare(b.startedAt) * dir;
        default:
          return 0;
      }
    });
  }, [query, statusFilter, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const activeRun = RUNS.find((r) => r.id === activeKey);
  const filtersActive = query.trim() !== "" || statusFilter !== "all";

  function refresh() {
    setLoading(true);
    window.clearTimeout(refreshTimer.current);
    refreshTimer.current = window.setTimeout(() => setLoading(false), 900);
  }

  function clearFilters() {
    setQuery("");
    setStatusFilter("all");
    setPage(1);
  }

  function setTheme(next: boolean) {
    setLight(next);
    applyTheme(next ? "light" : "dark");
  }

  function setBrandTheme(next: string) {
    const b = next as "graphite" | "slate";
    setBrand(b);
    if (b === "slate") document.documentElement.setAttribute("data-bz-brand", "slate");
    else document.documentElement.removeAttribute("data-bz-brand");
  }

  function setDensityAxis(next: BzDensity) {
    setDensity(next);
    applyDensity(next);
  }

  function queueRun() {
    setDrawerOpen(false);
    setDrawerStep(0);
    toast(`Run queued — ${newPipeline ?? "pipeline"} · P${newPriority}`, "ok");
  }

  const paletteGroups: CommandGroup[] = [
    {
      label: "Navigate",
      commands: NAV.map((item) => ({
        id: `nav-${item}`,
        label: `Go to ${item}`,
        keywords: item,
        icon: "chevron-right" as const,
        action: () => setNav(item),
      })),
    },
    {
      label: "Actions",
      commands: [
        { id: "new-run", label: "New run…", icon: "plus", hint: <Kbd>N</Kbd>, action: () => setDrawerOpen(true) },
        { id: "refresh", label: "Refresh run history", icon: "refresh", action: refresh },
        {
          id: "density",
          label: "Cycle density",
          action: () =>
            setDensityAxis(density === "compact" ? "default" : density === "default" ? "comfortable" : "compact"),
        },
        { id: "theme", label: light ? "Switch to dark theme" : "Switch to light theme", action: () => setTheme(!light) },
      ],
    },
    {
      label: "Jump to run",
      commands: RUNS.slice(0, 5).map((run) => ({
        id: `run-${run.id}`,
        label: run.id,
        keywords: run.pipeline,
        hint: run.pipeline,
        action: () => {
          setActiveKey(run.id);
          setRailTab("detail");
        },
      })),
    },
  ];

  const columns: Column<Run>[] = [
    {
      key: "id",
      header: "Run",
      mono: true,
      width: "120px",
      render: (run) => (
        <button type="button" className="demo-idlink" onClick={() => setActiveKey(run.id)}>
          {run.id}
        </button>
      ),
    },
    { key: "pipeline", header: "Pipeline", sortable: true, render: (run) => run.pipeline },
    {
      key: "status",
      header: "Status",
      width: "128px",
      render: (run) => <Badge tone={STATUS_TONE[run.status]}>{STATUS_LABEL[run.status]}</Badge>,
    },
    {
      key: "durationMs",
      header: "Duration",
      sortable: true,
      align: "right",
      mono: true,
      width: "112px",
      render: (run) => formatDuration(run.durationMs),
    },
    {
      key: "owner",
      header: "Owner",
      width: "200px",
      render: (run) =>
        run.owner == null ? (
          <span className="demo-owner demo-owner--system">Scheduler</span>
        ) : (
          <span className="demo-owner">
            <Avatar name={run.owner} size="sm" />
            <span className="demo-owner__name">{run.owner}</span>
          </span>
        ),
    },
    {
      key: "startedAt",
      header: "Started (UTC)",
      sortable: true,
      mono: true,
      width: "176px",
      render: (run) => formatTimestamp(run.startedAt),
    },
  ];

  return (
    <div className="demo-app">
      <aside className="demo-sidebar">
        <div className="demo-brand">
          <span className="demo-brand__mark" aria-hidden="true" />
          <span className="demo-brand__name">Bezel Ops</span>
        </div>
        <nav aria-label="Main">
          <ul className="demo-nav">
            {NAV.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className="demo-nav__item"
                  data-active={item === nav || undefined}
                  aria-current={item === nav ? "page" : undefined}
                  onClick={() => setNav(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="demo-sidebar__footer">
          <Button variant="ghost" size="sm" onClick={() => (location.hash = "#/docs")}>
            Docs
            <Icon name="chevron-right" />
          </Button>
          <div className="demo-appearance">
            <div className="demo-appearance__field">
              <span className="demo-appearance__label">Theme</span>
              <SegmentedControl
                aria-label="Theme"
                value={brand}
                onValueChange={setBrandTheme}
                options={[
                  { value: "graphite", label: "Graphite" },
                  { value: "slate", label: "Slate" },
                ]}
              />
            </div>
            <div className="demo-appearance__field">
              <span className="demo-appearance__label">Mode</span>
              <SegmentedControl
                aria-label="Mode"
                value={light ? "light" : "dark"}
                onValueChange={(v) => setTheme(v === "light")}
                options={[
                  { value: "dark", label: "Dark" },
                  { value: "light", label: "Light" },
                ]}
              />
            </div>
          </div>
          <div className="demo-user">
            <Avatar name="Teodor Baba" size="sm" />
            <span>Teodor Baba</span>
          </div>
        </div>
      </aside>

      <main className="demo-main">
        <div className="demo-crumbs">
          <Breadcrumbs
            items={[
              { label: "Meridian", onNavigate: () => setNav("Overview") },
              { label: "Operations", onNavigate: () => setNav("Overview") },
              { label: "Runs" },
            ]}
          />
        </div>

        <PageHeader
          title="Pipeline runs"
          description="Execution history for Meridian Operations. Runs retry automatically; failed runs page the owning team."
          actions={
            <>
              <Button onClick={() => setPaletteOpen(true)} aria-label="Open command palette">
                <Icon name="search" />
                <Kbd>Ctrl K</Kbd>
              </Button>
              <Tooltip label="Reload run history">
                <Button iconOnly aria-label="Refresh" onClick={refresh} loading={loading}>
                  <Icon name="refresh" />
                </Button>
              </Tooltip>
              <Button variant="primary" onClick={() => setDrawerOpen(true)}>
                <Icon name="plus" />
                New run
              </Button>
            </>
          }
          toolbar={
            <>
              <div style={{ width: "240px" }}>
                <Input
                  bzSize="sm"
                  icon="search"
                  placeholder="Search runs, pipelines, owners…"
                  aria-label="Search runs"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                />
              </div>
              <div style={{ width: "150px" }}>
                <Select
                  bzSize="sm"
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value as "all" | RunStatus);
                    setPage(1);
                  }}
                >
                  <option value="all">All statuses</option>
                  {(Object.keys(STATUS_LABEL) as RunStatus[]).map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABEL[s]}
                    </option>
                  ))}
                </Select>
              </div>
              <SegmentedControl
                aria-label="Row density"
                value={density}
                onValueChange={(v) => setDensityAxis(v as BzDensity)}
                options={[
                  { value: "compact", label: "Compact" },
                  { value: "default", label: "Default" },
                  { value: "comfortable", label: "Comfortable" },
                ]}
              />
              {statusFilter !== "all" && (
                <Tag mono removeLabel="Clear status filter" onRemove={() => setStatusFilter("all")}>
                  status={statusFilter}
                </Tag>
              )}
              {selectedKeys.size > 0 && (
                <>
                  <span className="demo-selection-note">{selectedKeys.size} selected</span>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedKeys(new Set())}>
                    Clear
                  </Button>
                </>
              )}
            </>
          }
        />

        <div className="demo-kpis">
          {KPIS.map((kpi) => (
            <KpiTile key={kpi.label} label={kpi.label} value={kpi.value} delta={kpi.delta} trend={kpi.trend} />
          ))}
        </div>

        <div className="demo-content">
          <Panel flush>
            <Table<Run>
              aria-label="Pipeline runs"
              columns={columns}
              rows={pageRows}
              rowKey={(run) => run.id}
              dense={density === "compact"}
              sort={sort}
              onSortChange={setSort}
              selectedKeys={selectedKeys}
              onSelectedKeysChange={setSelectedKeys}
              activeKey={activeKey}
              loading={loading}
              empty={
                <EmptyState
                  title="No runs match"
                  description="Nothing in the last 24 hours matches these filters."
                  action={
                    filtersActive ? (
                      <Button size="sm" onClick={clearFilters}>
                        Clear filters
                      </Button>
                    ) : undefined
                  }
                />
              }
            />
            <div className="demo-table-footer">
              <span className="bz-caption bz-text-faint">
                {filtered.length === 0
                  ? "0 runs"
                  : `${(safePage - 1) * PAGE_SIZE + 1}–${Math.min(safePage * PAGE_SIZE, filtered.length)} of ${filtered.length} runs`}
              </span>
              <Pagination page={safePage} pageCount={pageCount} onPageChange={setPage} />
            </div>
          </Panel>

          <div className="demo-rail">
            <Panel
              title="Run detail"
              actions={
                <Menu
                  placement="bottom-end"
                  trigger={
                    <Button variant="ghost" size="sm" iconOnly aria-label="Run actions">
                      <Icon name="chevron-down" />
                    </Button>
                  }
                  items={[
                    { id: "rerun", label: "Re-run", icon: "refresh", onSelect: () => toast("Run re-queued", "ok") },
                    {
                      id: "copy",
                      label: "Copy run ID",
                      hint: <Kbd>C</Kbd>,
                      onSelect: () => toast("Run ID copied"),
                    },
                    { id: "export", label: "Export JSON", onSelect: () => toast("Export started") },
                    {
                      id: "cancel",
                      label: "Cancel run",
                      icon: "x",
                      danger: true,
                      section: true,
                      onSelect: () => toast("Run canceled", "fault"),
                    },
                  ]}
                />
              }
            >
              <Tabs
                aria-label="Run detail sections"
                tabs={[
                  { id: "detail", label: "Detail" },
                  { id: "activity", label: "Activity" },
                ]}
                active={railTab}
                onActiveChange={setRailTab}
              />
              <div className="demo-rail-tabs-body">
                {railTab === "detail" &&
                  (activeRun ? (
                    <KeyValue
                      items={[
                        { key: "id", label: "Run ID", value: activeRun.id, mono: true },
                        { key: "pipeline", label: "Pipeline", value: activeRun.pipeline },
                        {
                          key: "status",
                          label: "Status",
                          value: <Badge tone={STATUS_TONE[activeRun.status]}>{STATUS_LABEL[activeRun.status]}</Badge>,
                        },
                        { key: "duration", label: "Duration", value: formatDuration(activeRun.durationMs), mono: true },
                        { key: "owner", label: "Owner", value: activeRun.owner ?? "Scheduler" },
                        { key: "started", label: "Started", value: formatTimestamp(activeRun.startedAt), mono: true },
                        { key: "trigger", label: "Trigger", value: "schedule · every 15 min" },
                      ]}
                    />
                  ) : (
                    <EmptyState title="No run selected" description="Choose a run ID from the table." />
                  ))}
                {railTab === "activity" && (
                  <ul className="demo-activity">
                    {ACTIVITY.map((item) => (
                      <li key={item.id} className="demo-activity__item">
                        <span className="demo-activity__at">{item.at}</span>
                        {item.text}
                        {item.progress != null && (
                          <ProgressBar value={item.progress} showValue aria-label="Backfill progress" />
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Panel>
          </div>
        </div>

        <Panel title="Workspace settings" className="demo-settings">
          <Stack gap={4}>
            <Alert tone="caution" title="Retention changes apply at the next cycle">
              Shortening retention deletes older run history at 00:00 UTC. This cannot be undone.
            </Alert>

            <FormField label="Workspace name" htmlFor="ws-name" required hint="Shown in notifications and the audit log.">
              <Input id="ws-name" value={wsName} onChange={(e) => setWsName(e.target.value)} />
            </FormField>

            <FormField label="Timezone" htmlFor="ws-tz" hint="Timestamps in the UI stay UTC; digests use this.">
              <Select id="ws-tz" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                <option value="UTC">UTC</option>
                <option value="Europe/Bucharest">Europe/Bucharest</option>
                <option value="Europe/Berlin">Europe/Berlin</option>
                <option value="America/New_York">America/New_York</option>
              </Select>
            </FormField>

            <Switch checked={notify} onCheckedChange={setNotify}>
              Page the owning team on failure
            </Switch>

            <div role="radiogroup" aria-labelledby="retention-label">
              <Stack gap={2}>
                <Label engraved id="retention-label">
                  Run history retention
                </Label>
                <Stack direction="row" gap={4}>
                  {["30", "90", "365"].map((days) => (
                    <Radio
                      key={days}
                      name="retention"
                      value={days}
                      checked={retention === days}
                      onChange={() => setRetention(days)}
                    >
                      {days} days
                    </Radio>
                  ))}
                </Stack>
              </Stack>
            </div>

            <Accordion
              items={[
                {
                  id: "advanced",
                  title: "Advanced",
                  content: (
                    <Stack gap={4}>
                      <FormField
                        label="Failure webhook"
                        htmlFor="ws-webhook"
                        hint="POST on every failed run. Leave empty to disable."
                      >
                        <Input
                          id="ws-webhook"
                          mono
                          placeholder="https://hooks.example.com/…"
                          value={webhook}
                          onChange={(e) => setWebhook(e.target.value)}
                        />
                      </FormField>
                      <Stack gap={2}>
                        <Label engraved htmlFor="ws-concurrency">
                          Max concurrency
                        </Label>
                        <Slider
                          id="ws-concurrency"
                          aria-label="Max concurrency"
                          min={1}
                          max={32}
                          value={concurrency}
                          onValueChange={setConcurrency}
                          format={(v) => `${v} runs`}
                        />
                      </Stack>
                      <Stack gap={2}>
                        <Label engraved>Log level</Label>
                        <SegmentedControl
                          aria-label="Log level"
                          options={[
                            { value: "info", label: "Info" },
                            { value: "warn", label: "Warn" },
                            { value: "error", label: "Error" },
                          ]}
                          value={logLevel}
                          onValueChange={setLogLevel}
                        />
                      </Stack>
                    </Stack>
                  ),
                },
              ]}
            />

            <Stack direction="row" gap={2}>
              <Button onClick={() => toast("Workspace settings saved", "ok")}>Save changes</Button>
              <Button variant="ghost" onClick={() => toast("Changes discarded")}>
                Discard
              </Button>
            </Stack>

            <Divider />

            <div className="demo-danger">
              <div>
                <Label engraved>Danger zone</Label>
                <div className="bz-caption bz-text-muted">Deletes all runs, records, and members. There is no recovery.</div>
              </div>
              <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                Delete workspace
              </Button>
            </div>
          </Stack>
        </Panel>
      </main>

      <Drawer
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setDrawerStep(0);
        }}
        title="New run"
        footer={
          drawerStep === 0 ? (
            <>
              <Button variant="ghost" onClick={() => setDrawerOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" disabled={newPipeline == null} onClick={() => setDrawerStep(1)}>
                Continue
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setDrawerStep(0)}>
                Back
              </Button>
              <Button variant="primary" onClick={queueRun}>
                Queue run
              </Button>
            </>
          )
        }
      >
        <Stack gap={5}>
          <Stepper
            steps={[
              { id: "configure", label: "Configure" },
              { id: "review", label: "Review" },
            ]}
            activeIndex={drawerStep}
          />

          {drawerStep === 0 ? (
            <Stack gap={4}>
              <FormField label="Pipeline" htmlFor="nr-pipeline" required hint="Search across 9 pipelines.">
                <Combobox
                  id="nr-pipeline"
                  options={PIPELINE_OPTIONS}
                  value={newPipeline}
                  onValueChange={setNewPipeline}
                  placeholder="Select a pipeline…"
                />
              </FormField>

              <FormField label="Start date" htmlFor="nr-date" hint="Runs start at 00:00 UTC on this date.">
                <DateField id="nr-date" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
              </FormField>

              <Stack gap={2}>
                <Label engraved htmlFor="nr-priority">
                  Priority
                </Label>
                <Slider
                  id="nr-priority"
                  aria-label="Priority"
                  min={0}
                  max={4}
                  value={newPriority}
                  onValueChange={setNewPriority}
                  format={(v) => `P${v}`}
                />
              </Stack>

              <Stack gap={2}>
                <Label engraved>Parameters</Label>
                <div className="demo-params">
                  {newParams.map((p) => (
                    <Tag key={p} mono removeLabel={`Remove ${p}`} onRemove={() => setNewParams(newParams.filter((x) => x !== p))}>
                      {p}
                    </Tag>
                  ))}
                </div>
              </Stack>

              <FormField label="Notes" htmlFor="nr-notes" hint="Visible in the audit log.">
                <Textarea id="nr-notes" value={newNotes} onChange={(e) => setNewNotes(e.target.value)} />
              </FormField>

              <Stack gap={2}>
                <Label engraved>Config override</Label>
                <FileDrop files={newFiles} onFilesChange={setNewFiles} accept=".json,.yaml,.yml" hint="JSON or YAML, one file" />
              </Stack>
            </Stack>
          ) : (
            <Stack gap={4}>
              <Alert tone="neutral" title="Review before queueing">
                The run enters the queue immediately and follows workspace concurrency limits.
              </Alert>
              <KeyValue
                items={[
                  { key: "pipeline", label: "Pipeline", value: newPipeline ?? "—", mono: true },
                  { key: "date", label: "Start date", value: newDate, mono: true },
                  { key: "priority", label: "Priority", value: `P${newPriority}`, mono: true },
                  { key: "params", label: "Params", value: newParams.join(" · ") || "none", mono: true },
                  { key: "config", label: "Config", value: newFiles[0]?.name ?? "default", mono: true },
                  { key: "notes", label: "Notes", value: newNotes || "—" },
                ]}
              />
            </Stack>
          )}
        </Stack>
      </Drawer>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Delete this workspace?"
        footer={
          <>
            <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button
              variant="danger"
              onClick={() => {
                setConfirmOpen(false);
                toast("Workspace deletion scheduled — 24 h grace period", "fault");
              }}
            >
              Delete workspace
            </Button>
          </>
        }
      >
        “{wsName}” and its 14 runs will be permanently deleted after a 24-hour grace period. Members lose access
        immediately.
      </Dialog>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} groups={paletteGroups} />
    </div>
  );
}
