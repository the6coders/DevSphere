import * as commentApi from "@/api/commentApi";

export const commentService = {
  getComments: (postId) => commentApi.getComments(postId),
  addComment: (postId, content) => commentApi.addComment({ postId, content }),
  replyComment: (id, content) => commentApi.replyComment(id, { content }),
  updateComment: (id, content) => commentApi.updateComment(id, { content }),
  deleteComment: (id) => commentApi.deleteComment(id),
  toggleLike: (id) => commentApi.toggleCommentLike(id),
};

