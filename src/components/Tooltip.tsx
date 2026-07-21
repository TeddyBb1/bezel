/**
 * Tooltip — label on hover and keyboard focus, 350ms intent delay,
 * positioned above the anchor. v1 does not flip at viewport edges —
 * place anchors accordingly; if you need flipping, raise it.
 *
 * When NOT to use: content the user must read to proceed (put it in
 * the UI); interactive content (Dialog); restating a visible label.
 */
import { useId, useRef, useState, type ReactNode } from "react";
import "./tooltip.css";

export interface TooltipProps {
  label: ReactNode;
  children: ReactNode;
}

const OPEN_DELAY_MS = 350;

export function Tooltip({ label, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const id = useId();

  function show() {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), OPEN_DELAY_MS);
  }

  function hide() {
    window.clearTimeout(timer.current);
    setOpen(false);
  }

  return (
    <span
      className="bz-tooltip-anchor"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={() => setOpen(true)}
      onBlur={hide}
      aria-describedby={open ? id : undefined}
    >
      {children}
      <span role="tooltip" id={id} className="bz-tooltip" data-open={open}>
        {label}
      </span>
    </span>
  );
}
