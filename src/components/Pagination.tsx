/**
 * Pagination — page controls for tables. Windowed numbers (1 … n … last),
 * prev/next always present.
 * Keyboard: every control is a real button in tab order.
 *
 * When NOT to use: content feeds (infinite scroll belongs there, never
 * on data tables — operators need stable positions); under one page
 * (render nothing — the component does this for you).
 */
import { Button } from "./Button";
import { Icon } from "./Icon";
import "./pagination.css";

export interface PaginationProps {
  page: number; // 1-based
  pageCount: number;
  onPageChange: (page: number) => void;
}

function windowed(page: number, count: number): (number | "…")[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const pages = new Set<number>([1, count, page - 1, page, page + 1]);
  const list = [...pages].filter((p) => p >= 1 && p <= count).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  let prev = 0;
  for (const p of list) {
    if (p - prev > 1) out.push("…");
    out.push(p);
    prev = p;
  }
  return out;
}

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  if (pageCount <= 1) return null;
  return (
    <nav aria-label="Pagination" className="bz-pagination">
      <Button size="sm" variant="ghost" iconOnly aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        <Icon name="chevron-right" style={{ transform: "rotate(180deg)" }} />
      </Button>
      {windowed(page, pageCount).map((p, i) =>
        p === "…" ? (
          <span key={`e-${i}`} className="bz-pagination__ellipsis" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className="bz-pagination__page"
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ),
      )}
      <Button size="sm" variant="ghost" iconOnly aria-label="Next page" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>
        <Icon name="chevron-right" />
      </Button>
    </nav>
  );
}
