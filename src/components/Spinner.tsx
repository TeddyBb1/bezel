/**
 * Spinner — indeterminate progress for a region. Pair with visible text
 * ("Loading runs…") — the spinner alone is not an announcement.
 *
 * When NOT to use: known content shapes (Skeleton — it reserves layout);
 * determinate work (ProgressBar); inside Button (it has its own).
 */
import "./spinner.css";

export interface SpinnerProps {
  size?: 12 | 16;
  className?: string;
}

export function Spinner({ size = 16, className }: SpinnerProps) {
  return (
    <span className={["bz-spinner", className ?? ""].filter(Boolean).join(" ")} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
        <path d="M14 8A6 6 0 0 0 8 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}
