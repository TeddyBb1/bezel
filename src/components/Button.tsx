/**
 * Button.
 * States: hover, active, focus-visible, disabled, loading (width-stable).
 * Keyboard: native button — Space/Enter.
 *
 * When NOT to use: navigation (use a link); more than one primary per
 * view; danger next to primary (danger buttons live behind a confirm
 * step, alone). Icon-only buttons require `aria-label`.
 */
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import "./button.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Renders a square icon-only button. Provide aria-label. */
  iconOnly?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "md", loading = false, iconOnly = false, disabled, children, className, type, ...rest },
  ref,
) {
  const classes = [
    "bz-button",
    `bz-button--${variant}`,
    `bz-button--${size}`,
    iconOnly ? "bz-button--icon" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type ?? "button"}
      className={classes}
      disabled={disabled || loading}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      <span className="bz-button__label" style={{ display: "inline-flex", alignItems: "center", gap: "inherit" }}>
        {children}
      </span>
      {loading && (
        <span className="bz-button__spinner" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
            <path d="M10.5 6A4.5 4.5 0 0 0 6 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      )}
    </button>
  );
});
