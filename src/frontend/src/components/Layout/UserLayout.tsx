import { createActor } from "@/backend";
import { AlertModal } from "@/components/AlertModal";
import { ChatFAB } from "@/components/ChatFAB";
import { Toaster } from "@/components/ui/sonner";
import { getAppointmentsSnapshot } from "@/hooks/useAppointments";
import { getMedicinesSnapshot } from "@/hooks/useMedicines";
import { getAlarmsSnapshot, getRemindersSnapshot } from "@/hooks/useReminders";
import {
  SEED_INPUTS,
  getSeedKey,
  getTasksSnapshot,
  inputToCreateTaskRequest,
  setTaskStore,
  taskPublicToTask,
} from "@/hooks/useTasks";
import { startPolling, stopPolling } from "@/services/pollingService";
import { useAuthStore } from "@/stores/authStore";
import { useNotificationStore } from "@/stores/notificationStore";
import { useActor } from "@caffeineai/core-infrastructure";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

const ADMIN_EMAIL = "sadikbasha17@gmail.com";

/** Page transition wrapper — re-mounts on route change to trigger enter anim */
function PageTransition({ routeKey }: { routeKey: string }) {
  return (
    <div key={routeKey} className="page-transition-enter">
      <Outlet />
    </div>
  );
}

/**
 * useTaskInit — fetches tasks from the backend and hydrates the in-memory store.
 * On first login (no seed flag set), creates seed tasks in the backend first.
 */
function useTaskInit() {
  const { currentUser } = useAuthStore();
  const { actor, isFetching } = useActor(createActor);
  const ranRef = useRef(false);

  useEffect(() => {
    if (!actor || isFetching) return;
    if (
      !currentUser ||
      currentUser.isAdmin ||
      currentUser.email === ADMIN_EMAIL
    )
      return;
    if (ranRef.current) return;
    ranRef.current = true;

    const email = currentUser.email;

    async function init() {
      if (!actor) return;

      try {
        // Fetch existing tasks from backend
        const backendTasks = await actor.listMyTasks();

        // If user has no tasks and hasn't been seeded yet, seed them
        const seedKey = getSeedKey(email);
        if (
          backendTasks.length === 0 &&
          localStorage.getItem(seedKey) !== "1"
        ) {
          // Create all seed tasks in the backend
          await Promise.allSettled(
            SEED_INPUTS.map((input) =>
              actor.createTask(inputToCreateTaskRequest(input)),
            ),
          );

          // Mark seeded so we don't re-seed on next refresh
          localStorage.setItem(seedKey, "1");

          // Fetch again after seeding to get the canonical backend list
          const seededTasks = await actor.listMyTasks();
          setTaskStore(seededTasks.map(taskPublicToTask));
        } else {
          // Hydrate store from backend data
          setTaskStore(backendTasks.map(taskPublicToTask));
          // Mark seeded if there are tasks (could be from a previous device/session)
          if (backendTasks.length > 0) {
            localStorage.setItem(getSeedKey(email), "1");
          }
        }
      } catch (err) {
        console.error("useTaskInit: failed to hydrate tasks", err);
      }
    }

    init();
  }, [actor, isFetching, currentUser]);
}

export function UserLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const addNotification = useNotificationStore((s) => s.addNotification);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  // Hydrate task store from backend on mount
  useTaskInit();

  useEffect(() => {
    import("@/services/pollingService").then(({ onNotify }) => {
      onNotify((type, title, message) => {
        addNotification(type, title, message);
      });
    });

    startPolling(
      () => ({
        reminders: getRemindersSnapshot(),
        alarms: getAlarmsSnapshot(),
        medicines: getMedicinesSnapshot(),
        appointments: getAppointmentsSnapshot(),
        tasks: getTasksSnapshot(),
      }),
      60_000,
    );
    return () => stopPolling();
  }, [addNotification]);

  return (
    <div className="flex h-screen overflow-hidden bg-background transition-smooth">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden transition-all duration-200">
        <Header
          onMenuToggle={() => setSidebarOpen((v) => !v)}
          showMenuButton
          isAdmin={false}
        />
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="p-4 md:p-6">
            <PageTransition routeKey={currentPath} />
          </div>
        </main>
      </div>

      <AlertModal />
      <Toaster position="top-right" richColors />
      <ChatFAB />
    </div>
  );
}
