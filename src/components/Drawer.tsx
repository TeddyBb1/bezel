/**
 * Drawer — right-hand slide-over for focused work beside context:
 * create/edit flows, record detail. Native <dialog>.showModal() under
 * the hood (trap, Esc, inert, top layer).
 * Keyboard: Tab cycles inside; Esc closes.
 *
 * When NOT to use: tiny confirmations (Dialog); content that IS the
 * page (navigate instead); nesting a drawer over a drawer — restructure
 * the flow.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "./Button";
import { Icon } from "./Icon";
import "./drawer.css";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

export function Drawer({ open, onClose, title, children, footer }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className="bz-drawer" aria-label={typeof title === "string" ? title : undefined} onClose={onClose} onCancel={onClose}>
      <header className="bz-drawer__header">
        <h2 className="bz-drawer__title">{title}</h2>
        <Button variant="ghost" size="sm" iconOnly aria-label="Close" onClick={onClose}>
          <Icon name="x" />
        </Button>
      </header>
      <div className="bz-drawer__body">{children}</div>
      {footer != null && <footer className="bz-drawer__footer">{footer}</footer>}
    </dialog>
  );
}
