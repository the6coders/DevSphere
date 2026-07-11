/**
 * likeApi — mirrors POST /posts/:id/likes and /comments/:id/likes routes.
 *
 * Swap: replace with api.post(ENDPOINTS.LIKES.TOGGLE_POST(postId))
 */
import { posts } from "@/mock/posts";

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));

// In-memory like store (resets on page refresh)
const _likedPosts    = new Set();
const _likedComments = new Set();

/**
 * POST /posts/:postId/likes  — toggle
 */
export const togglePostLike = async (postId) => {
  await delay();
  const liked = _likedPosts.has(postId);
  if (liked) {
    _likedPosts.delete(postId);
  } else {
    _likedPosts.add(postId);
  }
  const post     = posts.find((p) => p.id === Number(postId));
  const newCount = (post?.likes ?? 0) + (liked ? -1 : 1);
  return { liked: !liked, postId, likes: newCount };
};

/**
 * POST /comments/:commentId/likes  — toggle
 */
export const toggleCommentLike = async (commentId) => {
  await delay();
  const liked = _likedComments.has(commentId);
  if (liked) {
    _likedComments.delete(commentId);
  } else {
    _likedComments.add(commentId);
  }
  return { liked: !liked, commentId };
};

export const isPostLiked    = (postId)    => _likedPosts.has(postId);
export const isCommentLiked = (commentId) => _likedComments.has(commentId);
