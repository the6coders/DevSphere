import * as articleApi from "@/api/articleApi";

/**
 * articleService — business logic for full article content.
 */
export const articleService = {
  getArticle: (id) => articleApi.getArticle(id),
};
