import api from "@/api/axios";
import { formatTimeAgo } from "@/utils/userUtils";

// Normalize backend shape (→ what the existing store/components expect)
const normalize = (n) => ({
  ...n,
  id: n._id,
  read: n.isRead,
  createdAt: formatTimeAgo(n.createdAt),
});

/** GET /notifications  →  normalized array */
export const getNotifications = async () => {
  const res = await api.get("/notifications");
  return (res.data?.notifications ?? []).map(normalize);
};

/** GET /notifications/unread-count  →  number */
export const getUnreadCount = async () => {
  const res = await api.get("/notifications/unread-count");
  return res.data?.unreadCount ?? 0;
};

/** PATCH /notifications/:id/read */
export const markAsRead = async (id) => {
  await api.patch(`/notifications/${id}/read`);
  return { success: true, id };
};

/** PATCH /notifications/read-all */
export const markAllAsRead = async () => {
  await api.patch("/notifications/read-all");
  return { success: true };
};

/** DELETE /notifications/:id */
export const deleteNotification = async (id) => {
  await api.delete(`/notifications/${id}`);
  return { success: true, id };
};

