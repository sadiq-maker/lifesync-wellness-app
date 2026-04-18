import { useAuthStore } from "@/stores/authStore";
import { useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef } from "react";

const SESSION_TIMEOUT_MS = 5400 * 1000; // 1.5 hours
const WARNING_THRESHOLD_MS = 5100 * 1000; // 5 min before timeout
const CHECK_INTERVAL_MS = 30 * 1000; // check every 30s

interface UseSessionTimeoutOptions {
  onWarning: () => void;
  onExpired: () => void;
}

export function useSessionTimeout({
  onWarning,
  onExpired,
}: UseSessionTimeoutOptions) {
  const lastActivityRef = useRef<number>(Date.now());
  const warnedRef = useRef<boolean>(false);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const resetActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
    warnedRef.current = false;
  }, []);

  useEffect(() => {
    const handleActivity = () => resetActivity();

    window.addEventListener("mousemove", handleActivity, { passive: true });
    window.addEventListener("keydown", handleActivity, { passive: true });
    window.addEventListener("click", handleActivity, { passive: true });
    window.addEventListener("touchstart", handleActivity, { passive: true });

    const interval = setInterval(() => {
      const idleMs = Date.now() - lastActivityRef.current;

      if (idleMs >= SESSION_TIMEOUT_MS) {
        clearInterval(interval);
        logout();
        onExpired();
        navigate({ to: "/login" });
        return;
      }

      if (idleMs >= WARNING_THRESHOLD_MS && !warnedRef.current) {
        warnedRef.current = true;
        onWarning();
      }
    }, CHECK_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      window.removeEventListener("mousemove", handleActivity);
      window.removeEventListener("keydown", handleActivity);
      window.removeEventListener("click", handleActivity);
      window.removeEventListener("touchstart", handleActivity);
    };
  }, [logout, navigate, onWarning, onExpired, resetActivity]);

  return { resetActivity };
}
