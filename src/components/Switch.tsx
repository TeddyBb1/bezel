/**
 * Switch — instant-effect on/off. Button with role="switch".
 * States: hover, on/off, focus-visible, disabled.
 * Keyboard: Space/Enter toggles.
 *
 * When NOT to use: choices that take effect on submit (Checkbox);
 * anything with more than two states.
 */
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import "./toggle.css";

export interface SwitchProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "children" | "type" | "role"> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  children?: ReactNode;
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, onCheckedChange, className, children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={["bz-switch", className ?? ""].filter(Boolean).join(" ")}
      onClick={() => onCheckedChange(!checked)}
      {...rest}
    >
      <span className="bz-switch__track" aria-hidden="true">
        <span className="bz-switch__thumb" />
      </span>
      {children != null && <span>{children}</span>}
    </button>
  );
});
