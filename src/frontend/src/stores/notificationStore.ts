import type { AppNotification, NotificationType } from "@/types";
import { create } from "zustand";

interface NotificationStore {
  notifications: AppNotification[];
  unreadCount: number;
  addNotification: (
    type: NotificationType,
    title: string,
    message: string,
  ) => void;
  markAllRead: () => void;
  markRead: (id: string) => void;
  clearAll: () => void;
}

function computeUnread(notifications: AppNotification[]) {
  return notifications.filter((n) => !n.isRead).length;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [
    {
      id: "notif-1",
      userId: "user-001",
      type: "ReminderTriggered" as const,
      title: "Morning Meditation",
      message: "Time for your 10-minute morning meditation session.",
      isRead: false,
      createdAt: Date.now() - 5 * 60 * 1000,
    },
    {
      id: "notif-2",
      userId: "user-001",
      type: "MedicineTime" as const,
      title: "Vitamin D Reminder",
      message: "Take your Vitamin D supplement with breakfast.",
      isRead: false,
      createdAt: Date.now() - 20 * 60 * 1000,
    },
    {
      id: "notif-3",
      userId: "user-001",
      type: "TaskDue" as const,
      title: "Task Due Soon",
      message: "Submit weekly progress report — due in 1 hour.",
      isRead: true,
      createdAt: Date.now() - 60 * 60 * 1000,
    },
    {
      id: "notif-4",
      userId: "user-001",
      type: "AppointmentSoon" as const,
      title: "Appointment Reminder",
      message: "Dr. Chen appointment in 30 minutes at City Medical Center.",
      isRead: true,
      createdAt: Date.now() - 2 * 60 * 60 * 1000,
    },
  ],
  unreadCount: 2,

  addNotification: (type, title, message) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      userId: "current",
      type,
      title,
      message,
      isRead: false,
      createdAt: Date.now(),
    };
    set((s) => {
      const updated = [newNotif, ...s.notifications].slice(0, 20);
      return { notifications: updated, unreadCount: computeUnread(updated) };
    });
  },

  markAllRead: () => {
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    }));
  },

  markRead: (id) => {
    set((s) => {
      const updated = s.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n,
      );
      return { notifications: updated, unreadCount: computeUnread(updated) };
    });
  },

  clearAll: () => set({ notifications: [], unreadCount: 0 }),
}));
