/**
 * Checkbox — native input, visually replaced. Supports indeterminate.
 * States: hover, checked, indeterminate, focus-visible, disabled.
 * Keyboard: native — Space toggles.
 *
 * When NOT to use: instant-effect settings (Switch — checkbox implies a
 * form that gets submitted); mutually exclusive choice (Radio).
 */
import { forwardRef, useEffect, useRef, type InputHTMLAttributes, type ReactNode } from "react";
import { Icon } from "./Icon";
import "./toggle.css";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
  indeterminate?: boolean;
  children?: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { indeterminate = false, className, children, ...rest },
  ref,
) {
  const innerRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (innerRef.current) innerRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={["bz-check", className ?? ""].filter(Boolean).join(" ")}>
      <input
        ref={(node) => {
          innerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        type="checkbox"
        className="bz-check__input"
        {...rest}
      />
      <span className="bz-check__box" aria-hidden="true">
        <Icon name={indeterminate ? "minus" : "check"} />
      </span>
      {children != null && <span>{children}</span>}
    </label>
  );
});
