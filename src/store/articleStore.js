import { create } from "zustand";
import { articleService } from "@/services/articleService";

/**
 * useArticleStore — full article content state.
 */
export const useArticleStore = create((set) => ({
  article: null,
  loading: false,
  error:   null,

  fetchArticle: async (id) => {
    set({ loading: true, error: null, article: null });
    try {
      const article = await articleService.getArticle(id);
      set({ article, loading: false });
    } catch (err) {
      set({ error: err.message ?? "Article not found.", loading: false });
    }
  },

  clearArticle: () => set({ article: null, error: null }),
}));
