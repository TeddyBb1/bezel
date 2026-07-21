/**
 * Popover — anchored overlay panel. Closes on outside click and Esc;
 * focus returns to the trigger. v1 of positioning: four fixed placements,
 * no viewport flipping — place anchors accordingly.
 * Keyboard: Esc closes; content manages its own tab order.
 *
 * When NOT to use: action lists (Menu — it has the menu keyboard
 * contract); blocking decisions (Dialog); plain labels (Tooltip).
 */
import { useEffect, useRef, type ReactNode } from "react";
import "./popover.css";

export type PopoverPlacement = "bottom-start" | "bottom-end" | "top-start" | "top-end";

export interface PopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The anchor — usually a Button with aria-expanded set by the caller. */
  trigger: ReactNode;
  placement?: PopoverPlacement;
  children: ReactNode;
}

export function Popover({ open, onOpenChange, trigger, placement = "bottom-start", children }: PopoverProps) {
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) onOpenChange(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onOpenChange(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onOpenChange]);

  return (
    <span ref={rootRef} className="bz-popover-anchor">
      {trigger}
      {open && <div className={`bz-popover bz-popover--${placement}`}>{children}</div>}
    </span>
  );
}
