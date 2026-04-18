import { AdminLayout } from "@/components/Layout/AdminLayout";
import { UserLayout } from "@/components/Layout/UserLayout";
import { useAuthStore } from "@/stores/authStore";
import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";

import { Skeleton } from "@/components/ui/skeleton";
import {
  type LazyExoticComponent,
  type ReactNode,
  Suspense,
  lazy,
} from "react";

function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-64 bg-white/10" />
      <Skeleton className="h-4 w-48 bg-white/10" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-32 rounded-xl bg-white/10" />
        ))}
      </div>
    </div>
  );
}

function wrap(Component: LazyExoticComponent<() => ReactNode>) {
  return () => (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

const LoginPage = lazy(() => import("@/pages/Login"));
const RegisterPage = lazy(() => import("@/pages/Register"));
const DashboardPage = lazy(() => import("@/pages/Dashboard"));
const TasksPage = lazy(() => import("@/pages/Tasks"));
const RemindersPage = lazy(() => import("@/pages/Reminders"));
const HabitsPage = lazy(() => import("@/pages/Habits"));
const MedicinesPage = lazy(() => import("@/pages/Medicines"));
const AppointmentsPage = lazy(() => import("@/pages/Appointments"));
const AIAssistantPage = lazy(() => import("@/pages/AIAssistant"));
const AnalyticsPage = lazy(() => import("@/pages/Analytics"));
const ProfilePage = lazy(() => import("@/pages/Profile"));
const AdminDashboardPage = lazy(() => import("@/pages/admin/AdminDashboard"));
const AdminUsersPage = lazy(() => import("@/pages/admin/AdminUsers"));
const AdminAnalyticsPage = lazy(() => import("@/pages/admin/AdminAnalytics"));
const AdminSettingsPage = lazy(() => import("@/pages/admin/AdminSettings"));
const AdminNotificationsPage = lazy(
  () => import("@/pages/admin/AdminNotifications"),
);
const AdminSystemLogsPage = lazy(() => import("@/pages/admin/AdminSystemLogs"));
const AdminUserReportsPage = lazy(
  () => import("@/pages/admin/AdminUserReports"),
);
const AdminFeatureTogglesPage = lazy(
  () => import("@/pages/admin/AdminFeatureToggles"),
);

function requireAuth() {
  const { isAuthenticated, currentUser } = useAuthStore.getState();
  // Only redirect if both isAuthenticated is false AND there is no currentUser.
  // If isAuthenticated is true, trust it — do NOT bounce a freshly logged-in user.
  if (!isAuthenticated && !currentUser) throw redirect({ to: "/login" });
}

function requireAdmin() {
  const { isAuthenticated, currentUser } = useAuthStore.getState();
  if (!isAuthenticated) throw redirect({ to: "/login" });
  if (!currentUser?.isAdmin) throw redirect({ to: "/dashboard" });
}

function redirectIfAuth() {
  const { isAuthenticated, currentUser } = useAuthStore.getState();
  if (isAuthenticated) {
    throw redirect({ to: currentUser?.isAdmin ? "/admin" : "/dashboard" });
  }
}

// Root route
const rootRoute = createRootRoute();

// Public routes
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  beforeLoad: redirectIfAuth,
  component: wrap(LoginPage),
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  beforeLoad: redirectIfAuth,
  component: wrap(RegisterPage),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    const { isAuthenticated, currentUser } = useAuthStore.getState();
    throw redirect({
      to: isAuthenticated
        ? currentUser?.isAdmin
          ? "/admin"
          : "/dashboard"
        : "/login",
    });
  },
  component: () => null,
});

// User layout route
const userLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "user-layout",
  beforeLoad: requireAuth,
  component: UserLayout,
});

const dashboardRoute = createRoute({
  getParentRoute: () => userLayoutRoute,
  path: "/dashboard",
  component: wrap(DashboardPage),
});
const tasksRoute = createRoute({
  getParentRoute: () => userLayoutRoute,
  path: "/tasks",
  component: wrap(TasksPage),
});
const remindersRoute = createRoute({
  getParentRoute: () => userLayoutRoute,
  path: "/reminders",
  component: wrap(RemindersPage),
});
const habitsRoute = createRoute({
  getParentRoute: () => userLayoutRoute,
  path: "/habits",
  component: wrap(HabitsPage),
});
const medicinesRoute = createRoute({
  getParentRoute: () => userLayoutRoute,
  path: "/medicines",
  component: wrap(MedicinesPage),
});
const appointmentsRoute = createRoute({
  getParentRoute: () => userLayoutRoute,
  path: "/appointments",
  component: wrap(AppointmentsPage),
});
const aiAssistantRoute = createRoute({
  getParentRoute: () => userLayoutRoute,
  path: "/ai-assistant",
  component: wrap(AIAssistantPage),
});
const analyticsRoute = createRoute({
  getParentRoute: () => userLayoutRoute,
  path: "/analytics",
  component: wrap(AnalyticsPage),
});
const profileRoute = createRoute({
  getParentRoute: () => userLayoutRoute,
  path: "/profile",
  component: wrap(ProfilePage),
});

// Admin layout route
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "admin-layout",
  beforeLoad: requireAdmin,
  component: AdminLayout,
});

const adminRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin",
  component: wrap(AdminDashboardPage),
});
const adminUsersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/users",
  component: wrap(AdminUsersPage),
});
const adminAnalyticsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/analytics",
  component: wrap(AdminAnalyticsPage),
});
const adminSettingsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/settings",
  component: wrap(AdminSettingsPage),
});
const adminNotificationsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/notifications",
  component: wrap(AdminNotificationsPage),
});
const adminSystemLogsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/logs",
  component: wrap(AdminSystemLogsPage),
});
const adminUserReportsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/users-reports",
  component: wrap(AdminUserReportsPage),
});
const adminFeatureTogglesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/toggles",
  component: wrap(AdminFeatureTogglesPage),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  userLayoutRoute.addChildren([
    dashboardRoute,
    tasksRoute,
    remindersRoute,
    habitsRoute,
    medicinesRoute,
    appointmentsRoute,
    aiAssistantRoute,
    analyticsRoute,
    profileRoute,
  ]),
  adminLayoutRoute.addChildren([
    adminRoute,
    adminUsersRoute,
    adminAnalyticsRoute,
    adminSettingsRoute,
    adminNotificationsRoute,
    adminSystemLogsRoute,
    adminUserReportsRoute,
    adminFeatureTogglesRoute,
  ]),
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
