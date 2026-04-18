import { Toaster } from "@/components/ui/sonner";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { AdminSidebar } from "./AdminSidebar";
import { Header } from "./Header";

/** Page transition wrapper — re-mounts on route change to trigger enter anim */
function PageTransition({ routeKey }: { routeKey: string }) {
  return (
    <div key={routeKey} className="page-transition-enter">
      <Outlet />
    </div>
  );
}

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <div className="flex h-screen overflow-hidden bg-background transition-smooth">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden transition-all duration-200">
        <Header
          onMenuToggle={() => setSidebarOpen((v) => !v)}
          showMenuButton
          isAdmin
        />
        <main className="flex-1 overflow-y-auto bg-background animate-fadeIn">
          <div className="p-4 md:p-6">
            <PageTransition routeKey={currentPath} />
          </div>
        </main>
      </div>

      <Toaster position="top-right" richColors />
    </div>
  );
}
