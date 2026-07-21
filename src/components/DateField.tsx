/**
 * DateField — native date input in Bezel clothing, mono because a date
 * is data. Native on purpose: the OS calendar beats a hand-rolled one on
 * keyboard, locale, and screen readers. A designed calendar popover is a
 * v3 item, not an improvisation.
 * Keyboard: native — arrows per segment, typing digits.
 *
 * When NOT to use: date ranges (two DateFields, from/to); approximate
 * dates ("Q3") — that is a Select.
 */
import { forwardRef, type InputHTMLAttributes } from "react";
import "./field.css";

export interface DateFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  invalid?: boolean;
}

export const DateField = forwardRef<HTMLInputElement, DateFieldProps>(function DateField(
  { invalid, className, ...rest },
  ref,
) {
  return (
    <span className={["bz-field", "bz-field--date", className ?? ""].filter(Boolean).join(" ")}>
      <input ref={ref} type="date" className="bz-field__control" aria-invalid={invalid || undefined} {...rest} />
    </span>
  );
});
