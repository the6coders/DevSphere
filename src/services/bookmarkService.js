import * as bookmarkApi from "@/api/bookmarkApi";

/**
 * bookmarkService — business logic for user bookmarks.
 */
export const bookmarkService = {
  getBookmarks:    ()        => bookmarkApi.getBookmarks(),
  addBookmark:     (postId)  => bookmarkApi.addBookmark(postId),
  removeBookmark:  (postId)  => bookmarkApi.removeBookmark(postId),
  isBookmarked:    (postId)  => bookmarkApi.isBookmarked(postId),
};
