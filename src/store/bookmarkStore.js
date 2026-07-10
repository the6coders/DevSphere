import { create } from "zustand";
import { bookmarkService } from "@/services/bookmarkService";

/**
 * useBookmarkStore — bookmark state with optimistic toggling.
 */
export const useBookmarkStore = create((set, get) => ({
  bookmarks:      [],
  bookmarkedIds:  new Set(),
  loading:        false,
  error:          null,

  fetchBookmarks: async () => {
    set({ loading: true, error: null });
    try {
      const bookmarks = await bookmarkService.getBookmarks();
      set({
        bookmarks,
        bookmarkedIds: new Set(bookmarks.map((b) => b.id)),
        loading: false,
      });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  toggleBookmark: async (postId) => {
    const isBookmarked = get().bookmarkedIds.has(postId);

    // Optimistic update
    set((state) => {
      const next = new Set(state.bookmarkedIds);
      isBookmarked ? next.delete(postId) : next.add(postId);
      return { bookmarkedIds: next };
    });

    try {
      if (isBookmarked) {
        await bookmarkService.removeBookmark(postId);
      } else {
        await bookmarkService.addBookmark(postId);
      }
    } catch (err) {
      // Revert on failure
      set((state) => {
        const next = new Set(state.bookmarkedIds);
        isBookmarked ? next.add(postId) : next.delete(postId);
        return { bookmarkedIds: next };
      });
    }
  },

  isBookmarked: (postId) => get().bookmarkedIds.has(postId),
}));
