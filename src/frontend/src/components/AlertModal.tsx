import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { onAlert } from "@/services/pollingService";
import type { AlertItem, AlertType } from "@/types";
import { AlarmClock, Bell, Calendar, Clock, Pill, X } from "lucide-react";
import { useEffect, useState } from "react";

const ALERT_CONFIG: Record<
  AlertType,
  { icon: React.ElementType; color: string; bg: string; label: string }
> = {
  alarm: {
    icon: AlarmClock,
    color: "text-destructive",
    bg: "bg-destructive/8 border-destructive/20",
    label: "Alarm",
  },
  reminder: {
    icon: Bell,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-800",
    label: "Reminder",
  },
  medicine: {
    icon: Pill,
    color: "text-accent",
    bg: "bg-primary/8 border-primary/20",
    label: "Medicine",
  },
  appointment: {
    icon: Calendar,
    color: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-50 border-purple-200 dark:bg-purple-950/20 dark:border-purple-800",
    label: "Appointment",
  },
};

interface AlertModalProps {
  onSnooze?: (alert: AlertItem) => void;
}

export function AlertModal({ onSnooze }: AlertModalProps) {
  const [queue, setQueue] = useState<AlertItem[]>([]);
  const current = queue[0] ?? null;

  useEffect(() => {
    onAlert((alert) => {
      setQueue((prev) => [...prev, alert]);
    });
  }, []);

  const dismiss = () => {
    setQueue((prev) => prev.slice(1));
  };

  const snooze = () => {
    if (current) {
      onSnooze?.(current);
    }
    dismiss();
  };

  if (!current) return null;

  const config = ALERT_CONFIG[current.type];
  const Icon = config.icon;

  return (
    <Dialog open={!!current} onOpenChange={(open) => !open && dismiss()}>
      <DialogContent
        className={cn(
          "max-w-sm bg-card border-2 rounded-2xl alert-slide-in",
          config.bg,
        )}
        style={{ boxShadow: "var(--shadow-elevated)" }}
        data-ocid="alert-modal"
      >
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div
              className={cn("p-2.5 rounded-full border shrink-0", config.bg)}
            >
              <Icon className={cn("w-5 h-5", config.color)} />
            </div>
            <div className="min-w-0">
              <p
                className={cn(
                  "text-xs font-semibold uppercase tracking-wider",
                  config.color,
                )}
              >
                {config.label}
              </p>
              <DialogTitle className="text-base mt-0.5 text-foreground">
                {current.title}
              </DialogTitle>
            </div>
          </div>
        </DialogHeader>

        <p className="text-sm text-muted-foreground px-1">{current.message}</p>

        <div className="flex gap-2 mt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-1.5 btn-ghost"
            onClick={snooze}
            data-ocid="alert-snooze-btn"
          >
            <Clock className="w-3.5 h-3.5" />
            Snooze 5 min
          </Button>
          <Button
            size="sm"
            className="flex-1 gap-1.5 btn-primary"
            onClick={dismiss}
            data-ocid="alert-dismiss-btn"
          >
            <X className="w-3.5 h-3.5" />
            Dismiss
          </Button>
        </div>

        {queue.length > 1 && (
          <p className="text-xs text-center text-muted-foreground">
            +{queue.length - 1} more alert{queue.length - 1 > 1 ? "s" : ""}{" "}
            pending
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
