import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useNotifications } from "@/hooks/useNotifications";
import { cn } from "@/lib/utils";
import type { NotificationType } from "@/types";
import { formatDistanceToNow } from "date-fns";
import {
  Bell,
  BellRing,
  Calendar,
  Check,
  ClipboardList,
  Clock,
  Pill,
  Trash2,
} from "lucide-react";

interface TypeConfig {
  icon: React.ElementType;
  color: string;
  bg: string;
  borderColor: string;
}

const TYPE_CONFIG: Record<NotificationType, TypeConfig> = {
  TaskDue: {
    icon: ClipboardList,
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/40",
    borderColor: "border-blue-400/60",
  },
  ReminderTriggered: {
    icon: Clock,
    color: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/40",
    borderColor: "border-amber-400/60",
  },
  AlarmTriggered: {
    icon: BellRing,
    color: "text-red-500",
    bg: "bg-red-50 dark:bg-red-950/40",
    borderColor: "border-red-400/60",
  },
  MedicineTime: {
    icon: Pill,
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-950/40",
    borderColor: "border-orange-400/60",
  },
  AppointmentSoon: {
    icon: Calendar,
    color: "text-purple-500",
    bg: "bg-purple-50 dark:bg-purple-950/40",
    borderColor: "border-purple-400/60",
  },
};

export function NotificationCenter() {
  const { notifications, unreadCount, markAllRead, markRead, clearAll } =
    useNotifications();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-smooth"
          aria-label="Notifications"
          data-ocid="notification-bell"
        >
          <Bell className="w-4.5 h-4.5" />
          {unreadCount > 0 && (
            <span
              className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold text-white"
              style={{ animation: "fabDotPulse 1.8s ease-in-out infinite" }}
              data-ocid="notification-badge"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-80 p-0 bg-card border-border modal-scale-in"
        style={{ boxShadow: "var(--shadow-elevated)" }}
        data-ocid="notification-panel"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
          <div>
            <h3 className="font-semibold text-sm text-foreground">
              Notifications
            </h3>
            <p className="text-xs text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}
            </p>
          </div>
          <div className="flex gap-1">
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-primary/10"
                onClick={markAllRead}
                title="Mark all as read"
                data-ocid="mark-all-read-btn"
              >
                <Check className="w-3.5 h-3.5" />
              </Button>
            )}
            {notifications.length > 0 && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                onClick={clearAll}
                title="Clear all notifications"
                data-ocid="clear-all-btn"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            )}
          </div>
        </div>

        {/* List */}
        <ScrollArea className="max-h-[360px]">
          {notifications.length === 0 ? (
            <div className="py-10 text-center" data-ocid="notifications-empty">
              <Bell className="w-10 h-10 mx-auto text-muted-foreground/30 mb-3" />
              <p className="text-sm font-medium text-muted-foreground">
                No notifications yet
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                You're all caught up!
              </p>
            </div>
          ) : (
            <div>
              {notifications.slice(0, 20).map((notif, idx) => {
                const config = TYPE_CONFIG[notif.type];
                const Icon = config.icon;
                const timeAgo = formatDistanceToNow(notif.createdAt, {
                  addSuffix: true,
                });

                return (
                  <div key={notif.id}>
                    <button
                      type="button"
                      className={cn(
                        "card-hover w-full flex gap-3 p-3 text-left border-l-[3px] rounded-none transition-smooth hover:bg-primary/5",
                        !notif.isRead ? "bg-primary/5" : "bg-transparent",
                        config.borderColor,
                      )}
                      onClick={() => markRead(notif.id)}
                      data-ocid={`notification-item-${notif.id}`}
                    >
                      <div
                        className={cn(
                          "mt-0.5 shrink-0 w-7 h-7 rounded-lg flex items-center justify-center",
                          config.bg,
                        )}
                      >
                        <Icon className={cn("w-3.5 h-3.5", config.color)} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p
                            className={cn(
                              "text-sm leading-snug truncate",
                              !notif.isRead
                                ? "font-semibold text-foreground"
                                : "font-medium text-foreground/80",
                            )}
                          >
                            {notif.title}
                          </p>
                          {!notif.isRead && (
                            <span
                              className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0"
                              style={{
                                animation:
                                  "fabDotPulse 1.8s ease-in-out infinite",
                              }}
                            />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                          {notif.message}
                        </p>
                        <p className="text-xs text-muted-foreground/50 mt-1">
                          {timeAgo}
                        </p>
                      </div>
                    </button>
                    {idx < notifications.length - 1 && (
                      <Separator className="opacity-40" />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="border-t border-border px-4 py-2 bg-muted/20">
            <p className="text-xs text-muted-foreground text-center">
              Showing last {Math.min(notifications.length, 20)} notifications
            </p>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
