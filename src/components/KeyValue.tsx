/**
 * KeyValue — definition list with engraved keys. The detail-view
 * counterpart to a table row.
 *
 * When NOT to use: more than ~10 pairs (group into Panels); values
 * needing comparison across records (Table).
 */
import type { ReactNode } from "react";
import "./keyvalue.css";

export interface KeyValueItem {
  key: string;
  label: ReactNode;
  value: ReactNode;
  /** IDs, timestamps, amounts. */
  mono?: boolean;
}

export interface KeyValueProps {
  items: KeyValueItem[];
  className?: string;
}

export function KeyValue({ items, className }: KeyValueProps) {
  return (
    <dl className={["bz-keyvalue", className ?? ""].filter(Boolean).join(" ")}>
      {items.map((item) => (
        <div key={item.key} style={{ display: "contents" }}>
          <dt>{item.label}</dt>
          <dd className={item.mono ? "bz-keyvalue__value--mono" : undefined}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
