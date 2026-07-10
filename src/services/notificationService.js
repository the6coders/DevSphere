import * as notificationApi from "@/api/notificationApi";

export const notificationService = {
  getNotifications: () => notificationApi.getNotifications(),
  getUnreadCount: () => notificationApi.getUnreadCount(),
  markAsRead: (id) => notificationApi.markAsRead(id),
  markAllAsRead: () => notificationApi.markAllAsRead(),
  deleteNotification: (id) => notificationApi.deleteNotification(id),
};

