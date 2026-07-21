/**
 * Panel — the raised surface. Carries the signature bezel edge.
 * `flush` removes body padding (for tables that own their own edges).
 *
 * When NOT to use: nested inside another Panel (bezels don't stack —
 * restructure); as a hover-lift card (surfaces here do not float).
 */
import type { ReactNode } from "react";
import "./panel.css";

export interface PanelProps {
  title?: ReactNode;
  /** Right side of the header row. */
  actions?: ReactNode;
  flush?: boolean;
  className?: string;
  children: ReactNode;
}

export function Panel({ title, actions, flush = false, className, children }: PanelProps) {
  return (
    <section className={["bz-panel", flush ? "bz-panel--flush" : "", className ?? ""].filter(Boolean).join(" ")}>
      {(title != null || actions != null) && (
        <header className="bz-panel__header">
          {title != null && <h2 className="bz-panel__title">{title}</h2>}
          {actions != null && <div>{actions}</div>}
        </header>
      )}
      <div className="bz-panel__body">{children}</div>
    </section>
  );
}
