import { create } from "zustand";

let _nextId = 0;

/**
 * useToastStore — Zustand store that drives the toast notification system.
 *
 * Call the `toast` helper anywhere (inside or outside React) to fire toasts:
 *
 *   import { toast } from "@/store/toastStore";
 *   toast.success("Post published!");
 *   toast.error("Something went wrong.");
 *   toast.info("Saving draft…");
 *   toast.warning("Session expiring soon.");
 */
export const useToastStore = create((set) => ({
  toasts: [],

  _add: (toast) => {
    const id = ++_nextId;
    set((state) => ({
      toasts: [...state.toasts, { id, duration: 4000, ...toast }],
    }));
    return id;
  },

  remove: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  clear: () => set({ toasts: [] }),
}));

// ─── Imperative helper — works outside React trees ────────────────────────────

const _add = (type) => (message, options = {}) =>
  useToastStore.getState()._add({ type, message, ...options });

export const toast = {
  success: _add("success"),
  error:   _add("error"),
  info:    _add("info"),
  warning: _add("warning"),
};
