/**
 * CommandPalette — the ⌘K surface: search across grouped commands, run
 * one, done. Native <dialog> (trap, Esc, top layer). Wire the hotkey
 * with `useCommandK(open)` at the app root.
 * Keyboard: type to filter; ↑/↓ move; Enter runs; Esc closes. The list
 * follows aria-activedescendant — focus never leaves the input.
 *
 * When NOT to use: as primary navigation (the sidebar is; this is the
 * shortcut); for destructive commands without their own confirm step;
 * with fewer than ~8 commands (a Menu earns its keystroke better).
 */
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { Kbd } from "./Kbd";
import "./commandpalette.css";

export interface Command {
  id: string;
  label: string;
  /** Extra search terms, not displayed. */
  keywords?: string;
  icon?: IconName;
  hint?: ReactNode;
  action: () => void;
}

export interface CommandGroup {
  label: string;
  commands: Command[];
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  groups: CommandGroup[];
  placeholder?: string;
}

/** Binds Ctrl/⌘+K to `onOpen`. Call once at the app root. */
export function useCommandK(onOpen: () => void): void {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpen();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onOpen]);
}

export function CommandPalette({ open, onClose, groups, placeholder = "Type a command or search…" }: CommandPaletteProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const flat = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return groups
      .map((g) => ({
        label: g.label,
        commands: g.commands.filter(
          (c) => q === "" || c.label.toLocaleLowerCase().includes(q) || c.keywords?.toLocaleLowerCase().includes(q),
        ),
      }))
      .filter((g) => g.commands.length > 0);
  }, [groups, query]);

  const ordered = useMemo(() => flat.flatMap((g) => g.commands), [flat]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery("");
      setActive(0);
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  function run(index: number) {
    const cmd = ordered[index];
    if (!cmd) return;
    onClose();
    cmd.action();
  }

  let flatIndex = -1;

  return (
    <dialog ref={ref} className="bz-palette" aria-label="Command palette" onClose={onClose} onCancel={onClose}>
      <div className="bz-palette__search">
        <Icon name="search" />
        <input
          ref={inputRef}
          className="bz-palette__input"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={ordered[active] ? `${listId}-${active}` : undefined}
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, ordered.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter") {
              e.preventDefault();
              run(active);
            }
          }}
        />
        <Kbd>esc</Kbd>
      </div>
      <ul id={listId} role="listbox" className="bz-palette__list">
        {ordered.length === 0 && <li className="bz-palette__empty">No commands match “{query}”</li>}
        {flat.map((group) => (
          <li key={group.label} role="none">
            <div className="bz-palette__group">{group.label}</div>
            <ul role="none" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {group.commands.map((cmd) => {
                flatIndex += 1;
                const i = flatIndex;
                return (
                  <li
                    key={cmd.id}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={i === active}
                    data-active={i === active || undefined}
                    className="bz-palette__item"
                    onPointerMove={() => setActive(i)}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      run(i);
                    }}
                  >
                    {cmd.icon && (
                      <span className="bz-icon-lead">
                        <Icon name={cmd.icon} />
                      </span>
                    )}
                    {cmd.label}
                    {cmd.hint != null && <span className="bz-palette__hint">{cmd.hint}</span>}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
      <div className="bz-palette__footer">
        <span>
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd> navigate
        </span>
        <span>
          <Kbd>↵</Kbd> run
        </span>
        <span>
          <Kbd>esc</Kbd> close
        </span>
      </div>
    </dialog>
  );
}
