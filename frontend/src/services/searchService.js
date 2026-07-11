import * as searchApi from "@/api/searchApi";

/**
 * searchService — business logic for full-text search.
 */
export const searchService = {
  search: (query) => searchApi.search(query),
};
