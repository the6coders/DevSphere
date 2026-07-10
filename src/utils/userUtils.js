/**
 * Converts a display name to a URL-safe username slug.
 */
export const toUsername = (name) =>
  name.toLowerCase().replace(/\s+/g, "");

/**
 * Returns full display name from a backend user object.
 */
export const getDisplayName = (user) => {
  if (!user) return "";
  const full = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
  return full || user.username || "";
};

/**
 * Formats a date/ISO string into a relative "time ago" label.
 */
export const formatTimeAgo = (date) => {
  if (!date) return "";
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return "Just now";
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const mos = Math.floor(days / 30);
  if (mos < 12) return `${mos}mo ago`;
  return `${Math.floor(mos / 12)}y ago`;
};

