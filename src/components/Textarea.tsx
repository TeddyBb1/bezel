/**
 * Textarea — multi-line entry in a recessed well. Vertical resize only,
 * so columns never break.
 * States: hover, focus-visible, disabled, invalid.
 *
 * When NOT to use: single-line values (Input); structured data —
 * comma-separated lists in a textarea are a schema crime (use Tag/
 * Combobox); rich text — out of scope, raise it.
 */
import { forwardRef, type TextareaHTMLAttributes } from "react";
import "./field.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, className, rows = 3, ...rest },
  ref,
) {
  return (
    <span className={["bz-field", "bz-field--textarea", className ?? ""].filter(Boolean).join(" ")}>
      <textarea ref={ref} className="bz-field__control" rows={rows} aria-invalid={invalid || undefined} {...rest} />
    </span>
  );
});
