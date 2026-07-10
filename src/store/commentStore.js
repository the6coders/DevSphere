import { create } from "zustand";
import { commentService } from "@/services/commentService";

// ── Recursive helpers ─────────────────────────────────────────────────────────

const updateInTree = (list, id, updater) =>
  list.map((c) => {
    if (c._id === id) return updater(c);
    if (c.replies?.length)
      return { ...c, replies: updateInTree(c.replies, id, updater) };
    return c;
  });

const removeFromTree = (list, id) =>
  list
    .map((c) => {
      if (c._id === id) {
        // Soft delete if has replies, hard delete otherwise
        return c.replies?.length ? { ...c, content: "[deleted]" } : null;
      }
      if (c.replies?.length)
        return { ...c, replies: removeFromTree(c.replies, id).filter(Boolean) };
      return c;
    })
    .filter(Boolean);

const appendReply = (list, parentId, reply) =>
  list.map((c) => {
    if (c._id === parentId)
      return { ...c, replies: [...(c.replies ?? []), { ...reply, replies: [] }] };
    if (c.replies?.length)
      return { ...c, replies: appendReply(c.replies, parentId, reply) };
    return c;
  });

// ── Store ─────────────────────────────────────────────────────────────────────

export const useCommentStore = create((set) => ({
  comments: [],
  loading: false,
  error: null,

  fetchComments: async (postId) => {
    set({ loading: true, error: null });
    try {
      const comments = await commentService.getComments(postId);
      set({ comments: comments ?? [], loading: false });
    } catch (err) {
      set({ error: err.message ?? "Failed to load comments.", loading: false });
    }
  },

  addComment: async (postId, content) => {
    try {
      const comment = await commentService.addComment(postId, content);
      set((state) => ({
        comments: [{ ...comment, replies: [] }, ...state.comments],
      }));
      return { success: true, comment };
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  replyComment: async (commentId, content) => {
    try {
      const reply = await commentService.replyComment(commentId, content);
      set((state) => ({
        comments: appendReply(state.comments, commentId, reply),
      }));
      return { success: true, reply };
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  updateComment: async (commentId, content) => {
    try {
      const updated = await commentService.updateComment(commentId, content);
      set((state) => ({
        comments: updateInTree(state.comments, commentId, (c) => ({
          ...c,
          content: updated.content,
          isEdited: true,
        })),
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  deleteComment: async (commentId) => {
    try {
      await commentService.deleteComment(commentId);
      set((state) => ({
        comments: removeFromTree(state.comments, commentId),
      }));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  toggleLike: async (commentId) => {
    try {
      const res = await commentService.toggleLike(commentId);
      return { success: true, likesCount: res.likesCount, liked: res.liked };
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  clearComments: () => set({ comments: [], error: null }),
}));

