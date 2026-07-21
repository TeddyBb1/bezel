/**
 * Stack — one-dimensional layout. Gap only from the six-step scale.
 *
 * When NOT to use: two-dimensional layout (Grid); when children need
 * individual margins — that is the signal your composition is wrong.
 */
import type { CSSProperties, ElementType, ReactNode } from "react";
import type { BzSpace } from "../tokens/tokens";
import "./layout.css";

export interface StackProps {
  direction?: "column" | "row";
  gap?: BzSpace;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  wrap?: boolean;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Stack({
  direction = "column",
  gap,
  align,
  justify,
  wrap = false,
  as: Tag = "div",
  className,
  children,
}: StackProps) {
  const classes = [
    "bz-stack",
    `bz-stack--${direction}`,
    gap ? `bz-stack--gap-${gap}` : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const style: CSSProperties = {};
  if (align) style.alignItems = align;
  if (justify) style.justifyContent = justify;
  if (wrap) style.flexWrap = "wrap";

  return (
    <Tag className={classes} style={style}>
      {children}
    </Tag>
  );
}
