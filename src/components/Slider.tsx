/**
 * Slider — bounded numeric value with immediate feedback. Native range
 * input under the hood; the readout is mono and space-reserved.
 * Keyboard: native — arrows step, PageUp/Down big-step, Home/End.
 *
 * When NOT to use: precise values users type (Input type=number pattern);
 * unbounded ranges; anything where the exact number matters more than
 * the gesture — sliders are for magnitude, not data entry.
 */
import { forwardRef, type CSSProperties, type InputHTMLAttributes } from "react";
import "./slider.css";

export interface SliderProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange"> {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Renders the mono readout; pass a formatter for units. */
  format?: (value: number) => string;
}

export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  { value, onValueChange, min = 0, max = 100, step = 1, format, className, ...rest },
  ref,
) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <span className={["bz-slider", className ?? ""].filter(Boolean).join(" ")}>
      <input
        ref={ref}
        type="range"
        className="bz-slider__input"
        style={{ "--bz-slider-fill": `${pct}%` } as CSSProperties}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onValueChange(Number(e.target.value))}
        {...rest}
      />
      {format && <span className="bz-slider__value">{format(value)}</span>}
    </span>
  );
});
