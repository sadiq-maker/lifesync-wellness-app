import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
  BarChart2,
  Bell,
  FileText,
  LayoutDashboard,
  LogOut,
  ScrollText,
  Settings,
  ToggleLeft,
  Users,
  X,
} from "lucide-react";
import type React from "react";

const ADMIN_NAV: Array<{
  to: string;
  icon: LucideIcon;
  label: string;
  exact?: boolean;
}> = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard", exact: true },
  { to: "/admin/users", icon: Users, label: "Users" },
  { to: "/admin/analytics", icon: BarChart2, label: "Analytics" },
  { to: "/admin/settings", icon: Settings, label: "Settings" },
  { to: "/admin/notifications", icon: Bell, label: "Notifications" },
  { to: "/admin/logs", icon: ScrollText, label: "System Logs" },
  { to: "/admin/users-reports", icon: FileText, label: "User Reports" },
  { to: "/admin/toggles", icon: ToggleLeft, label: "Feature Toggles" },
];

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const { signOut } = useAuth();
  const router = useRouter();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const handleLogout = () => {
    signOut();
    router.navigate({ to: "/login" });
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden transition-smooth"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-60 z-40 transition-transform duration-300 flex flex-col",
          "lg:translate-x-0 lg:static lg:z-auto",
          "bg-card border-r border-border",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
        data-ocid="admin-sidebar"
      >
        {/* Header */}
        <div className="h-16 flex items-center px-4 justify-between border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-sm">
              <span className="text-primary-foreground font-bold text-sm font-display">
                L
              </span>
            </div>
            <div>
              <span className="font-display font-bold text-sm text-foreground">
                LifeSync
              </span>
              <p className="text-xs text-muted-foreground -mt-0.5">
                Admin Panel
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-accent/20"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Navigation */}
        <nav
          className="p-3 flex flex-col gap-0.5 flex-1 overflow-y-auto"
          aria-label="Admin navigation"
        >
          {ADMIN_NAV.map(({ to, icon: Icon, label, exact }, index) => {
            const isActive = exact
              ? currentPath === to
              : currentPath.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth fade-in",
                  isActive
                    ? "bg-primary/20 text-primary border border-primary/30 shadow-sm font-semibold"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
                style={{ animationDelay: `${index * 0.04}s` }}
                data-ocid={`admin-nav-${to.replace("/admin", "").replace("/", "") || "dashboard"}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-border">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium w-full text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
            data-ocid="admin-logout-btn"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
