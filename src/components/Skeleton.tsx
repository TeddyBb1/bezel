/**
 * Skeleton — sized stand-in for loading content. Dimensions come from
 * the content being replaced (that is data, not styling — the one place
 * a size prop is legitimate).
 *
 * When NOT to use: unknown-duration background refreshes of data already
 * on screen (keep the stale data visible); empty results (EmptyState).
 */
import "./skeleton.css";

export interface SkeletonProps {
  /** CSS width, e.g. "70%" or "120px". */
  width?: string;
  /** CSS height; defaults to a text line. */
  height?: string;
  circle?: boolean;
  className?: string;
}

export function Skeleton({ width = "100%", height = "12px", circle = false, className }: SkeletonProps) {
  return (
    <span
      className={["bz-skeleton", circle ? "bz-skeleton--circle" : "", className ?? ""].filter(Boolean).join(" ")}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}
