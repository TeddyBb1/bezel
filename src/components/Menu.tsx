/**
 * Menu — dropdown action list. Full menu keyboard contract: open focuses
 * the first item; Arrow keys cycle, Home/End jump, Esc closes and
 * returns focus to the trigger, Enter/Space activates.
 *
 * When NOT to use: choosing a value that stays chosen (Select/Combobox);
 * two actions or fewer (just show the buttons); navigation (links).
 */
import { cloneElement, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import "./menu.css";

export interface MenuItem {
  id: string;
  label: ReactNode;
  icon?: IconName;
  /** Right-aligned hint, e.g. a Kbd. */
  hint?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  /** Draws a separator above this item. */
  section?: boolean;
  onSelect: () => void;
}

export interface MenuProps {
  /** Trigger element; Menu injects onClick/aria-expanded/aria-haspopup. */
  trigger: ReactElement;
  items: MenuItem[];
  placement?: "bottom-start" | "bottom-end";
}

export function Menu({ trigger, items, placement = "bottom-start" }: MenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const triggerWrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const buttons = () =>
      Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>(".bz-menu__item:not(:disabled)") ?? []);
    buttons()[0]?.focus();

    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      const list = buttons();
      const idx = list.indexOf(document.activeElement as HTMLButtonElement);
      if (e.key === "Escape") {
        setOpen(false);
        triggerWrapRef.current?.querySelector<HTMLElement>("button, [tabindex]")?.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        list[(idx + 1) % list.length]?.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        list[(idx - 1 + list.length) % list.length]?.focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        list[0]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        list[list.length - 1]?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <span ref={rootRef} className="bz-menu-anchor">
      <span ref={triggerWrapRef} style={{ display: "inline-flex" }}>
        {cloneElement(trigger as ReactElement<Record<string, unknown>>, {
          onClick: () => setOpen((v) => !v),
          "aria-expanded": open,
          "aria-haspopup": "menu",
        })}
      </span>
      {open && (
        <ul ref={listRef} role="menu" className={`bz-menu bz-menu--${placement}`}>
          {items.map((item) => (
            <li key={item.id} role="none">
              {item.section && <div className="bz-menu__separator" role="separator" />}
              <button
                type="button"
                role="menuitem"
                className={["bz-menu__item", item.danger ? "bz-menu__item--danger" : ""].filter(Boolean).join(" ")}
                disabled={item.disabled}
                tabIndex={-1}
                onClick={() => {
                  setOpen(false);
                  item.onSelect();
                }}
              >
                {item.icon && (
                  <span className="bz-icon-lead">
                    <Icon name={item.icon} />
                  </span>
                )}
                {item.label}
                {item.hint != null && <span className="bz-menu__hint">{item.hint}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </span>
  );
}
