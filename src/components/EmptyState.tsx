/**
 * EmptyState — quiet, working-size, actionable. Never a marketing hero.
 * Says what is absent, why, and the one way out.
 *
 * When NOT to use: loading (Skeleton — absence of data is not "no
 * data yet"); errors (Alert — a fault is not an empty set).
 */
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import "./emptystate.css";

export interface EmptyStateProps {
  icon?: IconName;
  title: ReactNode;
  description?: ReactNode;
  /** One action, usually a secondary Button. Never primary. */
  action?: ReactNode;
}

export function EmptyState({ icon = "search", title, description, action }: EmptyStateProps) {
  return (
    <div className="bz-empty">
      <div className="bz-empty__glyph">
        <Icon name={icon} size={16} />
      </div>
      <div className="bz-empty__title">{title}</div>
      {description != null && <div className="bz-empty__description">{description}</div>}
      {action != null && <div className="bz-empty__action">{action}</div>}
    </div>
  );
}
