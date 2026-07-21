/**
 * Select — native <select> in Bezel clothing. Deliberately native in v1:
 * a custom listbox buys styling of the popup at the cost of every
 * keyboard/screen-reader behavior the OS already ships. Not worth it yet.
 * States: hover, focus-visible, disabled, invalid.
 * Keyboard: native — arrows, type-ahead, Home/End.
 *
 * When NOT to use: more than ~15 options without grouping (needs a
 * combobox — out of v1 scope); binary choice (Switch or Radio).
 */
import { forwardRef, type SelectHTMLAttributes } from "react";
import { Icon } from "./Icon";
import "./field.css";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  bzSize?: "sm" | "md";
  invalid?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { bzSize = "md", invalid, className, children, ...rest },
  ref,
) {
  const classes = ["bz-field", "bz-field--select", bzSize === "sm" ? "bz-field--sm" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      <select ref={ref} className="bz-field__control" aria-invalid={invalid || undefined} {...rest}>
        {children}
      </select>
      <span className="bz-field__chevron">
        <Icon name="chevron-down" />
      </span>
    </span>
  );
});
