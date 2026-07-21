/**
 * Toast — transient confirmation. Provider + useToast(). Auto-dismisses
 * after 5s; hovering the stack pauses every timer (you are reading).
 * Keyboard: close buttons are in tab order; toasts announce via
 * role="status" (fault: role="alert").
 *
 * When NOT to use: errors requiring action (Alert, inline, persistent);
 * anything with a button other than close — a toast the user must act
 * on is a Dialog wearing a disguise.
 */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Icon } from "./Icon";
import "./toast.css";

export type ToastTone = "neutral" | "ok" | "caution" | "fault";

interface ToastItem {
  id: number;
  tone: ToastTone;
  message: ReactNode;
  leaving: boolean;
}

interface ToastContextValue {
  toast: (message: ReactNode, tone?: ToastTone) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const AUTO_DISMISS_MS = 5000;
const LEAVE_MS = 120; // matches --bz-motion-out

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const timers = useRef(new Map<number, number>());
  const paused = useRef(false);

  const dismiss = useCallback((id: number) => {
    window.clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    window.setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id));
    }, LEAVE_MS);
  }, []);

  const arm = useCallback(
    (id: number) => {
      timers.current.set(
        id,
        window.setTimeout(() => {
          if (paused.current) arm(id); // re-arm while hovered
          else dismiss(id);
        }, AUTO_DISMISS_MS),
      );
    },
    [dismiss],
  );

  const toast = useCallback(
    (message: ReactNode, tone: ToastTone = "neutral") => {
      const id = nextId.current++;
      setItems((prev) => [...prev, { id, tone, message, leaving: false }]);
      arm(id);
    },
    [arm],
  );

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="bz-toast-viewport"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        {items.map((t) => (
          <div
            key={t.id}
            className={`bz-toast bz-toast--${t.tone}`}
            data-leaving={t.leaving || undefined}
            role={t.tone === "fault" ? "alert" : "status"}
          >
            <span className="bz-toast__dot" aria-hidden="true" />
            <span className="bz-toast__message">{t.message}</span>
            <button type="button" className="bz-toast__close" onClick={() => dismiss(t.id)} aria-label="Dismiss">
              <Icon name="x" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
