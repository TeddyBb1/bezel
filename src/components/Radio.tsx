/**
 * Radio — native input, visually replaced. Group by `name`.
 * States: hover, checked, focus-visible, disabled.
 * Keyboard: native — arrows move within the group, Space selects.
 *
 * When NOT to use: more than ~5 options (Select); options that are not
 * mutually exclusive (Checkbox); binary on/off (Switch).
 */
import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import "./toggle.css";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
  children?: ReactNode;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { className, children, ...rest },
  ref,
) {
  return (
    <label className={["bz-radio", className ?? ""].filter(Boolean).join(" ")}>
      <input ref={ref} type="radio" className="bz-radio__input" {...rest} />
      <span className="bz-radio__dot" aria-hidden="true" />
      {children != null && <span>{children}</span>}
    </label>
  );
});
