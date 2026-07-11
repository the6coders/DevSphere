/**
 * bookmarkApi — mirrors GET/POST/DELETE /bookmarks Express routes.
 *
 * Swap: replace with api.get(ENDPOINTS.BOOKMARKS.LIST)
 */
import { myBookmarks } from "@/mock/dashboard";

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

// In-memory toggle store (resets on page refresh — real backend handles persistence)
const _bookmarked = new Set(myBookmarks.map((p) => p.id));

/**
 * GET /bookmarks
 */
export const getBookmarks = async () => {
  await delay();
  return myBookmarks.filter((p) => _bookmarked.has(p.id));
};

/**
 * POST /bookmarks  { postId }
 */
export const addBookmark = async (postId) => {
  await delay(300);
  _bookmarked.add(postId);
  return { bookmarked: true, postId };
};

/**
 * DELETE /bookmarks/:postId
 */
export const removeBookmark = async (postId) => {
  await delay(300);
  _bookmarked.delete(postId);
  return { bookmarked: false, postId };
};

/**
 * Helper — is a post bookmarked?
 */
export const isBookmarked = (postId) => _bookmarked.has(postId);
