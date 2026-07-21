/**
 * Icon — the entire Bezel glyph set. Eleven glyphs, 12px grid, drawn here.
 * No icon library; if a screen needs a glyph that isn't in this set,
 * that is a design decision, not an import.
 *
 * When NOT to use: never as the sole carrier of meaning — pair with a
 * visible or aria label. Never decoratively; if the UI reads fine
 * without it, delete it.
 */
import type { CSSProperties } from "react";

const PATHS = {
  "chevron-up": <path d="M2.5 7.5 6 4l3.5 3.5" />,
  "chevron-down": <path d="M2.5 4.5 6 8l3.5-3.5" />,
  "chevron-right": <path d="M4.5 2.5 8 6l-3.5 3.5" />,
  sort: <path d="M3.5 4.75 6 2.25l2.5 2.5M3.5 7.25 6 9.75l2.5 2.5" transform="translate(0 -1)" />,
  check: <path d="M2 6.5 4.75 9 10 3.5" />,
  minus: <path d="M2.5 6h7" />,
  x: <path d="M3 3l6 6M9 3l-6 6" />,
  search: (
    <>
      <circle cx="5.25" cy="5.25" r="3.25" />
      <path d="m10.5 10.5-2.9-2.9" />
    </>
  ),
  warning: (
    <>
      <path d="M6 1.5 11 10H1L6 1.5Z" />
      <path d="M6 4.75v2.5" />
      <path d="M6 8.9v.1" />
    </>
  ),
  plus: <path d="M6 2.5v7M2.5 6h7" />,
  refresh: (
    <>
      <path d="M10.25 6a4.25 4.25 0 1 1-1.24-3" />
      <path d="M9.25 1v2.25H7" />
    </>
  ),
} as const;

export type IconName = keyof typeof PATHS;

export interface IconProps {
  name: IconName;
  /** Defaults to 12 — the native grid. 16 for EmptyState only. */
  size?: 12 | 16;
  className?: string;
  style?: CSSProperties;
}

export function Icon({ name, size = 12, className, style }: IconProps) {
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
