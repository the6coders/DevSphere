import api from "@/api/axios";

const TAG_COLORS = [
  "bg-blue-600", "bg-yellow-500", "bg-blue-500", "bg-green-600",
  "bg-zinc-200", "bg-cyan-500", "bg-blue-700", "bg-green-500",
  "bg-pink-500", "bg-violet-600", "bg-orange-500", "bg-emerald-500",
];

const getTagColor = (name = "") => {
  const sum = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return TAG_COLORS[sum % TAG_COLORS.length];
};

const normalizeTag = (t) => ({
  ...t,
  id: t._id,
  slug: t.slug,
  name: t.name,
  description: t.description ?? "",
  postCount: t.postsCount ?? 0,
  followers: t.followers?.length ?? 0,
  followersCount: t.followers?.length ?? 0,
  color: getTagColor(t.name),
});

/** GET /tags  →  normalized tag array */
export const getTags = async (params = {}) => {
  const res = await api.get("/tags", { params });
  return (res.data?.tags ?? []).map(normalizeTag);
};

/** GET /tags/trending  →  normalized trending tags array */
export const getTrendingTags = async () => {
  const res = await api.get("/tags/trending");
  return (res.data ?? []).map(normalizeTag);
};

/** GET /tags/:slug  →  normalized tag object */
export const getTagBySlug = async (slug) => {
  const res = await api.get(`/tags/${slug}`);
  return normalizeTag(res.data?.tag ?? {});
};

/** GET /tags/:slug (posts field)  →  posts array */
export const getTagPosts = async (slug) => {
  const res = await api.get(`/tags/${slug}`);
  return res.data?.posts ?? [];
};

