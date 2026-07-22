/**
 * Bezel — tokens.ts
 * Typed mirror of the SEMANTIC tier in tokens.css.
 * Components consume only these. Primitives (--bz-graphite-*, --bz-signal-*)
 * are deliberately not exported: if you need one, the semantic set is
 * missing a token — raise that instead of reaching around it.
 */

const semanticTokens = [
  // surfaces
  "surface-page",
  "surface-raised",
  "surface-overlay",
  "surface-well",
  "surface-hover",
  "surface-active",
  "surface-selected",
  // text
  "text-primary",
  "text-muted",
  "text-faint",
  "text-disabled",
  "text-accent",
  "text-on-accent",
  "text-on-danger",
  // borders
  "border-subtle",
  "border-default",
  "border-strong",
  // accent
  "accent",
  "accent-hover",
  "accent-active",
  "accent-tint",
  "focus",
  // danger
  "danger-fill",
  "danger-fill-hover",
  // statuses (lamp recipe: dot / text / tint / line)
  "status-ok-dot",
  "status-ok-text",
  "status-ok-tint",
  "status-ok-line",
  "status-caution-dot",
  "status-caution-text",
  "status-caution-tint",
  "status-caution-line",
  "status-fault-dot",
  "status-fault-text",
  "status-fault-tint",
  "status-fault-line",
  "status-neutral-dot",
  "status-neutral-text",
  "status-neutral-tint",
  "status-neutral-line",
  // data-viz (categorical slots are fixed-order; max four series)
  "viz-1",
  "viz-2",
  "viz-3",
  "viz-4",
  "viz-pos",
  "viz-neg",
  "viz-seq-lo",
  "viz-seq-hi",
  // signature
  "edge-highlight",
  "shadow-well",
  "shadow-overlay",
  "backdrop",
  // type
  "font-ui",
  "font-mono",
  "weight-regular",
  "weight-medium",
  "weight-semibold",
  "micro-size",
  "micro-line",
  "micro-tracking",
  "caption-size",
  "caption-line",
  "body-size",
  "body-line",
  "title-size",
  "title-line",
  "title-tracking",
  "heading-size",
  "heading-line",
  "heading-tracking",
  "display-size",
  "display-line",
  "display-tracking",
  // space (six steps)
  "space-1",
  "space-2",
  "space-3",
  "space-4",
  "space-5",
  "space-6",
  // shape
  "radius-control",
  "radius-container",
  "radius-full",
  // sizing
  "control-sm",
  "control-md",
  "row",
  "row-dense",
  "measure-form",
  // motion
  "motion-out",
  "motion-in",
  "ease",
  // layers
  "z-sticky",
  "z-dropdown",
  "z-overlay",
  "z-toast",
  "z-tooltip",
  // focus
  "focus-width",
  "focus-offset",
  // overlay panels
  "drawer-w",
  "palette-w",
] as const;

export type BzToken = (typeof semanticTokens)[number];
export type BzTokenVar = `--bz-${BzToken}`;

/** `bz("surface-raised")` → `"var(--bz-surface-raised)"` — type-checked. */
export function bz(token: BzToken): string {
  return `var(--bz-${token})`;
}

export const BZ_TOKENS: readonly BzToken[] = semanticTokens;

/** Spacing steps a Stack/Grid gap may take. Six. That is the point. */
export type BzSpace = 1 | 2 | 3 | 4 | 5 | 6;

export type BzTheme = "dark" | "light";

/** Dark is the designed default: light is opt-in via attribute. */
export function applyTheme(theme: BzTheme, root: HTMLElement = document.documentElement): void {
  if (theme === "light") root.setAttribute("data-bz-theme", "light");
  else root.removeAttribute("data-bz-theme");
}

/** Density remaps control and row heights only — not type, spacing, or
 *  border weight. "default" is the neutral, no-attribute state. */
export type BzDensity = "compact" | "default" | "comfortable";

export function applyDensity(density: BzDensity, root: HTMLElement = document.documentElement): void {
  if (density === "default") root.removeAttribute("data-bz-density");
  else root.setAttribute("data-bz-density", density);
}
