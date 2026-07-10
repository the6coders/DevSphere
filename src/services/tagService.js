import * as tagApi from "@/api/tagApi";

export const tagService = {
  getTags: (params) => tagApi.getTags(params),
  getTrendingTags: () => tagApi.getTrendingTags(),
  getTag: (slug) => tagApi.getTagBySlug(slug),
  getTagPosts: (slug) => tagApi.getTagPosts(slug),
};

