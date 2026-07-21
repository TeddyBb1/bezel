/**
 * LineChart — change over time, up to four series. 2px round-joined
 * lines; hover raises a crosshair with 8px markers ringed in surface
 * color and a tooltip of all values at that point; legend at ≥2 series.
 *
 * When NOT to use: few categories compared by size (BarChart); a dense
 * trend inside a stat (Sparkline); two measures of different scale on
 * one plot — never dual-axis; make two charts.
 */
import { useLayoutEffect, useRef, useState } from "react";
import { VIZ_SERIES_TOKENS, capSeries, formatTick, niceTicks } from "./vizUtils";
import "./charts.css";

export interface LineChartProps {
  /** X labels; every series has one value per label. */
  labels: string[];
  series: { name: string; values: number[] }[];
  height?: number;
  formatValue?: (v: number) => string;
  "aria-label": string;
}

const M = { top: 8, right: 12, bottom: 24, left: 40 };

export function LineChart({ labels, series, height = 220, formatValue = formatTick, "aria-label": ariaLabel }: LineChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const capped = capSeries(series, "LineChart");

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const innerW = Math.max(0, width - M.left - M.right);
  const innerH = height - M.top - M.bottom;
  const ticks = niceTicks(Math.max(...capped.flatMap((s) => s.values), 0));
  const yMax = ticks[ticks.length - 1] || 1;
  const x = (i: number) => M.left + (labels.length > 1 ? (innerW * i) / (labels.length - 1) : innerW / 2);
  const y = (v: number) => M.top + innerH * (1 - v / yMax);

  function onMove(e: React.MouseEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const i = Math.round(((px - M.left) / Math.max(innerW, 1)) * (labels.length - 1));
    setHoverIdx(Math.min(Math.max(i, 0), labels.length - 1));
  }

  // label every point only when few; otherwise first/mid/last
  const labelStep = labels.length > 8 ? Math.ceil(labels.length / 4) : 1;

  return (
    <div ref={wrapRef} className="bz-chart">
      <svg height={height} role="img" aria-label={ariaLabel} onMouseMove={onMove} onMouseLeave={() => setHoverIdx(null)}>
        {width > 0 && (
          <>
            {ticks.map((t) => (
              <g key={t}>
                <line
                  className={t === 0 ? "bz-chart__baseline" : "bz-chart__grid"}
                  x1={M.left}
                  x2={width - M.right}
                  y1={y(t)}
                  y2={y(t)}
                />
                <text className="bz-chart__tick" x={M.left - 6} y={y(t) + 3} textAnchor="end">
                  {formatTick(t)}
                </text>
              </g>
            ))}
            {labels.map(
              (label, i) =>
                i % labelStep === 0 && (
                  <text
                    key={label + i}
                    className="bz-chart__xlabel"
                    x={x(i)}
                    y={height - 6}
                    textAnchor={i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"}
                  >
                    {label}
                  </text>
                ),
            )}
            {hoverIdx != null && (
              <line className="bz-chart__crosshair" x1={x(hoverIdx)} x2={x(hoverIdx)} y1={M.top} y2={M.top + innerH} />
            )}
            {capped.map((s, si) => (
              <path
                key={s.name}
                d={s.values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")}
                fill="none"
                stroke={VIZ_SERIES_TOKENS[si]}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
            {hoverIdx != null &&
              capped.map((s, si) => (
                <g key={s.name}>
                  {/* 2px surface ring keeps the marker legible on the line */}
                  <circle cx={x(hoverIdx)} cy={y(s.values[hoverIdx] ?? 0)} r="6" fill="var(--bz-surface-raised)" />
                  <circle cx={x(hoverIdx)} cy={y(s.values[hoverIdx] ?? 0)} r="4" fill={VIZ_SERIES_TOKENS[si]} />
                </g>
              ))}
          </>
        )}
      </svg>
      {hoverIdx != null && (
        <div
          className="bz-chart-tip"
          style={{
            left: Math.min(Math.max(x(hoverIdx), 60), Math.max(width - 80, 60)),
            top: M.top,
            transform: "translate(-50%, calc(-100% - 4px))",
          }}
        >
          <div className="bz-chart-tip__title">{labels[hoverIdx]}</div>
          {capped.map((s, si) => (
            <div key={s.name} className="bz-chart-tip__row">
              <span className="bz-chart-legend__swatch" style={{ background: VIZ_SERIES_TOKENS[si] }} />
              {s.name}
              <span className="bz-chart-tip__value">{formatValue(s.values[hoverIdx] ?? 0)}</span>
            </div>
          ))}
        </div>
      )}
      {capped.length >= 2 && (
        <div className="bz-chart-legend">
          {capped.map((s, si) => (
            <span key={s.name} className="bz-chart-legend__item">
              <span className="bz-chart-legend__swatch" style={{ background: VIZ_SERIES_TOKENS[si] }} />
              {s.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
