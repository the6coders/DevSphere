/**
 * ENDPOINTS — maps every feature to its future Express route.
 *
 * This file is the single source of truth for API paths.
 * When the real backend is ready, only the API layer (src/api/) changes.
 */

export const ENDPOINTS = {
  AUTH: {
    LOGIN:           "/auth/login",
    REGISTER:        "/auth/register",
    LOGOUT:          "/auth/logout",
    REFRESH:         "/auth/refresh",
    ME:              "/auth/me",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD:  "/auth/reset-password",
  },

  POSTS: {
    LIST:    "/posts",
    BY_ID:   (id)   => `/posts/${id}`,
    CREATE:  "/posts",
    UPDATE:  (id)   => `/posts/${id}`,
    DELETE:  (id)   => `/posts/${id}`,
    LIKES:   (id)   => `/posts/${id}/likes`,
  },

  ARTICLES: {
    BY_ID:   (id)   => `/articles/${id}`,
    BY_SLUG: (slug) => `/articles/${slug}`,
  },

  USERS: {
    LIST:          "/users",
    BY_USERNAME:   (u) => `/users/${u}`,
    POSTS:         (u) => `/users/${u}/posts`,
    FOLLOWERS:     (u) => `/users/${u}/followers`,
    FOLLOWING:     (u) => `/users/${u}/following`,
    FOLLOW:        (u) => `/users/${u}/follow`,
    UNFOLLOW:      (u) => `/users/${u}/unfollow`,
    UPDATE_ME:     "/users/me",
  },

  COMMENTS: {
    BY_POST: (postId)               => `/posts/${postId}/comments`,
    CREATE:  (postId)               => `/posts/${postId}/comments`,
    REPLY:   (postId, commentId)    => `/posts/${postId}/comments/${commentId}/replies`,
    LIKE:    (commentId)            => `/comments/${commentId}/likes`,
    DELETE:  (commentId)            => `/comments/${commentId}`,
  },

  TAGS: {
    LIST:    "/tags",
    BY_SLUG: (slug) => `/tags/${slug}`,
    POSTS:   (slug) => `/tags/${slug}/posts`,
    FOLLOW:  (slug) => `/tags/${slug}/follow`,
  },

  BOOKMARKS: {
    LIST:   "/bookmarks",
    ADD:    "/bookmarks",
    REMOVE: (postId) => `/bookmarks/${postId}`,
  },

  LIKES: {
    TOGGLE_POST:    (postId)    => `/posts/${postId}/likes`,
    TOGGLE_COMMENT: (commentId) => `/comments/${commentId}/likes`,
  },

  NOTIFICATIONS: {
    LIST:      "/notifications",
    MARK_READ: (id) => `/notifications/${id}/read`,
    MARK_ALL:  "/notifications/read-all",
  },

  SEARCH: {
    ALL: "/search",
  },

  DASHBOARD: {
    OVERVIEW:  "/dashboard",
    STATS:     "/dashboard/stats",
    POSTS:     "/dashboard/posts",
    DRAFTS:    "/dashboard/drafts",
    BOOKMARKS: "/dashboard/bookmarks",
    HISTORY:   "/dashboard/history",
  },
};
