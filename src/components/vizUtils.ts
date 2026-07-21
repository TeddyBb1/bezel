/** Shared chart math + the series-color contract. Not exported from the
 *  package root — charts are the public API, this is their workshop. */

export const VIZ_SERIES_TOKENS = ["var(--bz-viz-1)", "var(--bz-viz-2)", "var(--bz-viz-3)", "var(--bz-viz-4)"] as const;

/** Bezel caps categorical series at four — validated as a set. Excess
 *  series are dropped with a console warning; fold them to "Other". */
export function capSeries<T>(series: T[], chart: string): T[] {
  if (series.length > VIZ_SERIES_TOKENS.length) {
    console.warn(
      `[bezel-ui] ${chart}: ${series.length} series given; the validated categorical palette caps at ${VIZ_SERIES_TOKENS.length}. ` +
        `Extra series were dropped — fold them into "Other" or facet into small multiples.`,
    );
    return series.slice(0, VIZ_SERIES_TOKENS.length);
  }
  return series;
}

/** Clean axis ticks: 0-based, rounded to 1/2/2.5/5 × 10^n steps. */
export function niceTicks(maxValue: number, count = 4): number[] {
  if (maxValue <= 0) return [0, 1];
  const rough = maxValue / count;
  const mag = 10 ** Math.floor(Math.log10(rough));
  const norm = rough / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  const top = Math.ceil(maxValue / step) * step;
  const ticks: number[] = [];
  for (let v = 0; v <= top + step / 2; v += step) ticks.push(v);
  return ticks;
}

export function formatTick(v: number): string {
  if (Math.abs(v) >= 1_000_000) return `${(v / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (Math.abs(v) >= 1_000) return `${(v / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(Math.round(v * 100) / 100);
}
