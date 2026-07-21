/**
 * Accordion — collapsible sections; one or many open (`multiple`).
 * No height animation on purpose: animating auto-height is jank
 * dressed as polish. The chevron turns; content appears.
 * Keyboard: triggers are buttons — Enter/Space toggle.
 *
 * When NOT to use: content users need simultaneously (Stack of
 * Panels); the primary content of a page (nothing important starts
 * hidden); a single section (a Panel with a title).
 */
import { useId, useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import "./accordion.css";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  multiple?: boolean;
  defaultOpen?: string[];
}

export function Accordion({ items, multiple = false, defaultOpen = [] }: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<Set<string>>(new Set(defaultOpen));

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else {
        if (!multiple) next.clear();
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="bz-accordion">
      {items.map((item) => {
        const expanded = open.has(item.id);
        return (
          <div key={item.id} className="bz-accordion__item">
            <button
              type="button"
              className="bz-accordion__trigger"
              aria-expanded={expanded}
              aria-controls={`${baseId}-panel-${item.id}`}
              onClick={() => toggle(item.id)}
            >
              {item.title}
              <span className="bz-accordion__chevron">
                <Icon name="chevron-down" />
              </span>
            </button>
            {expanded && (
              <div id={`${baseId}-panel-${item.id}`} className="bz-accordion__panel">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
