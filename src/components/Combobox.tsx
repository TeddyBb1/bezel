/**
 * Combobox — searchable single-select over a known option list.
 * ARIA combobox pattern: the input keeps focus, aria-activedescendant
 * tracks the highlighted option.
 * Keyboard: type to filter; ArrowUp/Down move; Enter selects; Esc closes
 * and restores the chosen label; Tab commits the highlight.
 *
 * When NOT to use: under ~8 options (Select — one keystroke less);
 * free-text values (Input); multi-select — v3, raise it.
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon } from "./Icon";
import "./field.css";
import "./combobox.css";

export interface ComboboxOption {
  value: string;
  label: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value: string | null;
  onValueChange: (value: string | null) => void;
  placeholder?: string;
  id?: string;
  invalid?: boolean;
  "aria-label"?: string;
}

export function Combobox({ options, value, onValueChange, placeholder, id, invalid, "aria-label": ariaLabel }: ComboboxProps) {
  const listId = useId();
  const selected = options.find((o) => o.value === value) ?? null;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(selected?.label ?? "");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    if (q === "" || q === selected?.label.toLocaleLowerCase()) return options;
    return options.filter((o) => o.label.toLocaleLowerCase().includes(q));
  }, [options, query, selected]);

  useEffect(() => {
    setQuery(selected?.label ?? "");
  }, [selected]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery(selected?.label ?? "");
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, selected]);

  function commit(index: number) {
    const opt = filtered[index];
    if (opt) {
      onValueChange(opt.value);
      setQuery(opt.label);
    }
    setOpen(false);
  }

  return (
    <div ref={rootRef} className="bz-combobox">
      <span className="bz-field bz-field--select">
        <input
          id={id}
          className="bz-field__control"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && filtered[active] ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          aria-invalid={invalid || undefined}
          aria-label={ariaLabel}
          placeholder={placeholder}
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (!open) setOpen(true);
              else setActive((a) => Math.min(a + 1, filtered.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && open) {
              e.preventDefault();
              commit(active);
            } else if (e.key === "Escape" && open) {
              e.preventDefault();
              setOpen(false);
              setQuery(selected?.label ?? "");
            } else if (e.key === "Tab" && open) {
              commit(active);
            }
          }}
        />
        <span className="bz-field__chevron">
          <Icon name="chevron-down" />
        </span>
      </span>
      {open && (
        <ul id={listId} role="listbox" className="bz-combobox__list">
          {filtered.length === 0 && <li className="bz-combobox__empty">No matches</li>}
          {filtered.map((opt, i) => (
            <li
              key={opt.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={opt.value === value}
              data-active={i === active || undefined}
              className="bz-combobox__option"
              onPointerMove={() => setActive(i)}
              onPointerDown={(e) => {
                e.preventDefault(); // keep input focus
                commit(i);
              }}
            >
              {opt.label}
              {opt.value === value && (
                <span className="bz-combobox__check">
                  <Icon name="check" />
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
