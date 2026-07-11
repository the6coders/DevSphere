import api from "@/api/axios";
import { getDisplayName, formatTimeAgo } from "@/utils/userUtils";

/** GET /search?q=  →  { posts, users (authors), tags } */
export const search = async (query = "") => {
  if (!query.trim()) return { posts: [], users: [], tags: [] };

  const res = await api.get("/search", { params: { q: query, limit: 20 } });
  const { posts = [], users = [], tags = [] } = res.data ?? {};

  const normalizedPosts = posts.map((p) => ({
    ...p,
    id: p._id,
    authorName: getDisplayName(p.author) || p.author?.username || "Unknown",
    timeAgo: formatTimeAgo(p.createdAt),
    tags: (p.tags ?? []).map((t) => (typeof t === "string" ? t : (t.name ?? t))),
    likes: p.likesCount ?? p.likes?.length ?? 0,
    comments: p.commentsCount ?? 0,
  }));

  const normalizedUsers = users.map((u) => ({
    ...u,
    name: getDisplayName(u) || u.username || "Unknown",
    username: u.username,
    bio: u.bio ?? "",
    followers: u.followers?.length ?? u.followersCount ?? 0,
    postCount: 0,
  }));

  const normalizedTags = tags.map((t) => ({
    ...t,
    tag: t.name,
    postCount: t.postsCount ?? 0,
  }));

  return { posts: normalizedPosts, users: normalizedUsers, tags: normalizedTags };
};

