import { create } from "zustand";
import { tagService } from "@/services/tagService";

export const useTagStore = create((set) => ({
  tags: [],
  trendingTags: [],
  currentTag: null,
  tagPosts: [],
  loading: false,
  error: null,

  fetchTags: async () => {
    set({ loading: true, error: null });
    try {
      const tags = await tagService.getTags();
      set({ tags, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  fetchTrendingTags: async () => {
    try {
      const trendingTags = await tagService.getTrendingTags();
      set({ trendingTags });
    } catch {
      // silent — sidebar degrades gracefully
    }
  },

  fetchTag: async (slug) => {
    set({ loading: true, error: null, currentTag: null, tagPosts: [] });
    try {
      const [tag, posts] = await Promise.all([
        tagService.getTag(slug),
        tagService.getTagPosts(slug),
      ]);
      set({ currentTag: tag, tagPosts: posts, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },
}));

