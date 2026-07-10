import * as likeApi from "@/api/likeApi";

/**
 * likeService — business logic for post and comment likes.
 */
export const likeService = {
  togglePostLike:    (postId)    => likeApi.togglePostLike(postId),
  toggleCommentLike: (commentId) => likeApi.toggleCommentLike(commentId),
  isPostLiked:       (postId)    => likeApi.isPostLiked(postId),
  isCommentLiked:    (commentId) => likeApi.isCommentLiked(commentId),
};
