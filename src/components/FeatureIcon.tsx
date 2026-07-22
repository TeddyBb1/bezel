/**
 * FeatureIcon — a few extra line glyphs the marketing sections need that
 * aren't in Bezel's core 11-glyph set. Same drawing language: 24px grid,
 * stroke, round joins, currentColor. Used decoratively beside a label, so
 * always aria-hidden — the label carries the meaning.
 */
import type { Feature } from "../data";

const PATHS: Record<Feature["icon"], JSX.Element> = {
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.2 2.8 7.6 7 9 4.2-1.4 7-4.8 7-9V6l-7-3Z" />
      <path d="M9 11.5 11.2 14 15.5 9.5" />
    </>
  ),
  fuel: (
    <>
      <path d="M5 20V6a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v14" />
      <path d="M4 20h11" />
      <path d="M7 10h5" />
      <path d="M14 8l3 3v6a2 2 0 0 0 2 2 2 2 0 0 0 2-2v-8l-3-3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3.5v17l2-1.3 2 1.3 2-1.3 2 1.3 2-1.3 2 1.3v-17l-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3Z" />
      <path d="M9 9h6M9 12.5h6" />
    </>
  ),
  wheel: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5V9M4.6 16.2 9.5 13.5M19.4 16.2 14.5 13.5" />
    </>
  ),
  phone: (
    <path d="M7 3.5H9.2l1.3 3.3-1.6 1.2a11 11 0 0 0 5.1 5.1l1.2-1.6 3.3 1.3V16c0 2.5-2.6 4.3-4.9 3.6A15.5 15.5 0 0 1 3.4 8.4C2.7 6.1 4.5 3.5 7 3.5Z" />
  ),
};

export function FeatureIcon({ name }: { name: Feature["icon"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
