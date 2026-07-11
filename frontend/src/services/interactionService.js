import * as interactionApi from "@/api/interactionApi";

export const interactionService = {
    togglePostLike: (postId) => interactionApi.togglePostLike(postId),
    toggleBookmark: (postId) => interactionApi.toggleBookmark(postId),
    getBookmarks: (params) => interactionApi.getBookmarks(params),
};
