import { create } from "zustand";
import { dashboardService } from "@/services/dashboardService";

/**
 * useDashboardStore — creator dashboard state.
 */
export const useDashboardStore = create((set) => ({
  stats:          null,
  posts:          [],
  drafts:         [],
  bookmarks:      [],
  readingHistory: [],
  profile:        null,
  loading:        false,
  error:          null,

  fetchDashboard: async () => {
    set({ loading: true, error: null });
    try {
      const data = await dashboardService.getDashboard();
      set({
        stats:          data.stats,
        posts:          data.posts,
        drafts:         data.drafts,
        bookmarks:      data.bookmarks,
        readingHistory: data.readingHistory,
        profile:        data.profile,
        loading:        false,
      });
    } catch (err) {
      set({ error: err.message ?? "Failed to load dashboard.", loading: false });
    }
  },

  clearError: () => set({ error: null }),
}));
