/**
 * Divider — 1px subtle rule.
 *
 * When NOT to use: between items already separated by a gap token —
 * pick spacing or a rule, never both.
 */
import "./layout.css";

export interface DividerProps {
  vertical?: boolean;
  className?: string;
}

export function Divider({ vertical = false, className }: DividerProps) {
  if (vertical) {
    return (
      <div
        className={["bz-divider", "bz-divider--vertical", className ?? ""].filter(Boolean).join(" ")}
        role="separator"
        aria-orientation="vertical"
      />
    );
  }
  return <hr className={["bz-divider", className ?? ""].filter(Boolean).join(" ")} />;
}
