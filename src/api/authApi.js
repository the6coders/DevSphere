import api from "@/api/axios";

/** POST /auth/login  →  { success, message, token, user } */
export const login = async (credentials) => {
  return api.post("/auth/login", credentials);
};

/** POST /auth/register  →  { success, message, user }  (no token) */
export const register = async (userData) => {
  return api.post("/auth/register", userData);
};

/** POST /auth/logout */
export const logout = async () => {
  return api.post("/auth/logout").catch(() => ({}));
};

/** GET /users/me  — returns the user object directly */
export const getMe = async () => {
  const { data } = await api.get("/users/me");
  return data.user;
};

/** PATCH /users/updateProfile */
export const updateProfile = async (profileData) => {
  return api.patch("/users/updateProfile", profileData);
};

/** PATCH /users/update/:id/profile-picture  (multipart/form-data) */
export const updateProfilePicture = async (id, formData) => {
  return api.patch(`/users/update/${id}/profile-picture`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};



// /**
//  * POST /auth/refresh
//  */
// export const refreshToken = async (token) => {
//   await delay(400);
//   if (!token) {
//     const err = new Error("No refresh token.");
//     err.status = 401;
//     throw err;
//   }
//   return { token: "mock-new-access-token-jwt" };
// };

// /**
//  * POST /auth/forgot-password
//  */
// export const forgotPassword = async ({ email }) => {
//   await delay(600);
//   return { message: `Reset link sent to ${email}` };
// };

// /**
//  * POST /auth/reset-password
//  */
// export const resetPassword = async ({ token, password }) => {
//   await delay(700);
//   if (!token || !password) {
//     const err = new Error("Token and password are required.");
//     err.status = 422;
//     throw err;
//   }
//   return { message: "Password reset successfully." };
// };
