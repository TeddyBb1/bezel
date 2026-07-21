/**
 * Tag — inert value chip: applied filters, parameters, labels. `mono`
 * for key=value pairs. Removable when onRemove is passed.
 * Keyboard: the remove button is a real button in tab order.
 *
 * When NOT to use: status (Badge — lamps carry state, tags carry
 * values); actions (Button); one permanent label (plain text).
 */
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import "./tag.css";

export interface TagProps {
  children: ReactNode;
  mono?: boolean;
  onRemove?: () => void;
  /** Accessible name for the remove button, e.g. `Remove filter env=prod`. */
  removeLabel?: string;
}

export function Tag({ children, mono = false, onRemove, removeLabel = "Remove" }: TagProps) {
  return (
    <span className={["bz-tag", mono ? "bz-tag--mono" : ""].filter(Boolean).join(" ")}>
      {children}
      {onRemove && (
        <button type="button" className="bz-tag__remove" onClick={onRemove} aria-label={removeLabel}>
          <Icon name="x" />
        </button>
      )}
    </span>
  );
}
