import { createActor } from "@/backend";
import { useAuthStore } from "@/stores/authStore";
import { useActor } from "@caffeineai/core-infrastructure";
import { RouterProvider } from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { router } from "./router";

const ADMIN_EMAIL = "sadikbasha17@gmail.com";

/**
 * AppInit — verifies the persisted auth session on every app load.
 *
 * Rules:
 *  - Admin sessions (hardcoded credentials, no backend user) are trusted as-is.
 *  - Regular user sessions are verified by calling actor.getMyProfile().
 *    If the backend returns null the session is stale → clear store → redirect /login.
 *  - While verification is in flight we render nothing to prevent a flash of
 *    protected content before the guard runs.
 */
function AppInit({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, currentUser, logout, loginTimestamp } =
    useAuthStore();
  const { actor, isFetching } = useActor(createActor);
  const [verified, setVerified] = useState(false);
  const ranRef = useRef(false);

  useEffect(() => {
    // Not authenticated — nothing to verify, render immediately
    if (!isAuthenticated) {
      setVerified(true);
      return;
    }

    // Fresh login within the last 10 seconds — trust the session, skip re-verification
    if (loginTimestamp && Date.now() - loginTimestamp < 10_000) {
      setVerified(true);
      return;
    }

    // Admin account has no backend user — trust the persisted session
    if (currentUser?.isAdmin || currentUser?.email === ADMIN_EMAIL) {
      setVerified(true);
      return;
    }

    // Wait for actor to be ready
    if (isFetching || !actor) return;

    // Prevent running twice in StrictMode
    if (ranRef.current) return;
    ranRef.current = true;

    actor
      .getMyProfile()
      .then((profile) => {
        if (!profile) {
          // Stale session — force re-login
          logout();
          router.navigate({ to: "/login" });
        }
        setVerified(true);
      })
      .catch(() => {
        // Network error — clear session to be safe
        logout();
        router.navigate({ to: "/login" });
        setVerified(true);
      });
  }, [isAuthenticated, currentUser, actor, isFetching, logout, loginTimestamp]);

  if (!verified) return null;

  return <>{children}</>;
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <AppInit>
        <RouterProvider router={router} />
      </AppInit>
    </ThemeProvider>
  );
}
