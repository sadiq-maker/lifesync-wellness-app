import { createActor } from "@/backend";
import { useAuthStore } from "@/stores/authStore";
import type { User } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useCallback } from "react";

/**
 * Hash a plaintext password using SHA-256 via the Web Crypto API.
 * Returns a lowercase hex string.
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Primary auth hook — custom email+password auth via backend loginUser().
 *
 * Usage:
 *   const { signIn, signOut, currentUser, isAuthenticated, isAdmin } = useAuth();
 *
 * signIn(email, password) hashes the password and calls backend.loginUser().
 * On success, stores UserPublic in authStore (persisted to localStorage).
 */
export function useAuth() {
  const { login, logout, currentUser, isAuthenticated } = useAuthStore();
  const { actor } = useActor(createActor);

  /**
   * Sign in with email + password.
   * Hashes the password with SHA-256 before sending to backend.
   * Returns { ok: true } on success or { ok: false, error: string } on failure.
   */
  const signIn = useCallback(
    async (
      email: string,
      password: string,
    ): Promise<{ ok: boolean; error?: string; isAdmin?: boolean }> => {
      if (!actor) {
        return { ok: false, error: "Backend not ready — please try again." };
      }
      try {
        const normalizedEmail = email.trim().toLowerCase();
        const hash = await hashPassword(password);

        let profile: Awaited<ReturnType<typeof actor.loginUser>>;
        try {
          profile = await actor.loginUser(normalizedEmail, hash);
        } catch (networkErr) {
          console.error("loginUser network/canister error:", networkErr);
          return {
            ok: false,
            error:
              "Could not reach the server. Please check your connection and try again.",
          };
        }

        if (!profile) {
          return { ok: false, error: "Invalid email or password." };
        }

        // Safely extract fields — guard against unexpected shapes
        const idText: string =
          typeof profile.id?.toText === "function"
            ? profile.id.toText()
            : String(profile.id);

        const notifPrefs = profile.notificationPrefs ?? {
          remindersEnabled: true,
          alarmsEnabled: true,
          medicineAlertsEnabled: true,
        };

        const user: User = {
          id: idText,
          email: profile.email || normalizedEmail,
          displayName: profile.displayName || normalizedEmail,
          isAdmin: Boolean(profile.isAdmin),
          createdAt: profile.createdAt
            ? Number(profile.createdAt) / 1_000_000
            : Date.now(),
          lastLogin: profile.lastLoginAt
            ? Number(profile.lastLoginAt) / 1_000_000
            : Date.now(),
          isActive: profile.isActive !== false,
          notificationPrefs: {
            reminders: Boolean(notifPrefs.remindersEnabled),
            alarms: Boolean(notifPrefs.alarmsEnabled),
            medicineAlerts: Boolean(notifPrefs.medicineAlertsEnabled),
          },
        };

        login(user);
        return { ok: true, isAdmin: user.isAdmin };
      } catch (err) {
        console.error("signIn unexpected error:", err);
        return {
          ok: false,
          error:
            "Sign-in failed — please try again. If the problem persists, refresh the page.",
        };
      }
    },
    [actor, login],
  );

  /** Sign out: clear the Zustand auth store (removes from localStorage too) */
  const signOut = useCallback(() => {
    logout();
  }, [logout]);

  return {
    currentUser,
    isAuthenticated,
    isAdmin: currentUser?.isAdmin ?? false,
    actor,
    signIn,
    signOut,
  };
}
