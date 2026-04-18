import { useNotificationStore } from "@/stores/notificationStore";

export function useNotifications() {
  const {
    notifications,
    unreadCount,
    addNotification,
    markAllRead,
    markRead,
    clearAll,
  } = useNotificationStore();

  return {
    notifications,
    unreadCount,
    addNotification,
    markAllRead,
    markRead,
    clearAll,
  };
}
