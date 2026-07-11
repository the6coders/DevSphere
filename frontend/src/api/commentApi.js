import api from "@/api/axios";

// All responses are ApiResponse { success, message, data }
// Axios interceptor unwraps to response.data, so res = { success, message, data }

/** GET /comments/getpostComment/:postId  →  nested comment tree */
export const getComments = async (postId) => {
  const res = await api.get(`/comments/getpostComment/${postId}`);
  return res.data; // tree array
};

/** POST /comments/addComment  →  created comment */
export const addComment = async ({ postId, content }) => {
  const res = await api.post("/comments/addComment", { postId, content });
  return res.data;
};

/** POST /comments/:id/reply  →  reply comment */
export const replyComment = async (id, { content }) => {
  const res = await api.post(`/comments/${id}/reply`, { content });
  return res.data;
};

/** PATCH /comments/updateComment/:id  →  updated comment */
export const updateComment = async (id, { content }) => {
  const res = await api.patch(`/comments/updateComment/${id}`, { content });
  return res.data;
};

/** DELETE /comments/deleteComment/:id */
export const deleteComment = async (id) => {
  return api.delete(`/comments/deleteComment/${id}`);
};

/** PATCH /comments/:id/like  →  { likesCount, liked } */
export const toggleCommentLike = async (id) => {
  const res = await api.patch(`/comments/${id}/like`);
  return res.data; // { likesCount, liked }
};

