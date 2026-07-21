/**
 * Avatar — initials on graphite, optional image. One material for all
 * users; no per-user hue (that turns a dense table into confetti).
 *
 * When NOT to use: without an accessible name nearby — the avatar is
 * an anchor for the name, never its replacement.
 */
import "./avatar.css";

export interface AvatarProps {
  /** Full name; initials are derived (first + last token, diacritics kept). */
  name: string;
  src?: string;
  size?: "sm" | "md";
  className?: string;
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || parts[0] === "") return "?";
  const first = parts[0][0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? "") : "";
  return (first + last).toLocaleUpperCase();
}

export function Avatar({ name, src, size = "sm", className }: AvatarProps) {
  return (
    <span
      className={["bz-avatar", `bz-avatar--${size}`, className ?? ""].filter(Boolean).join(" ")}
      role="img"
      aria-label={name}
    >
      {src ? <img src={src} alt="" /> : initialsOf(name)}
    </span>
  );
}
