import api from "@/api/axios";

/** PATCH /posts/:id/like  →  { likesCount, liked } */
export const togglePostLike = async (postId) => {
    const res = await api.patch(`/posts/${postId}/like`);
    return res.data;
};

/** PATCH /posts/:id/bookmark  →  { bookmarked } */
export const toggleBookmark = async (postId) => {
    const res = await api.patch(`/posts/${postId}/bookmark`);
    return res.data;
};

/** GET /users/me/bookmarks  →  { posts[], pagination } */
export const getBookmarks = async (params = {}) => {
    const res = await api.get("/users/me/bookmarks", { params });
    const { posts, pagination } = res.data;
    return { posts, pagination };
};
