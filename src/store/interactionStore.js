import { create } from "zustand";
import { interactionService } from "@/services/interactionService";

export const useInteractionStore = create((set, get) => ({
    bookmarks: [],
    bookmarkIds: [],   // post _id strings for quick lookup
    bookmarkPagination: null,
    loading: false,
    error: null,

    // ── Like post ────────────────────────────────────────────────────────────────
    likePost: async (postId) => {
        try {
            const res = await interactionService.togglePostLike(postId);
            return { success: true, likesCount: res.likesCount, liked: res.liked };
        } catch (err) {
            return { success: false, message: err.message };
        }
    },

    // ── Bookmark post ────────────────────────────────────────────────────────────
    bookmarkPost: async (postId) => {
        try {
            const res = await interactionService.toggleBookmark(postId);
            set((state) => {
                const ids = res.bookmarked
                    ? [...new Set([...state.bookmarkIds, postId])]
                    : state.bookmarkIds.filter((id) => id !== postId);
                return { bookmarkIds: ids };
            });
            return { success: true, bookmarked: res.bookmarked };
        } catch (err) {
            return { success: false, message: err.message };
        }
    },

    // ── Fetch saved articles ─────────────────────────────────────────────────────
    fetchBookmarks: async (params = {}) => {
        set({ loading: true, error: null });
        try {
            const { posts, pagination } = await interactionService.getBookmarks(params);
            set({
                bookmarks: posts,
                bookmarkIds: posts.map((p) => p._id),
                bookmarkPagination: pagination,
                loading: false,
            });
        } catch (err) {
            set({ error: err.message ?? "Failed to load bookmarks.", loading: false });
        }
    },

    // Seed bookmark IDs from the auth user's bookmarks array (ObjectId strings)
    initBookmarkIds: (ids) => set({ bookmarkIds: ids ?? [] }),

    isPostBookmarked: (postId) => get().bookmarkIds.includes(postId),

    clearBookmarks: () => set({ bookmarks: [], bookmarkIds: [] }),
}));
