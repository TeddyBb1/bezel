/**
 * Bezel Ops — the proof screen. One realistic dense page: records table
 * with filters, detail rail, settings form, confirmation dialog.
 * This file is a CONSUMER of the system: semantic tokens and components
 * only, no reaching into primitives.
 */
import { useMemo, useRef, useState } from "react";
import { applyTheme } from "../tokens/tokens";
import { Alert } from "../components/Alert";
import { Avatar } from "../components/Avatar";
import { Badge, type BadgeTone } from "../components/Badge";
import { Button } from "../components/Button";
import { Dialog } from "../components/Dialog";
import { Divider } from "../components/Divider";
import { EmptyState } from "../components/EmptyState";
import { FormField, Label } from "../components/Label";
import { Icon } from "../components/Icon";
import { Input } from "../components/Input";
import { KeyValue } from "../components/KeyValue";
import { PageHeader } from "../components/PageHeader";
import { Panel } from "../components/Panel";
import { Radio } from "../components/Radio";
import { Select } from "../components/Select";
import { Stack } from "../components/Stack";
import { Switch } from "../components/Switch";
import { Table, type Column, type SortState } from "../components/Table";
import { Tooltip } from "../components/Tooltip";
import { useToast } from "../components/Toast";
import { RUNS, STATUS_LABEL, formatDuration, formatTimestamp, type Run, type RunStatus } from "./data";
import "./demo.css";

const STATUS_TONE: Record<RunStatus, BadgeTone> = {
  completed: "ok",
  running: "neutral",
  failed: "fault",
  degraded: "caution",
  queued: "neutral",
};

const NAV = ["Overview", "Runs", "Records", "Users", "Settings"] as const;

export function App() {
  const { toast } = useToast();

  // chrome
  const [light, setLight] = useState(false);
  const [nav, setNav] = useState<(typeof NAV)[number]>("Runs");

  // table state
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | RunStatus>("all");
  const [sort, setSort] = useState<SortState>({ key: "startedAt", dir: "desc" });
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
  const [activeKey, setActiveKey] = useState<string>(RUNS[0].id);
  const [dense, setDense] = useState(false);
  const [loading, setLoading] = useState(false);
  const refreshTimer = useRef<number | undefined>(undefined);

  // settings form
  const [wsName, setWsName] = useState("Meridian Operations");
  const [timezone, setTimezone] = useState("UTC");
  const [notify, setNotify] = useState(true);
  const [retention, setRetention] = useState("90");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const rows = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    const filtered = RUNS.filter((run) => {
      if (statusFilter !== "all" && run.status !== statusFilter) return false;
      if (q === "") return true;
      return (
        run.id.toLocaleLowerCase().includes(q) ||
        run.pipeline.toLocaleLowerCase().includes(q) ||
        run.owner.toLocaleLowerCase().includes(q)
      );
    });
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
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
  }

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
    {
      key: "pipeline",
      header: "Pipeline",
      sortable: true,
      render: (run) => run.pipeline,
    },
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
      render: (run) => (
        <span className="demo-owner">
          <Avatar name={run.owner} size="sm" />
          {run.owner}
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
          <Switch
            checked={light}
            onCheckedChange={(next) => {
              setLight(next);
              applyTheme(next ? "light" : "dark");
            }}
          >
            Light theme
          </Switch>
          <div className="demo-user">
            <Avatar name="Teodor Baba" size="sm" />
            <span>Teodor Baba</span>
          </div>
        </div>
      </aside>

      <main className="demo-main">
        <PageHeader
          title="Pipeline runs"
          description="Execution history for Meridian Operations. Runs retry automatically; failed runs page the owning team."
          actions={
            <>
              <Tooltip label="Reload run history">
                <Button iconOnly aria-label="Refresh" onClick={refresh} loading={loading}>
                  <Icon name="refresh" />
                </Button>
              </Tooltip>
              <Button variant="primary" onClick={() => toast("Run queued — run_0a2b4c6d", "ok")}>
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
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div style={{ width: "150px" }}>
                <Select
                  bzSize="sm"
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as "all" | RunStatus)}
                >
                  <option value="all">All statuses</option>
                  {(Object.keys(STATUS_LABEL) as RunStatus[]).map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABEL[s]}
                    </option>
                  ))}
                </Select>
              </div>
              <Switch checked={dense} onCheckedChange={setDense}>
                Dense
              </Switch>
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

        <div className="demo-content">
          <Panel flush>
            <Table<Run>
              aria-label="Pipeline runs"
              columns={columns}
              rows={rows}
              rowKey={(run) => run.id}
              dense={dense}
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
          </Panel>

          <div className="demo-rail">
            <Panel title="Run detail">
              {activeRun ? (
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
                    { key: "owner", label: "Owner", value: activeRun.owner },
                    { key: "started", label: "Started", value: formatTimestamp(activeRun.startedAt), mono: true },
                    { key: "trigger", label: "Trigger", value: "schedule · every 15 min" },
                  ]}
                />
              ) : (
                <EmptyState title="No run selected" description="Choose a run ID from the table." />
              )}
            </Panel>
          </div>
        </div>

        <Panel title="Workspace settings" className="demo-settings">
          <Stack gap={4}>
            <Alert tone="caution" title="Retention changes apply at the next cycle">
              Shortening retention deletes older run history at 00:00 UTC. This cannot be undone.
            </Alert>

            <FormField
              label="Workspace name"
              htmlFor="ws-name"
              required
              hint="Shown in notifications and the audit log."
            >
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
                <div className="bz-caption bz-text-muted">
                  Deletes all runs, records, and members. There is no recovery.
                </div>
              </div>
              <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                Delete workspace
              </Button>
            </div>
          </Stack>
        </Panel>
      </main>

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
        “{wsName}” and its 14 runs will be permanently deleted after a 24-hour grace period. Members lose
        access immediately.
      </Dialog>
    </div>
  );
}
