import { create } from "zustand";
import { userService } from "@/services/userService";

/**
 * useUserStore — user profile state.
 *
 * Stores the currently viewed profile plus their posts.
 */
export const useUserStore = create((set) => ({
  user: null,
  userPosts: [],
  loading: false,
  error: null,

  fetchProfile: async (username) => {
    set({ loading: true, error: null, user: null, userPosts: [] });
    try {
      const [user, userPosts] = await Promise.all([
        userService.getUser(username),
        userService.getUserPosts(username),
      ]);
      const totalPosts = userPosts.length;
      const totalReads = userPosts.reduce((sum, p) => sum + (p.views ?? 0), 0);
      set({
        user: {
          ...user,
          // Derived fields expected by ProfileHeader and ProfileStats
          name: (`${user.firstName ?? ""} ${user.lastName ?? ""}`).trim() || user.username,
          joinDate: user.createdAt
            ? new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
            : "",
          followers: user.followers?.length ?? 0,
          following: user.following?.length ?? 0,
          totalPosts,
          totalReads,
        },
        userPosts,
        loading: false,
      });
    } catch (err) {
      set({ error: err.message ?? "User not found.", loading: false });
    }
  },

  updateProfile: async (data) => {
    set({ loading: true, error: null });
    try {
      const res = await userService.updateProfile(data);
      // Backend returns { success, message, user }; extract user
      const updatedUser = res?.user ?? res;
      set((state) => ({
        user: state.user
          ? {
            ...state.user,
            ...updatedUser,
            // Re-derive display fields
            name: (`${updatedUser.firstName ?? ""} ${updatedUser.lastName ?? ""}`).trim() ||
              updatedUser.username,
            // Preserve computed counts
            followers: state.user.followers,
            following: state.user.following,
            totalPosts: state.user.totalPosts,
            totalReads: state.user.totalReads,
          }
          : state.user,
        loading: false,
      }));
      return { success: true };
    } catch (err) {
      set({ error: err.message, loading: false });
      return { success: false, message: err.message };
    }
  },

  clearProfile: () => set({ user: null, userPosts: [], error: null }),
}));
