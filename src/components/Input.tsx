/**
 * Input — single-line text entry, rendered as a recessed well.
 * States: hover, focus-visible (border + ring), disabled, invalid.
 * Keyboard: native input.
 *
 * When NOT to use: multi-line content (no Textarea in v1 — raise it);
 * values chosen from a known set (Select); on/off (Switch/Checkbox).
 */
import { forwardRef, type InputHTMLAttributes } from "react";
import { Icon, type IconName } from "./Icon";
import "./field.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  size?: never; // native size attr excluded — use bzSize
  bzSize?: "sm" | "md";
  /** Mono entry — IDs, amounts, codes. */
  mono?: boolean;
  icon?: IconName;
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { bzSize = "md", mono = false, icon, invalid, className, ...rest },
  ref,
) {
  const classes = [
    "bz-field",
    bzSize === "sm" ? "bz-field--sm" : "",
    mono ? "bz-field--mono" : "",
    icon ? "bz-field--with-icon" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      {icon && (
        <span className="bz-field__icon">
          <Icon name={icon} />
        </span>
      )}
      <input ref={ref} className="bz-field__control" aria-invalid={invalid || undefined} {...rest} />
    </span>
  );
});
