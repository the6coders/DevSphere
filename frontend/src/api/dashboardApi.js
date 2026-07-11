import api from "@/api/axios";
import { formatTimeAgo, getDisplayName } from "@/utils/userUtils";

// ── Normalizers ─────────────────────────────────────────────────────────────────

const normalizePost = (p) => ({
  ...p,
  id: p._id,
  publishedAt: formatTimeAgo(p.publishedAt || p.createdAt),
  readingTime: p.readingTime ? `${p.readingTime} min read` : "< 1 min",
  views: p.views ?? 0,
  likes: p.likesCount ?? p.likes?.length ?? 0,
  comments: p.commentsCount ?? 0,
  coverGradient: null,
  tags: (p.tags ?? []).map((t) => (typeof t === "string" ? t : (t.name ?? t))),
});

const normalizeDraft = (p) => ({
  ...p,
  id: p._id,
  lastEdited: formatTimeAgo(p.updatedAt),
  wordCount: p.readingTime ? p.readingTime * 200 : null,
});

const normalizeHistoryItem = (p) => ({
  ...p,
  id: p._id,
  authorName: getDisplayName(p.author) || p.author?.username || "Unknown",
  readingTime: p.readingTime ? `${p.readingTime} min read` : "< 1 min",
  tags: (p.tags ?? []).map((t) => (typeof t === "string" ? t : (t.name ?? t))).filter(Boolean),
  readAt: formatTimeAgo(p.createdAt),
});

// ── Bundled fetch (used by dashboardStore) ────────────────────────────────────

export const getDashboard = async () => {
  const [overviewRes, postsRes, draftsRes, bookmarksRes, historyRes] =
    await Promise.all([
      api.get("/dashboard/overview"),
      api.get("/dashboard/posts"),
      api.get("/dashboard/drafts"),
      api.get("/dashboard/bookmarks"),
      api.get("/dashboard/history"),
    ]);

  const ov = overviewRes.data;
  const stats = {
    totalPosts: ov.publishedPosts,
    drafts: ov.draftPosts,
    followers: ov.followersCount,
    totalReads: ov.totalViews,
    totalLikes: ov.totalLikes,
    totalComments: ov.totalComments,
    totalBookmarks: ov.totalBookmarks,
  };

  return {
    stats,
    posts: (postsRes.data?.posts ?? []).map(normalizePost),
    drafts: (draftsRes.data?.posts ?? []).map(normalizeDraft),
    bookmarks: (bookmarksRes.data?.posts ?? []).map(normalizePost),
    readingHistory: (historyRes.data?.posts ?? []).map(normalizeHistoryItem),
    profile: null,
  };
};

// Individual endpoints (used by dashboardService directly)
export const getDashboardStats = () => api.get("/dashboard/overview").then(r => r.data);
export const getDashboardPosts = () => api.get("/dashboard/posts").then(r => (r.data?.posts ?? []).map(normalizePost));
export const getDashboardDrafts = () => api.get("/dashboard/drafts").then(r => (r.data?.posts ?? []).map(normalizeDraft));
export const getDashboardBookmarks = () => api.get("/dashboard/bookmarks").then(r => (r.data?.posts ?? []).map(normalizePost));
export const getDashboardHistory = () => api.get("/dashboard/history").then(r => (r.data?.posts ?? []).map(normalizeHistoryItem));

