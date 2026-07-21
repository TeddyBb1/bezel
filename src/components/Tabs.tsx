/**
 * Tabs — section switcher within a view. Roving tabindex; panels are the
 * caller's to render (`getPanelProps` wires the ARIA pair).
 * Keyboard: Left/Right move + select, Home/End jump.
 *
 * When NOT to use: page navigation (links/sidebar); two options that
 * are settings, not views (SegmentedControl); content users compare
 * side-by-side (show both).
 */
import { useId } from "react";
import "./tabs.css";

export interface TabItem {
  id: string;
  label: string;
}

export interface TabsProps {
  tabs: TabItem[];
  active: string;
  onActiveChange: (id: string) => void;
  "aria-label": string;
}

export function Tabs({ tabs, active, onActiveChange, "aria-label": ariaLabel }: TabsProps) {
  const baseId = useId();

  function onKeyDown(e: React.KeyboardEvent) {
    const idx = tabs.findIndex((t) => t.id === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next >= 0) {
      e.preventDefault();
      onActiveChange(tabs[next].id);
      document.getElementById(`${baseId}-tab-${tabs[next].id}`)?.focus();
    }
  }

  return (
    <div role="tablist" aria-label={ariaLabel} className="bz-tabs" onKeyDown={onKeyDown}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`${baseId}-tab-${tab.id}`}
          aria-selected={tab.id === active}
          aria-controls={`${baseId}-panel-${tab.id}`}
          tabIndex={tab.id === active ? 0 : -1}
          className="bz-tabs__tab"
          onClick={() => onActiveChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

/** Props for the panel element belonging to a tab id — pairs ARIA ids. */
export function tabPanelProps(baseId: string, id: string) {
  return { role: "tabpanel", id: `${baseId}-panel-${id}`, "aria-labelledby": `${baseId}-tab-${id}` } as const;
}
