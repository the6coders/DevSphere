/**
 * articleApi — mirrors GET /articles/:id Express routes.
 *
 * Swap: replace with api.get(ENDPOINTS.ARTICLES.BY_ID(id))
 */
import { posts } from "@/mock/posts";
import { getArticleById } from "@/mock/articleDetail";

const delay = (ms = 600) => new Promise((r) => setTimeout(r, ms));

/**
 * GET /articles/:id
 */
export const getArticle = async (id) => {
  await delay();
  const feedPost = posts.find((p) => p.id === Number(id));
  const article  = getArticleById(Number(id), feedPost);
  if (!article) {
    const err = new Error("Article not found.");
    err.status = 404;
    throw err;
  }
  return article;
};
