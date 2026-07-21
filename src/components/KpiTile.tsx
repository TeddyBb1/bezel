/**
 * KpiTile — one headline figure: engraved label, mono display value,
 * signed delta vs a named period, optional sparkline. Delta color is
 * direction × whether up is good — pass `upIsGood` accordingly
 * (failure rate: upIsGood={false}).
 *
 * Bezel deviation, on purpose: the value is mono (the system's "numbers
 * are first-class" identity), accepting that tabular digits run a touch
 * loose at display size.
 *
 * When NOT to use: more than ~4 tiles in a row (nothing reads as the
 * headline); values without meaning to compare (KeyValue); as a button.
 */
import { Sparkline } from "./Sparkline";
import "./kpi.css";

export interface KpiTileProps {
  label: string;
  value: string;
  delta?: {
    /** Formatted, signed: "+12%", "−0.8 pp". */
    text: string;
    /** vs what: "vs last 24 h". Screen-reader glue included. */
    period: string;
    direction: "up" | "down" | "flat";
    upIsGood?: boolean;
  };
  trend?: number[];
}

export function KpiTile({ label, value, delta, trend }: KpiTileProps) {
  const sentiment =
    delta == null || delta.direction === "flat"
      ? "flat"
      : (delta.direction === "up") === (delta.upIsGood ?? true)
        ? "good"
        : "bad";
  const sentimentToken = sentiment === "good" ? "var(--bz-viz-pos)" : sentiment === "bad" ? "var(--bz-viz-neg)" : undefined;

  return (
    <div className="bz-kpi">
      <div style={{ minWidth: 0 }}>
        <div className="bz-kpi__label">{label}</div>
        <div className="bz-kpi__value">{value}</div>
        {delta && (
          <div className="bz-kpi__delta" data-direction={sentiment}>
            <span aria-hidden="true">{delta.direction === "up" ? "▲" : delta.direction === "down" ? "▼" : "—"}</span>
            {delta.text}
            <span className="bz-kpi__delta-period">{delta.period}</span>
          </div>
        )}
      </div>
      {trend && <Sparkline data={trend} endColor={sentimentToken} />}
    </div>
  );
}
