/**
 * ProgressBar — machine progress. Determinate (value 0–100) or
 * indeterminate. Tone follows meaning: accent while working, ok/caution/
 * fault for outcomes.
 *
 * When NOT to use: human position in a flow (Stepper); unknown short
 * waits (Spinner); as a meter of static capacity — raise a Meter
 * variant instead of repurposing this.
 */
import "./skeleton.css"; /* shares the reduced-motion pulse keyframes */
import "./progress.css";

export interface ProgressBarProps {
  /** 0–100; omit for indeterminate. */
  value?: number;
  tone?: "accent" | "ok" | "caution" | "fault";
  /** Show the mono % readout (determinate only). */
  showValue?: boolean;
  "aria-label": string;
}

export function ProgressBar({ value, tone = "accent", showValue = false, "aria-label": ariaLabel }: ProgressBarProps) {
  const indeterminate = value == null;
  const clamped = indeterminate ? 0 : Math.min(100, Math.max(0, value));
  return (
    <span
      className={[
        "bz-progress",
        tone !== "accent" ? `bz-progress--${tone}` : "",
        indeterminate ? "bz-progress--indeterminate" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : clamped}
    >
      <span className="bz-progress__track">
        <span className="bz-progress__fill" style={indeterminate ? undefined : { width: `${clamped}%` }} />
      </span>
      {showValue && !indeterminate && <span className="bz-progress__value">{Math.round(clamped)}%</span>}
    </span>
  );
}
