import { create } from "zustand";
import { searchService } from "@/services/searchService";

/**
 * useSearchStore — search results state.
 */
export const useSearchStore = create((set) => ({
  posts:   [],
  users:   [],
  tags:    [],
  query:   "",
  loading: false,
  error:   null,

  search: async (query) => {
    set({ loading: true, error: null, query });
    try {
      const results = await searchService.search(query);
      set({
        posts:   results.posts,
        users:   results.users,
        tags:    results.tags,
        loading: false,
      });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  clearResults: () => set({ posts: [], users: [], tags: [], query: "" }),
}));
