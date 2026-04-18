import type { NotificationPrefs, User } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStore {
  currentUser: User | null;
  isAuthenticated: boolean;
  loginTimestamp: number | null;
  login: (user: User) => void;
  logout: () => void;
  updateProfile: (
    updates: Partial<Pick<User, "displayName" | "notificationPrefs">>,
  ) => void;
  setNotificationPrefs: (prefs: NotificationPrefs) => void;
  /** Override isAdmin flag — used for belt-and-suspenders admin check */
  setIsAdmin: (value: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      currentUser: null,
      isAuthenticated: false,
      loginTimestamp: null,

      login: (user: User) => {
        set({
          currentUser: { ...user, lastLogin: Date.now() },
          isAuthenticated: true,
          loginTimestamp: Date.now(),
        });
      },

      logout: () => {
        set({
          currentUser: null,
          isAuthenticated: false,
          loginTimestamp: null,
        });
      },

      updateProfile: (updates) => {
        const cur = get().currentUser;
        if (!cur) return;
        set({ currentUser: { ...cur, ...updates } });
      },

      setNotificationPrefs: (prefs) => {
        const cur = get().currentUser;
        if (!cur) return;
        set({ currentUser: { ...cur, notificationPrefs: prefs } });
      },

      setIsAdmin: (value) => {
        const cur = get().currentUser;
        if (!cur) return;
        set({ currentUser: { ...cur, isAdmin: value } });
      },
    }),
    {
      name: "lifesync-auth",
      partialize: (s) => ({
        currentUser: s.currentUser,
        isAuthenticated: s.isAuthenticated,
        loginTimestamp: s.loginTimestamp,
      }),
    },
  ),
);
