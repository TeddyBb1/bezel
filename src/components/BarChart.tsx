/**
 * BarChart — grouped columns for magnitude across categories. Up to four
 * series (the validated palette cap — excess folds to "Other"). Marks
 * follow the system's chart contract: ≤24px columns, 4px rounded cap,
 * square at the baseline, 2px surface gaps, hairline solid gridlines,
 * per-column hover tooltip, legend only at ≥2 series.
 *
 * When NOT to use: change over time with many points (LineChart); parts
 * of a whole (a table with % — no pies in Bezel); a single headline
 * number (KpiTile).
 */
import { useLayoutEffect, useRef, useState } from "react";
import { VIZ_SERIES_TOKENS, capSeries, formatTick, niceTicks } from "./vizUtils";
import "./charts.css";

export interface BarChartProps {
  categories: string[];
  series: { name: string; values: number[] }[];
  height?: number;
  formatValue?: (v: number) => string;
  "aria-label": string;
}

const M = { top: 8, right: 8, bottom: 24, left: 40 };
const BAR_MAX = 24;
const GAP = 2;

export function BarChart({ categories, series, height = 220, formatValue = formatTick, "aria-label": ariaLabel }: BarChartProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [hover, setHover] = useState<{ cat: number; x: number; y: number } | null>(null);
  const capped = capSeries(series, "BarChart");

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
  const y = (v: number) => M.top + innerH * (1 - v / yMax);
  const band = categories.length > 0 ? innerW / categories.length : 0;
  const groupW = Math.min(capped.length * BAR_MAX + (capped.length - 1) * GAP, band * 0.7);
  const barW = capped.length > 0 ? (groupW - (capped.length - 1) * GAP) / capped.length : 0;

  /** Column with a 4px rounded cap, square at the baseline. */
  function barPath(x: number, top: number): string {
    const r = Math.min(4, barW / 2, M.top + innerH - top);
    const base = M.top + innerH;
    return `M${x} ${base} L${x} ${top + r} Q${x} ${top} ${x + r} ${top} L${x + barW - r} ${top} Q${x + barW} ${top} ${x + barW} ${top + r} L${x + barW} ${base} Z`;
  }

  return (
    <div ref={wrapRef} className="bz-chart">
      <svg height={height} role="img" aria-label={ariaLabel} onMouseLeave={() => setHover(null)}>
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
            {categories.map((cat, ci) => {
              const gx = M.left + ci * band + (band - groupW) / 2;
              return (
                <g key={cat}>
                  {capped.map((s, si) => {
                    const v = s.values[ci] ?? 0;
                    return (
                      <path
                        key={s.name}
                        d={barPath(gx + si * (barW + GAP), y(v))}
                        fill={VIZ_SERIES_TOKENS[si]}
                        opacity={hover != null && hover.cat !== ci ? 0.4 : 1}
                      />
                    );
                  })}
                  <text className="bz-chart__xlabel" x={M.left + ci * band + band / 2} y={height - 6} textAnchor="middle">
                    {cat}
                  </text>
                  {/* hit target: the whole band, larger than the marks */}
                  <rect
                    x={M.left + ci * band}
                    y={M.top}
                    width={band}
                    height={innerH}
                    fill="transparent"
                    onMouseEnter={() =>
                      setHover({
                        cat: ci,
                        x: M.left + ci * band + band / 2,
                        y: y(Math.max(...capped.map((s) => s.values[ci] ?? 0))),
                      })
                    }
                  />
                </g>
              );
            })}
          </>
        )}
      </svg>
      {hover && (
        <div
          className="bz-chart-tip"
          style={{
            left: Math.min(Math.max(hover.x, 60), Math.max(width - 80, 60)),
            top: hover.y,
            transform: "translate(-50%, calc(-100% - 8px))",
          }}
        >
          <div className="bz-chart-tip__title">{categories[hover.cat]}</div>
          {capped.map((s, si) => (
            <div key={s.name} className="bz-chart-tip__row">
              <span className="bz-chart-legend__swatch" style={{ background: VIZ_SERIES_TOKENS[si] }} />
              {s.name}
              <span className="bz-chart-tip__value">{formatValue(s.values[hover.cat] ?? 0)}</span>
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
