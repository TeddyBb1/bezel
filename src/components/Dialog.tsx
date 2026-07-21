/**
 * Dialog — modal confirmation. Native <dialog>.showModal(): the browser
 * provides focus trapping, Esc-to-cancel, inerting the page, and top
 * layer — behavior we would reimplement worse.
 * Keyboard: Tab cycles inside; Esc cancels; initial focus lands on the
 * least destructive action (the cancel button renders first in DOM).
 *
 * When NOT to use: anything not blocking (Toast/Alert); multi-step
 * flows or forms with more than ~3 fields (a page, not a popup);
 * confirming reversible actions — just do them.
 */
import { useEffect, useRef, type ReactNode } from "react";
import "./dialog.css";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  /** Action buttons; put the cancel Button first so it takes initial focus. */
  footer: ReactNode;
}

export function Dialog({ open, onClose, title, children, footer }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="bz-dialog"
      aria-labelledby="bz-dialog-title"
      onClose={onClose}
      onCancel={onClose}
    >
      <header className="bz-dialog__header">
        <h2 className="bz-dialog__title" id="bz-dialog-title">
          {title}
        </h2>
      </header>
      <div className="bz-dialog__body">{children}</div>
      <footer className="bz-dialog__footer">{footer}</footer>
    </dialog>
  );
}
