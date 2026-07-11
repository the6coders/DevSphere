import * as postApi from "@/api/postApi";

export const postService = {
  getPosts: (params) => postApi.getPosts(params),
  getPostBySlug: (slug) => postApi.getPostBySlug(slug),
  getPostsByUser: (username, params) => postApi.getPostsByUser(username, params),
  getPost: (slug) => postApi.getPostBySlug(slug),
  createPost: (formData) => postApi.createPost(formData),
  updatePost: (id, formData) => postApi.updatePost(id, formData),
  deletePost: (id) => postApi.deletePost(id),
  publishPost: (id) => postApi.publishPost(id),
  unpublishPost: (id) => postApi.unpublishPost(id),
  incrementViews: (id) => postApi.incrementViews(id),
};

