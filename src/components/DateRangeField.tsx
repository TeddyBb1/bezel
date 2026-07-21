/**
 * DateRangeField — from/to pair of DateFields. Marks both fields invalid
 * when the range is inverted; the caller renders the message (FormField
 * reserves the line).
 * Keyboard: native per field.
 *
 * When NOT to use: open-ended ranges (a single DateField + a Select for
 * "until"); relative ranges like "last 30 days" (a Select of presets —
 * operators pick presets far more often than dates).
 */
import { DateField } from "./DateField";
import "./field.css";

export interface DateRangeFieldProps {
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  idFrom?: string;
  idTo?: string;
  disabled?: boolean;
}

export function DateRangeField({ from, to, onFromChange, onToChange, idFrom, idTo, disabled }: DateRangeFieldProps) {
  const inverted = from !== "" && to !== "" && from > to;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--bz-space-2)" }}>
      <DateField
        id={idFrom}
        aria-label="From date"
        value={from}
        max={to || undefined}
        invalid={inverted}
        disabled={disabled}
        onChange={(e) => onFromChange(e.target.value)}
      />
      <span className="bz-text-faint" aria-hidden="true">
        –
      </span>
      <DateField
        id={idTo}
        aria-label="To date"
        value={to}
        min={from || undefined}
        invalid={inverted}
        disabled={disabled}
        onChange={(e) => onToChange(e.target.value)}
      />
    </div>
  );
}
