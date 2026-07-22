/**
 * CarSilhouette — line-art side profiles drawn in-house, in the spirit of
 * Bezel's own glyph set (stroke, round joins, currentColor). No image
 * assets, no icon library. Color comes from the parent (text-muted on a
 * recessed well). The accent is never used here — it is reserved for actions.
 */
import type { CarShape } from "../data";

const BODY: Record<CarShape, string> = {
  // top silhouette · underside with wheel arches
  sedan:
    "M12 48 L24 44 L52 42 L66 26 L98 26 L116 42 L146 44 L150 48 " +
    "M12 48 L12 58 L30 58 A14 14 0 0 1 58 58 L106 58 A14 14 0 0 1 134 58 L150 58 L150 48",
  hatch:
    "M12 48 L24 44 L50 42 L64 26 L100 26 L120 44 L132 44 L136 48 " +
    "M12 48 L12 58 L30 58 A14 14 0 0 1 58 58 L96 58 A14 14 0 0 1 124 58 L136 58 L136 48",
  micro:
    "M34 48 L44 40 L60 26 L96 26 L112 42 L124 44 L128 48 " +
    "M34 48 L34 58 L40 58 A14 14 0 0 1 68 58 L92 58 A14 14 0 0 1 120 58 L128 58 L128 48",
  scooter: "",
};

const WHEELS: Record<CarShape, { cx: number; cy: number; r: number }[]> = {
  sedan: [
    { cx: 44, cy: 58, r: 9 },
    { cx: 120, cy: 58, r: 9 },
  ],
  hatch: [
    { cx: 44, cy: 58, r: 9 },
    { cx: 110, cy: 58, r: 9 },
  ],
  micro: [
    { cx: 54, cy: 58, r: 9 },
    { cx: 106, cy: 58, r: 9 },
  ],
  scooter: [
    { cx: 40, cy: 54, r: 15 },
    { cx: 126, cy: 54, r: 15 },
  ],
};

export function CarSilhouette({ shape, className }: { shape: CarShape; className?: string }) {
  const wheels = WHEELS[shape];
  return (
    <svg
      className={className}
      viewBox="0 0 160 76"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shape === "scooter" ? (
        <>
          {/* deck, frame, seat post, handlebar */}
          <path d="M40 54 L96 54 Q112 54 116 42 L120 32 L100 32 Q88 32 84 44 L58 44" />
          <path d="M84 44 L66 24 L58 24" />
          <path d="M64 24 L82 22" />
          <path d="M96 30 L118 30" />
        </>
      ) : (
        <path d={BODY[shape]} />
      )}
      {shape !== "scooter" && <path d="M80 27 L80 42" strokeWidth="1.5" />}
      {wheels.map((w, i) => (
        <g key={i}>
          <circle cx={w.cx} cy={w.cy} r={w.r} />
          <circle cx={w.cx} cy={w.cy} r={w.r * 0.35} strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}
