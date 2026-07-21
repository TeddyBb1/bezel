/**
 * Sparkline — a 12-point trend whisper inside a KpiTile. The line is
 * neutral (identity is the tile's, not a series); the endpoint dot takes
 * the delta color with a 2px surface ring. Decorative to a screen
 * reader — the tile's value and delta carry the information.
 *
 * When NOT to use: as a chart (no axes, no tooltip — if the trend is
 * the story, build a real chart); more than one series (this is a
 * single-series form by definition).
 */
import "./kpi.css";

export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  /** Endpoint dot color. Pass the delta direction's token. */
  endColor?: string;
}

export function Sparkline({ data, width = 96, height = 28, endColor }: SparklineProps) {
  if (data.length < 2) return null;
  const pad = 4;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const step = (width - pad * 2) / (data.length - 1);
  const points = data.map((v, i) => {
    const x = pad + i * step;
    const y = pad + (1 - (v - min) / span) * (height - pad * 2);
    return [x, y] as const;
  });
  const path = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [ex, ey] = points[points.length - 1];

  return (
    <svg className="bz-kpi__trend" width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* 2px surface ring so the dot stays legible on the line */}
      <circle cx={ex} cy={ey} r="5" fill="var(--bz-surface-raised)" />
      <circle cx={ex} cy={ey} r="3" fill={endColor ?? "currentColor"} />
    </svg>
  );
}
