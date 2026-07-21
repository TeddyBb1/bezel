/**
 * Kbd — keyboard key cap. For shortcut hints in menus, palettes, tooltips.
 *
 * When NOT to use: as a button (it is inert); for anything other than
 * literal keys or chords.
 */
import type { ReactNode } from "react";
import "./kbd.css";

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="bz-kbd">{children}</kbd>;
}
