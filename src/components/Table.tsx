/**
 * Table — sortable, sticky header, row selection, dense variant.
 * Controlled throughout: sorting and selection state live with the caller.
 * Loading renders skeleton rows at true row height — no layout shift.
 *
 * Keyboard: sort headers and row checkboxes are native buttons/inputs in
 * tab order; sort toggles with Enter/Space. Header checkbox selects all /
 * clears (indeterminate when partial).
 *
 * When NOT to use: fewer than ~5 records with no comparison need
 * (KeyValue); content cards (Grid of Panels); editable grids — out of
 * v1 scope, raise it.
 */
import type { ReactNode } from "react";
import { Checkbox } from "./Checkbox";
import { Skeleton } from "./Skeleton";
import { Icon } from "./Icon";
import "./table.css";

export interface Column<T> {
  key: string;
  header: ReactNode;
  render: (row: T) => ReactNode;
  align?: "left" | "right";
  /** Numeric / ID column — mono, one type-step down. */
  mono?: boolean;
  sortable?: boolean;
  width?: string;
}

export interface SortState {
  key: string;
  dir: "asc" | "desc";
}

export interface TableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  dense?: boolean;
  sort?: SortState;
  onSortChange?: (sort: SortState) => void;
  /** Presence enables the selection column. */
  selectedKeys?: ReadonlySet<string>;
  onSelectedKeysChange?: (keys: Set<string>) => void;
  /** Row highlighted as the active record (detail view anchor). */
  activeKey?: string;
  loading?: boolean;
  loadingRows?: number;
  /** Shown when rows is empty and not loading. Usually an EmptyState. */
  empty?: ReactNode;
  "aria-label": string;
}

export function Table<T>({
  columns,
  rows,
  rowKey,
  dense = false,
  sort,
  onSortChange,
  selectedKeys,
  onSelectedKeysChange,
  activeKey,
  loading = false,
  loadingRows = 8,
  empty,
  "aria-label": ariaLabel,
}: TableProps<T>) {
  const selectable = selectedKeys != null && onSelectedKeysChange != null;
  const allKeys = rows.map(rowKey);
  const allSelected = selectable && rows.length > 0 && allKeys.every((k) => selectedKeys.has(k));
  const someSelected = selectable && allKeys.some((k) => selectedKeys.has(k));
  const colCount = columns.length + (selectable ? 1 : 0);

  function toggleAll() {
    if (!selectable) return;
    onSelectedKeysChange(allSelected ? new Set() : new Set(allKeys));
  }

  function toggleOne(key: string) {
    if (!selectable) return;
    const next = new Set(selectedKeys);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    onSelectedKeysChange(next);
  }

  function cycleSort(col: Column<T>) {
    if (!onSortChange) return;
    const dir: "asc" | "desc" = sort?.key === col.key && sort.dir === "asc" ? "desc" : "asc";
    onSortChange({ key: col.key, dir });
  }

  return (
    <div className="bz-table-wrap">
      <table className={["bz-table", dense ? "bz-table--dense" : ""].filter(Boolean).join(" ")} aria-label={ariaLabel}>
        <thead>
          <tr>
            {selectable && (
              <th className="bz-table__check-cell">
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected && !allSelected}
                  onChange={toggleAll}
                  aria-label={allSelected ? "Clear selection" : "Select all rows"}
                  disabled={loading || rows.length === 0}
                />
              </th>
            )}
            {columns.map((col) => {
              const sorted = sort?.key === col.key;
              return (
                <th
                  key={col.key}
                  style={col.width ? { width: col.width } : undefined}
                  className={col.align === "right" ? "bz-table__th--right" : undefined}
                  aria-sort={sorted ? (sort.dir === "asc" ? "ascending" : "descending") : undefined}
                >
                  {col.sortable && onSortChange ? (
                    <button type="button" className="bz-table__sort" onClick={() => cycleSort(col)}>
                      {col.header}
                      <Icon name={sorted ? (sort.dir === "asc" ? "chevron-up" : "chevron-down") : "sort"} />
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: loadingRows }, (_, i) => (
                <tr key={`skeleton-${i}`}>
                  {selectable && (
                    <td className="bz-table__check-cell">
                      <Skeleton width="14px" height="14px" />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className={col.align === "right" ? "bz-table__td--right" : undefined}>
                      <Skeleton width={i % 2 === 0 ? "70%" : "50%"} />
                    </td>
                  ))}
                </tr>
              ))
            : rows.map((row) => {
                const key = rowKey(row);
                const selected = selectable && selectedKeys.has(key);
                return (
                  <tr key={key} data-selected={selected || key === activeKey || undefined}>
                    {selectable && (
                      <td className="bz-table__check-cell">
                        <Checkbox
                          checked={selected}
                          onChange={() => toggleOne(key)}
                          aria-label={`Select row ${key}`}
                        />
                      </td>
                    )}
                    {columns.map((col) => {
                      const classes = [
                        col.align === "right" ? "bz-table__td--right" : "",
                        col.mono ? "bz-table__td--mono" : "",
                      ]
                        .filter(Boolean)
                        .join(" ");
                      return (
                        <td key={col.key} className={classes || undefined}>
                          {col.render(row)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
          {!loading && rows.length === 0 && empty != null && (
            <tr>
              <td className="bz-table__span-cell" colSpan={colCount}>
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
