/**
 * Toast notification system.
 *
 * Exports:
 *   ToastContainer — mount once in App.jsx; renders all active toasts
 *   default        — individual Toast item (rarely needed directly)
 *
 * To fire toasts from anywhere:
 *   import { toast } from "@/store/toastStore";
 *   toast.success("Saved!");
 *   toast.error("Failed to load.");
 */
import { useEffect } from "react";
import {
  FiCheckCircle,
  FiAlertCircle,
  FiInfo,
  FiAlertTriangle,
  FiX,
} from "react-icons/fi";
import { useToastStore } from "@/store/toastStore";

// ─── Per-type style maps ──────────────────────────────────────────────────────

const ICONS = {
  success: FiCheckCircle,
  error:   FiAlertCircle,
  info:    FiInfo,
  warning: FiAlertTriangle,
};

const TYPE_STYLES = {
  success: "border-emerald-500/40 text-emerald-400",
  error:   "border-red-500/40   text-red-400",
  info:    "border-blue-500/40  text-blue-400",
  warning: "border-amber-500/40 text-amber-400",
};

// ─── Single toast ─────────────────────────────────────────────────────────────

const Toast = ({ id, type = "info", message, duration = 4000 }) => {
  const remove = useToastStore((s) => s.remove);

  useEffect(() => {
    const timer = setTimeout(() => remove(id), duration);
    return () => clearTimeout(timer);
  }, [id, duration, remove]);

  const Icon = ICONS[type] ?? FiInfo;
  const typeClass = TYPE_STYLES[type] ?? TYPE_STYLES.info;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`
        flex items-start gap-3 w-full max-w-sm
        bg-zinc-900 border rounded-xl px-4 py-3 shadow-2xl shadow-black/40
        ${typeClass}
      `}
    >
      <Icon className="text-lg shrink-0 mt-0.5" aria-hidden="true" />
      <p className="flex-1 text-sm text-white font-medium leading-snug">{message}</p>
      <button
        type="button"
        onClick={() => remove(id)}
        className="shrink-0 text-zinc-400 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        aria-label="Dismiss notification"
      >
        <FiX className="text-base" />
      </button>
    </div>
  );
};

// ─── Container — mount once in App.jsx ───────────────────────────────────────

export const ToastContainer = () => {
  const toasts = useToastStore((s) => s.toasts);

  return (
    <div
      className="fixed bottom-4 right-4 z-200 flex flex-col gap-2 pointer-events-none"
      aria-label="Notifications"
    >
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <Toast {...t} />
        </div>
      ))}
    </div>
  );
};

export default Toast;
