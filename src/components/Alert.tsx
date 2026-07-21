/**
 * Alert — inline, contextual, persistent. Lives next to the thing it
 * concerns. Text must carry the meaning without the color.
 *
 * When NOT to use: transient confirmations (Toast); blocking decisions
 * (Dialog); page-level banners — v1 has none on purpose; if everything
 * is important, nothing is.
 */
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import "./alert.css";

export type AlertTone = "neutral" | "ok" | "caution" | "fault";

export interface AlertProps {
  tone?: AlertTone;
  title?: ReactNode;
  children: ReactNode;
}

export function Alert({ tone = "neutral", title, children }: AlertProps) {
  return (
    <div className={`bz-alert bz-alert--${tone}`} role={tone === "fault" ? "alert" : "status"}>
      <span className="bz-alert__icon">
        <Icon name={tone === "ok" ? "check" : "warning"} />
      </span>
      <div>
        {title != null && <div className="bz-alert__title">{title}</div>}
        <div className="bz-alert__body">{children}</div>
      </div>
    </div>
  );
}
