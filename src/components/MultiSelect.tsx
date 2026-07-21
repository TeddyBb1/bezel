/**
 * MultiSelect — pick several values from a known list; chosen values sit
 * in the well as removable Tags.
 * Keyboard: type to filter; ↑/↓ move; Enter toggles the active option;
 * Backspace on empty input removes the last tag; Esc closes.
 *
 * When NOT to use: single choice (Select/Combobox); under 5 options that
 * fit on screen (Checkbox group reads faster); free-form values — this
 * selects, it does not invent.
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon } from "./Icon";
import { Tag } from "./Tag";
import "./combobox.css";
import "./multiselect.css";

export interface MultiSelectProps {
  options: { value: string; label: string }[];
  values: string[];
  onValuesChange: (values: string[]) => void;
  placeholder?: string;
  id?: string;
  "aria-label"?: string;
}

export function MultiSelect({ options, values, onValuesChange, placeholder, id, "aria-label": ariaLabel }: MultiSelectProps) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return options.filter((o) => q === "" || o.label.toLocaleLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function toggle(value: string) {
    onValuesChange(values.includes(value) ? values.filter((v) => v !== value) : [...values, value]);
  }

  return (
    <div ref={rootRef} className="bz-multiselect">
      <div className="bz-multiselect__well" onClick={() => inputRef.current?.focus()}>
        {values.map((v) => {
          const label = options.find((o) => o.value === v)?.label ?? v;
          return (
            <Tag key={v} removeLabel={`Remove ${label}`} onRemove={() => toggle(v)}>
              {label}
            </Tag>
          );
        })}
        <input
          ref={inputRef}
          id={id}
          className="bz-multiselect__input"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && filtered[active] ? `${listId}-${active}` : undefined}
          aria-autocomplete="list"
          aria-label={ariaLabel}
          placeholder={values.length === 0 ? placeholder : undefined}
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (!open) setOpen(true);
              else setActive((a) => Math.min(a + 1, filtered.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && open && filtered[active]) {
              e.preventDefault();
              toggle(filtered[active].value);
              setQuery("");
            } else if (e.key === "Escape" && open) {
              e.preventDefault();
              setOpen(false);
            } else if (e.key === "Backspace" && query === "" && values.length > 0) {
              toggle(values[values.length - 1]);
            }
          }}
        />
      </div>
      {open && (
        <ul id={listId} role="listbox" aria-multiselectable="true" className="bz-combobox__list">
          {filtered.length === 0 && <li className="bz-combobox__empty">No matches</li>}
          {filtered.map((opt, i) => {
            const selected = values.includes(opt.value);
            return (
              <li
                key={opt.value}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={selected}
                data-active={i === active || undefined}
                className="bz-combobox__option"
                onPointerMove={() => setActive(i)}
                onPointerDown={(e) => {
                  e.preventDefault();
                  toggle(opt.value);
                }}
              >
                {opt.label}
                {selected && (
                  <span className="bz-combobox__check">
                    <Icon name="check" />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
