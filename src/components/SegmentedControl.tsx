/**
 * SegmentedControl — exclusive choice among 2–4 visible options; a
 * recessed rail with one raised chip. Radiogroup semantics.
 * Keyboard: arrows move selection.
 *
 * When NOT to use: more than 4 options (Select); switching views
 * (Tabs); on/off (Switch). Labels must be short — it does not wrap.
 */
import "./tabs.css";

export interface SegmentedOption {
  value: string;
  label: string;
}

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value: string;
  onValueChange: (value: string) => void;
  "aria-label": string;
}

export function SegmentedControl({ options, value, onValueChange, "aria-label": ariaLabel }: SegmentedControlProps) {
  function onKeyDown(e: React.KeyboardEvent) {
    const idx = options.findIndex((o) => o.value === value);
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % options.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + options.length) % options.length;
    if (next >= 0) {
      e.preventDefault();
      onValueChange(options[next].value);
    }
  }

  return (
    <div role="radiogroup" aria-label={ariaLabel} className="bz-segmented" onKeyDown={onKeyDown}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={opt.value === value}
          tabIndex={opt.value === value ? 0 : -1}
          className="bz-segmented__option"
          onClick={() => onValueChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
