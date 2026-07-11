import * as dashboardApi from "@/api/dashboardApi";

/**
 * dashboardService — business logic for the creator dashboard.
 */
export const dashboardService = {
  getDashboard:         ()  => dashboardApi.getDashboard(),
  getStats:             ()  => dashboardApi.getDashboardStats(),
  getPosts:             ()  => dashboardApi.getDashboardPosts(),
  getDrafts:            ()  => dashboardApi.getDashboardDrafts(),
  getBookmarks:         ()  => dashboardApi.getDashboardBookmarks(),
  getReadingHistory:    ()  => dashboardApi.getDashboardHistory(),
};
