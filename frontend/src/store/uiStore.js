import { create } from "zustand";

/**
 * useUiStore — global UI state (theme, mobile menus, modals).
 *
 * Replaces the empty themeStore. Components can import useUiStore instead.
 */
export const useUiStore = create((set) => ({
  // Mobile sidebar (app shell)
  mobileSidebarOpen: false,
  openMobileSidebar:  () => set({ mobileSidebarOpen: true  }),
  closeMobileSidebar: () => set({ mobileSidebarOpen: false }),

  // Notifications panel
  notificationsOpen: false,
  openNotifications:  () => set({ notificationsOpen: true  }),
  closeNotifications: () => set({ notificationsOpen: false }),
  toggleNotifications: () =>
    set((state) => ({ notificationsOpen: !state.notificationsOpen })),

  // Global loading overlay (for route transitions)
  pageLoading: false,
  setPageLoading: (v) => set({ pageLoading: v }),
}));
