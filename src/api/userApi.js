import api from "@/api/axios";
import { getDisplayName, formatTimeAgo } from "@/utils/userUtils";

const normalizeProfilePost = (p) => ({
  ...p,
  id: p._id,
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt ?? "",
  timeAgo: formatTimeAgo(p.createdAt),
  tags: (p.tags ?? []).map((t) => (typeof t === "string" ? t : (t.name ?? t))),
  likes: p.likesCount ?? p.likes?.length ?? 0,
  comments: p.commentsCount ?? 0,
});

/** GET /users/:username  →  user object (public profile) */
export const getUserByUsername = async (username) => {
  const res = await api.get(`/users/${username}`);
  return res.user; // backend returns { success, user }
};

/** GET /posts/user/:username  →  normalized posts array */
export const getUserPosts = async (username, params = {}) => {
  const res = await api.get(`/posts/user/${username}`, { params });
  return (res.data?.posts ?? []).map(normalizeProfilePost);
};

/** PATCH /users/updateProfile */
export const updateProfile = async (data) => {
  return api.patch("/users/updateProfile", data);
};

/** PATCH /users/update/:id/profile-picture */
export const updateUserProfilePicture = async (id, formData) => {
  return api.patch(`/users/update/${id}/profile-picture`, formData);
};

// Kept for service compatibility
export const getUsers = async () => [];
export const followUser = async () => ({});
export const unfollowUser = async () => ({});

