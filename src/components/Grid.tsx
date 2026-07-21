/**
 * Grid — two-dimensional layout. Columns as a count or template string;
 * gap only from the six-step scale.
 *
 * When NOT to use: one-dimensional flow (Stack); table data (Table —
 * a grid of divs has no header semantics, no sort, no selection).
 */
import type { CSSProperties, ReactNode } from "react";
import type { BzSpace } from "../tokens/tokens";
import "./layout.css";

export interface GridProps {
  /** A column count (equal tracks) or a grid-template-columns string. */
  columns: number | string;
  gap?: BzSpace;
  className?: string;
  children: ReactNode;
}

export function Grid({ columns, gap, className, children }: GridProps) {
  const style: CSSProperties = {
    gridTemplateColumns: typeof columns === "number" ? `repeat(${columns}, minmax(0, 1fr))` : columns,
  };
  const classes = ["bz-grid", gap ? `bz-grid--gap-${gap}` : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
}
