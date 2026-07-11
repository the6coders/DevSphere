import * as userApi from "@/api/userApi";

export const userService = {
  getUsers: () => userApi.getUsers(),
  getUser: (username) => userApi.getUserByUsername(username),
  getUserPosts: (username) => userApi.getUserPosts(username),
  updateProfile: (data) => userApi.updateProfile(data),
  updateUserProfilePicture: (id, fd) => userApi.updateUserProfilePicture(id, fd),
  followUser: (username) => userApi.followUser(username),
  unfollowUser: (username) => userApi.unfollowUser(username),
};

