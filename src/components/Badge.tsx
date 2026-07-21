/**
 * Badge — the status lamp. Four tones: neutral, ok, caution, fault.
 * There is deliberately no "info" tone and no accent badge — informational
 * is neutral, and the accent marks actions, not states.
 *
 * When NOT to use: as a button (it is not interactive); for counts
 * (use plain mono text); more than one lamp per table row.
 */
import type { ReactNode } from "react";
import "./badge.css";

export type BadgeTone = "neutral" | "ok" | "caution" | "fault";

export interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = "neutral", children, className }: BadgeProps) {
  return (
    <span className={["bz-badge", `bz-badge--${tone}`, className ?? ""].filter(Boolean).join(" ")}>
      <span className="bz-badge__dot" aria-hidden="true" />
      {children}
    </span>
  );
}
