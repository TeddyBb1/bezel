/** Demo data — pipeline runs for the Bezel Ops records screen.
 *  Owner names deliberately exercise diacritics (brief §0: locale). */

export type RunStatus = "completed" | "running" | "failed" | "degraded" | "queued";

export interface Run {
  id: string;
  pipeline: string;
  status: RunStatus;
  /** null while queued/running */
  durationMs: number | null;
  owner: string;
  startedAt: string; // ISO
}

export const RUNS: Run[] = [
  { id: "run_9f3k2m1c", pipeline: "ledger-reconcile", status: "completed", durationMs: 84_213, owner: "Anaïs Lefèvre", startedAt: "2026-07-21T09:14:03Z" },
  { id: "run_7b1x0q9d", pipeline: "invoice-ingest", status: "running", durationMs: null, owner: "Tomáš Dvořák", startedAt: "2026-07-21T09:11:47Z" },
  { id: "run_4h8w5n2e", pipeline: "risk-scoring", status: "failed", durationMs: 12_408, owner: "Zoë Okafor", startedAt: "2026-07-21T08:58:21Z" },
  { id: "run_2c6v9r7f", pipeline: "ledger-reconcile", status: "completed", durationMs: 91_002, owner: "Anaïs Lefèvre", startedAt: "2026-07-21T08:44:03Z" },
  { id: "run_8m3z1t4g", pipeline: "customer-sync", status: "degraded", durationMs: 312_950, owner: "Björn Þórsson", startedAt: "2026-07-21T08:31:38Z" },
  { id: "run_5j7p2s8h", pipeline: "invoice-ingest", status: "completed", durationMs: 47_331, owner: "Tomáš Dvořák", startedAt: "2026-07-21T08:12:09Z" },
  { id: "run_1d9y6u3j", pipeline: "payout-batch", status: "queued", durationMs: null, owner: "María José Rincón", startedAt: "2026-07-21T08:05:52Z" },
  { id: "run_6t2a8b5k", pipeline: "risk-scoring", status: "completed", durationMs: 9_876, owner: "Zoë Okafor", startedAt: "2026-07-21T07:52:16Z" },
  { id: "run_3q5e7c1m", pipeline: "customer-sync", status: "completed", durationMs: 288_114, owner: "Björn Þórsson", startedAt: "2026-07-21T07:30:44Z" },
  { id: "run_0w4r2v6n", pipeline: "payout-batch", status: "failed", durationMs: 634, owner: "María José Rincón", startedAt: "2026-07-21T07:18:27Z" },
  { id: "run_9k1n5x3p", pipeline: "ledger-reconcile", status: "completed", durationMs: 88_540, owner: "Anaïs Lefèvre", startedAt: "2026-07-21T07:02:11Z" },
  { id: "run_7s8f4h0q", pipeline: "invoice-ingest", status: "degraded", durationMs: 156_782, owner: "Tomáš Dvořák", startedAt: "2026-07-21T06:47:55Z" },
  { id: "run_5g6l9d2r", pipeline: "risk-scoring", status: "completed", durationMs: 11_204, owner: "Zoë Okafor", startedAt: "2026-07-21T06:29:32Z" },
  { id: "run_2p0j7m8s", pipeline: "customer-sync", status: "completed", durationMs: 301_477, owner: "Björn Þórsson", startedAt: "2026-07-21T06:04:18Z" },
];

export const STATUS_LABEL: Record<RunStatus, string> = {
  completed: "Completed",
  running: "Running",
  failed: "Failed",
  degraded: "Degraded",
  queued: "Queued",
};

export function formatDuration(ms: number | null): string {
  if (ms == null) return "—";
  if (ms < 1000) return `${ms} ms`;
  if (ms < 60_000) return `${(ms / 1000).toFixed(1)} s`;
  const m = Math.floor(ms / 60_000);
  const s = Math.round((ms % 60_000) / 1000);
  return `${m} m ${String(s).padStart(2, "0")} s`;
}

export function formatTimestamp(iso: string): string {
  return iso.replace("T", " ").replace("Z", "");
}

/* ---- KPI headline figures (12-point trends, hourly) ---- */

export interface Kpi {
  label: string;
  value: string;
  delta: { text: string; period: string; direction: "up" | "down" | "flat"; upIsGood?: boolean };
  trend: number[];
}

export const KPIS: Kpi[] = [
  {
    label: "Runs · 24 h",
    value: "1 284",
    delta: { text: "+12%", period: "vs prior 24 h", direction: "up", upIsGood: true },
    trend: [42, 48, 45, 52, 49, 55, 58, 54, 61, 59, 64, 68],
  },
  {
    label: "Failure rate",
    value: "4.7%",
    delta: { text: "−0.8 pp", period: "vs prior 24 h", direction: "down", upIsGood: false },
    trend: [6.8, 6.2, 6.5, 5.9, 5.6, 5.8, 5.2, 5.5, 5.1, 4.9, 4.8, 4.7],
  },
  {
    label: "P95 duration",
    value: "4 m 12 s",
    delta: { text: "+6%", period: "vs prior 24 h", direction: "up", upIsGood: false },
    trend: [228, 232, 236, 231, 240, 238, 245, 242, 248, 246, 250, 252],
  },
  {
    label: "Queue depth",
    value: "3",
    delta: { text: "0", period: "vs prior hour", direction: "flat" },
    trend: [5, 4, 6, 3, 4, 2, 3, 5, 2, 3, 4, 3],
  },
];

/* ---- Activity feed for the detail rail ---- */

export interface ActivityItem {
  id: string;
  at: string;
  text: string;
  /** Present while a long job runs — rendered as a ProgressBar. */
  progress?: number;
}

export const ACTIVITY: ActivityItem[] = [
  { id: "a1", at: "09:14:03", text: "run_9f3k2m1c completed in 1 m 24 s" },
  { id: "a2", at: "09:12:40", text: "History backfill to 2026-06-01", progress: 62 },
  { id: "a3", at: "09:11:47", text: "run_7b1x0q9d started by schedule" },
  { id: "a4", at: "08:58:35", text: "run_4h8w5n2e failed — exit 137, team paged" },
  { id: "a5", at: "08:44:03", text: "Retention policy applied: 90 days" },
];

export const PIPELINE_OPTIONS = [
  "ledger-reconcile",
  "invoice-ingest",
  "risk-scoring",
  "customer-sync",
  "payout-batch",
  "fx-rate-refresh",
  "chargeback-sweep",
  "kyc-recheck",
  "settlement-close",
].map((p) => ({ value: p, label: p }));
