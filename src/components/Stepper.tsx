/**
 * Stepper — where the user stands in a linear flow. Display-only:
 * navigation between steps belongs to the flow's own buttons, so state
 * stays in one place.
 *
 * When NOT to use: flows of two steps (just a button and a confirm);
 * non-linear flows (Tabs); progress of a machine (ProgressBar —
 * steppers are for people).
 */
import { Icon } from "./Icon";
import "./stepper.css";

export interface StepperStep {
  id: string;
  label: string;
}

export interface StepperProps {
  steps: StepperStep[];
  /** Index of the current step; earlier steps render as done. */
  activeIndex: number;
}

export function Stepper({ steps, activeIndex }: StepperProps) {
  return (
    <ol className="bz-stepper" style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {steps.map((step, i) => {
        const state = i < activeIndex ? "done" : i === activeIndex ? "current" : "todo";
        return (
          <li key={step.id} className="bz-stepper__step" data-state={state} style={{ flex: i < steps.length - 1 ? 1 : "none", display: "flex" }}>
            <span className="bz-stepper__dot" aria-hidden="true">
              {state === "done" ? <Icon name="check" /> : i + 1}
            </span>
            <span className="bz-stepper__label" aria-current={state === "current" ? "step" : undefined}>
              {step.label}
            </span>
            {i < steps.length - 1 && <span className="bz-stepper__rule" data-done={i < activeIndex || undefined} />}
          </li>
        );
      })}
    </ol>
  );
}
