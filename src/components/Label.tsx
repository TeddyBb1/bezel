/**
 * Label + FormField.
 * Label default = field label (caption, medium). `engraved` = the caps
 * micro used for column headers, group labels, KeyValue keys.
 * FormField reserves the hint/error line so validation never shifts layout.
 *
 * When NOT to use: engraved labels inside running prose; required marker
 * on every field of a mostly-required form (mark the optional ones in
 * the hint instead).
 */
import type { LabelHTMLAttributes, ReactNode } from "react";
import "./label.css";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  engraved?: boolean;
  required?: boolean;
  children: ReactNode;
}

export function Label({ engraved = false, required = false, className, children, ...rest }: LabelProps) {
  const classes = ["bz-label", engraved ? "bz-label--engraved" : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <label className={classes} {...rest}>
      {children}
      {required && (
        <span className="bz-label__required" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export interface FormFieldProps {
  label: ReactNode;
  htmlFor: string;
  required?: boolean;
  /** Help text; replaced by error when present. The line is always reserved. */
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
}

export function FormField({ label, htmlFor, required, hint, error, children }: FormFieldProps) {
  return (
    <div className="bz-form-field">
      <Label htmlFor={htmlFor} required={required}>
        {label}
      </Label>
      {children}
      <div className="bz-form-field__hint" role={error ? "alert" : undefined}>
        {error ? <span className="bz-field-error">{error}</span> : hint}
      </div>
    </div>
  );
}
