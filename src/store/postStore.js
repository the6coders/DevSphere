import { create } from "zustand";
import { postService } from "@/services/postService";

/**
 * usePostStore — feed posts state.
 */
export const usePostStore = create((set) => ({
  posts: [],
  currentPost: null,
  loading: false,
  error: null,
  total: 0,

  // ── Actions ────────────────────────────────────────────────────────────────

  fetchPosts: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const { data, total } = await postService.getPosts(params);
      set({ posts: data, total, loading: false });
    } catch (err) {
      set({ error: err.message ?? "Failed to load posts.", loading: false });
    }
  },

  fetchPost: async (id) => {
    set({ loading: true, error: null, currentPost: null });
    try {
      const post = await postService.getPost(id);
      set({ currentPost: post, loading: false });
    } catch (err) {
      set({ error: err.message ?? "Post not found.", loading: false });
    }
  },

  fetchPostBySlug: async (slug) => {
    set({ loading: true, error: null, currentPost: null });
    try {
      const post = await postService.getPostBySlug(slug);
      set({ currentPost: post, loading: false });
    } catch (err) {
      set({ error: err.message ?? "Post not found.", loading: false });
    }
  },

  fetchUserPosts: async (username, params = {}) => {
    set({ loading: true, error: null });
    try {
      const { data, total } = await postService.getPostsByUser(username, params);
      set({ posts: data, total, loading: false });
    } catch (err) {
      set({ error: err.message ?? "Failed to load posts.", loading: false });
    }
  },

  createPost: async (formData) => {
    set({ loading: true, error: null });
    try {
      const post = await postService.createPost(formData);
      set((state) => ({ posts: [post, ...state.posts], loading: false }));
      return { success: true, post };
    } catch (err) {
      set({ error: err.message, loading: false });
      return { success: false, message: err.message };
    }
  },

  updatePost: async (id, formData) => {
    set({ loading: true, error: null });
    try {
      const updated = await postService.updatePost(id, formData);
      set((state) => ({
        posts: state.posts.map((p) => (p._id === updated._id ? updated : p)),
        currentPost: state.currentPost?._id === updated._id ? updated : state.currentPost,
        loading: false,
      }));
      return { success: true, post: updated };
    } catch (err) {
      set({ error: err.message, loading: false });
      return { success: false, message: err.message };
    }
  },

  deletePost: async (id) => {
    set({ loading: true, error: null });
    try {
      await postService.deletePost(id);
      set((state) => ({
        posts: state.posts.filter((p) => p._id !== id),
        loading: false,
      }));
      return { success: true };
    } catch (err) {
      set({ error: err.message, loading: false });
      return { success: false, message: err.message };
    }
  },

  publishPost: async (id) => {
    try {
      const post = await postService.publishPost(id);
      set((state) => ({
        posts: state.posts.map((p) => (p._id === id ? post : p)),
        currentPost: state.currentPost?._id === id ? post : state.currentPost,
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  clearError: () => set({ error: null }),
}));
