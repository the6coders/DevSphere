import api from "@/api/axios";

// Axios interceptor returns response.data, which is the ApiResponse body:
// { success, message, data: <payload> }

/** GET /posts  →  { data: posts[], total, pagination } */
export const getPosts = async (params = {}) => {
  const res = await api.get("/posts", { params });
  const { posts, pagination } = res.data;
  return { data: posts, total: pagination.total, pagination };
};

/** GET /posts/:slug  →  post object (with likesCount, isLiked) */
export const getPostBySlug = async (slug) => {
  const res = await api.get(`/posts/${slug}`);
  return res.data;
};

/** GET /posts/user/:username  →  { data: posts[], total, pagination } */
export const getPostsByUser = async (username, params = {}) => {
  const res = await api.get(`/posts/user/${username}`, { params });
  const { posts, pagination } = res.data;
  return { data: posts, total: pagination.total, pagination };
};

/** POST /posts  (multipart/form-data)  →  post object */
export const createPost = async (formData) => {
  const res = await api.post("/posts", formData);
  return res.data;
};

/** PATCH /posts/:id  (multipart/form-data)  →  post object */
export const updatePost = async (id, formData) => {
  const res = await api.patch(`/posts/${id}`, formData);
  return res.data;
};

/** DELETE /posts/:id */
export const deletePost = async (id) => api.delete(`/posts/${id}`);

/** PATCH /posts/:id/publish  →  post object */
export const publishPost = async (id) => {
  const res = await api.patch(`/posts/${id}/publish`);
  return res.data;
};

/** PATCH /posts/:id/unpublish  →  post object */
export const unpublishPost = async (id) => {
  const res = await api.patch(`/posts/${id}/unpublish`);
  return res.data;
};

/** PATCH /posts/:id/views  — fire-and-forget */
export const incrementViews = (id) =>
  api.patch(`/posts/${id}/views`).catch(() => { });

