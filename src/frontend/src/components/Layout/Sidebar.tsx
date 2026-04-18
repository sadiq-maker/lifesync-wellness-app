import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  BarChart2,
  Bell,
  Bot,
  Calendar,
  CheckSquare,
  LayoutDashboard,
  Pill,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/tasks", icon: CheckSquare, label: "Tasks" },
  { to: "/reminders", icon: Bell, label: "Reminders & Alarms" },
  { to: "/habits", icon: Activity, label: "Habits" },
  { to: "/medicines", icon: Pill, label: "Medicines" },
  { to: "/appointments", icon: Calendar, label: "Appointments" },
  { to: "/ai-assistant", icon: Bot, label: "AI Assistant" },
  { to: "/analytics", icon: BarChart2, label: "Analytics" },
  { to: "/profile", icon: User, label: "Profile" },
] as const;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  // Sliding accent bar state
  const [barStyle, setBarStyle] = useState<{ top: number; height: number }>({
    top: 0,
    height: 40,
  });
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const navRef = useRef<HTMLElement>(null);

  // Update bar position whenever active route changes
  useEffect(() => {
    const activeEl = linkRefs.current.get(currentPath);
    const navEl = navRef.current;
    if (!activeEl || !navEl) return;
    const navRect = navEl.getBoundingClientRect();
    const linkRect = activeEl.getBoundingClientRect();
    setBarStyle({
      top: linkRect.top - navRect.top + navEl.scrollTop,
      height: linkRect.height,
    });
  }, [currentPath]);

  return (
    <>
      {/* Overlay for mobile — with blur */}
      <div
        className={cn(
          "fixed inset-0 z-30 lg:hidden transition-all duration-300",
          isOpen
            ? "opacity-100 pointer-events-auto backdrop-blur-sm bg-foreground/20"
            : "opacity-0 pointer-events-none",
        )}
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={0}
        aria-label="Close sidebar"
      />

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-60 z-40 flex flex-col",
          "lg:translate-x-0 lg:static lg:z-auto",
          "bg-card border-r border-border shadow-sm",
          "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
        data-ocid="user-sidebar"
      >
        {/* Sidebar header */}
        <div className="h-14 flex items-center px-4 justify-between border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-sm">
              <span className="text-primary-foreground font-bold text-xs font-display">
                L
              </span>
            </div>
            <span className="font-display font-semibold text-base tracking-tight text-foreground">
              LifeSync
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors duration-200"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Navigation */}
        <nav
          ref={navRef}
          className="p-3 flex flex-col space-y-1 overflow-y-auto flex-1 relative"
          aria-label="Main navigation"
        >
          {/* Sliding active bar */}
          <span
            className="absolute left-3 w-0.5 rounded-full pointer-events-none z-10"
            style={{
              top: barStyle.top + 4,
              height: barStyle.height - 8,
              background: "oklch(var(--accent))",
              transition:
                "top 0.3s cubic-bezier(0.16,1,0.3,1), height 0.3s cubic-bezier(0.16,1,0.3,1), opacity 0.2s ease",
              opacity: NAV_ITEMS.some((n) => n.to === currentPath) ? 1 : 0,
            }}
            aria-hidden="true"
          />

          {NAV_ITEMS.map(({ to, icon: Icon, label }, index) => {
            const isActive = currentPath === to;
            return (
              <Link
                key={to}
                to={to}
                ref={(el) => {
                  if (el) linkRefs.current.set(to, el);
                  else linkRefs.current.delete(to);
                }}
                onClick={onClose}
                className={cn(
                  "group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 stagger-item",
                  isActive
                    ? "bg-primary/12 text-accent font-semibold shadow-sm"
                    : "text-muted-foreground hover:bg-primary/8 hover:text-foreground",
                )}
                style={
                  {
                    "--stagger-delay": `${index * 40}ms`,
                  } as React.CSSProperties
                }
                data-ocid={`nav-${to.replace("/", "")}`}
              >
                <Icon
                  className={cn(
                    "w-4 h-4 shrink-0 transition-all duration-200",
                    isActive
                      ? "text-accent"
                      : "text-muted-foreground group-hover:text-accent group-hover:-translate-y-0.5",
                  )}
                />
                <span
                  className={cn(
                    "truncate transition-all duration-200",
                    !isActive &&
                      "group-hover:shimmer-text group-hover:font-medium",
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom brand */}
        <div className="p-4 border-t border-border">
          <p className="text-xs text-muted-foreground/50 text-center">
            © {new Date().getFullYear()} LifeSync
          </p>
        </div>
      </aside>
    </>
  );
}
