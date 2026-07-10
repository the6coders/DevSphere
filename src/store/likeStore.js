import { create } from "zustand";
import { likeService } from "@/services/likeService";

/**
 * uselikeStore — optimistic like state for posts and comments.
 */
export const useLikeStore = create((set, get) => ({
  likedPostIds:    new Set(),
  likedCommentIds: new Set(),
  postLikeCounts:  {},        // { [postId]: number }

  togglePostLike: async (postId, currentCount) => {
    const liked = get().likedPostIds.has(postId);

    // Optimistic update
    set((state) => {
      const nextIds    = new Set(state.likedPostIds);
      const nextCounts = { ...state.postLikeCounts };
      if (liked) {
        nextIds.delete(postId);
        nextCounts[postId] = (nextCounts[postId] ?? currentCount) - 1;
      } else {
        nextIds.add(postId);
        nextCounts[postId] = (nextCounts[postId] ?? currentCount) + 1;
      }
      return { likedPostIds: nextIds, postLikeCounts: nextCounts };
    });

    try {
      await likeService.togglePostLike(postId);
    } catch {
      // Revert
      set((state) => {
        const nextIds    = new Set(state.likedPostIds);
        const nextCounts = { ...state.postLikeCounts };
        if (liked) {
          nextIds.add(postId);
          nextCounts[postId] = (nextCounts[postId] ?? currentCount) + 1;
        } else {
          nextIds.delete(postId);
          nextCounts[postId] = (nextCounts[postId] ?? currentCount) - 1;
        }
        return { likedPostIds: nextIds, postLikeCounts: nextCounts };
      });
    }
  },

  toggleCommentLike: async (commentId) => {
    const liked = get().likedCommentIds.has(commentId);
    set((state) => {
      const next = new Set(state.likedCommentIds);
      liked ? next.delete(commentId) : next.add(commentId);
      return { likedCommentIds: next };
    });
    try {
      await likeService.toggleCommentLike(commentId);
    } catch {
      set((state) => {
        const next = new Set(state.likedCommentIds);
        liked ? next.add(commentId) : next.delete(commentId);
        return { likedCommentIds: next };
      });
    }
  },

  isPostLiked:    (postId)    => get().likedPostIds.has(postId),
  isCommentLiked: (commentId) => get().likedCommentIds.has(commentId),
}));
