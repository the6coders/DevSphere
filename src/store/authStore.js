import { create } from "zustand";
import { authService } from "@/services/authService";

/**
 * useAuthStore — authentication state.
 *
 * Hydrates from localStorage on init so the user stays logged in across
 * page refreshes. When the real backend is ready, only authService changes.
 */
export const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem("auth_user") ?? "null"),
  token: localStorage.getItem("token") ?? null,
  loading: false,
  error: null,

  // ── Actions ────────────────────────────────────────────────────────────────

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const { token, user } = await authService.login({ email, password });
      localStorage.setItem("token", token);
      localStorage.setItem("auth_user", JSON.stringify(user));
      set({ user, token, loading: false });
      return { success: true };
    } catch (err) {
      const message = err.message ?? "Login failed.";
      set({ error: message, loading: false });
      return { success: false, message };
    }
  },

  register: async (userData) => {
    set({ loading: true, error: null });
    try {
      await authService.register(userData);
      set({ loading: false });
      return { success: true };
    } catch (err) {
      const message = err.message ?? "Registration failed.";
      set({ error: message, loading: false });
      return { success: false, message };
    }
  },

  logout: async () => {
    await authService.logout().catch(() => { });
    localStorage.removeItem("token");
    localStorage.removeItem("auth_user");
    set({ user: null, token: null, loading: false, error: null });
  },

  fetchMe: async () => {
    set({ loading: true, error: null });
    try {
      const user = await authService.getMe();
      localStorage.setItem("auth_user", JSON.stringify(user));
      set({ user, loading: false });
    } catch {
      // Token expired or invalid — clear everything
      localStorage.removeItem("token");
      localStorage.removeItem("auth_user");
      set({ user: null, token: null, loading: false });
    }
  },

  clearError: () => set({ error: null }),

  // ── Selectors ──────────────────────────────────────────────────────────────
  isAuthenticated: () => !!get().token,
}));

