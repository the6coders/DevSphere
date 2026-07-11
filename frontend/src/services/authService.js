import * as authApi from "@/api/authApi";

/**
 * authService — business logic for authentication.
 * Components and stores call this layer, never the API directly.
 */
export const authService = {
  login: (credentials) => authApi.login(credentials),
  register: (data) => authApi.register(data),
  logout: () => authApi.logout(),
  getMe: () => authApi.getMe(),
  updateProfile: (data) => authApi.updateProfile(data),
  updateProfilePicture: (id, formData) => authApi.updateProfilePicture(id, formData),
};
