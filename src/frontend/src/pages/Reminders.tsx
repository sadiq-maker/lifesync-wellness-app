import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useReminders } from "@/hooks/useReminders";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useTasks } from "@/hooks/useTasks";
import { cn } from "@/lib/utils";
import {
  acknowledgeAlert,
  startPolling,
  stopPolling,
} from "@/services/pollingService";
import type {
  CreateAlarmInput,
  CreateReminderInput,
  Recurrence,
} from "@/types";
import {
  AlarmClock,
  Bell,
  Clock,
  Link2,
  Plus,
  RotateCcw,
  Trash2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const RECURRENCE_COLORS: Record<Recurrence, string> = {
  Once: "bg-muted text-muted-foreground",
  Daily: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Weekly:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
};

/* ── Animated count badge ────────────────────────────────────────── */
function CountBadge({ count }: { count: number }) {
  const [key, setKey] = useState(0);
  const prevCount = useRef(count);

  useEffect(() => {
    if (count !== prevCount.current) {
      setKey((k) => k + 1);
      prevCount.current = count;
    }
  }, [count]);

  if (count === 0) return null;

  return (
    <span key={key} className="badge-gradient badge-count-flash text-xs">
      {count}
    </span>
  );
}

export default function Reminders() {
  const {
    reminders,
    alarms,
    createReminder,
    deleteReminder,
    createAlarm,
    deleteAlarm,
    snoozeAlarm,
  } = useReminders();
  const { tasks } = useTasks();
  const [reminderOpen, setReminderOpen] = useState(false);
  const [alarmOpen, setAlarmOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [rForm, setRForm] = useState<CreateReminderInput>({
    title: "",
    linkedTaskId: "",
    reminderTime: "08:00",
    recurrence: "Daily",
  });
  const [aForm, setAForm] = useState<CreateAlarmInput>({
    title: "",
    alarmTime: "07:00",
    soundEnabled: true,
  });

  // Scroll-reveal containers
  const remindersListRef = useScrollReveal<HTMLDivElement>();
  const alarmsListRef = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    startPolling(() => ({
      reminders: reminders.map((r) => ({
        id: r.id,
        title: r.title,
        reminderTime: r.reminderTime,
        isActive: r.isActive,
      })),
      alarms: alarms.map((a) => ({
        id: a.id,
        title: a.title,
        alarmTime: a.alarmTime,
        isActive: a.isActive,
        snoozedUntil: a.snoozedUntil,
      })),
      medicines: [],
      appointments: [],
      tasks: tasks.map((t) => ({
        id: t.id,
        title: t.title,
        dueDate: t.dueDate,
        dueTime: t.dueTime,
        status: t.status,
      })),
    }));
    return () => stopPolling();
  }, [reminders, alarms, tasks]);

  const handleCreateReminder = (e: React.FormEvent) => {
    e.preventDefault();
    createReminder({
      ...rForm,
      linkedTaskId: rForm.linkedTaskId?.trim() || undefined,
    });
    toast.success("Reminder added!");
    setReminderOpen(false);
    setRForm({
      title: "",
      linkedTaskId: "",
      reminderTime: "08:00",
      recurrence: "Daily",
    });
  };

  const handleCreateAlarm = (e: React.FormEvent) => {
    e.preventDefault();
    createAlarm(aForm);
    toast.success("Alarm set!");
    setAlarmOpen(false);
    setAForm({ title: "", alarmTime: "07:00", soundEnabled: true });
  };

  return (
    <div
      className="p-4 sm:p-6 space-y-6"
      style={{ opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" }}
      data-ocid="reminders-page"
    >
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1
            className="font-display text-2xl font-bold text-foreground tracking-tight"
            style={{ lineHeight: "var(--font-heading-lh)" }}
          >
            Reminders & Alarms
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {reminders.length} active reminder
            {reminders.length !== 1 ? "s" : ""}, {alarms.length} alarm
            {alarms.length !== 1 ? "s" : ""} set
          </p>
        </div>
        <div className="flex gap-2">
          {/* Add Reminder Dialog */}
          <Dialog open={reminderOpen} onOpenChange={setReminderOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-900/20 btn-primary"
                data-ocid="add-reminder-btn"
              >
                <Bell className="w-3.5 h-3.5" />
                Add Reminder
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm bg-card border-border">
              <DialogHeader>
                <DialogTitle
                  className="flex items-center gap-2 text-foreground tracking-tight"
                  style={{ lineHeight: "var(--font-heading-lh)" }}
                >
                  <Bell className="w-4 h-4 text-amber-500" />
                  New Reminder
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateReminder} className="space-y-4 mt-2">
                <div className="space-y-1.5">
                  <Label
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    Title *
                  </Label>
                  <Input
                    value={rForm.title}
                    onChange={(e) =>
                      setRForm((f) => ({ ...f, title: e.target.value }))
                    }
                    placeholder="Morning meditation..."
                    required
                    className="border-input input-glow"
                    data-ocid="reminder-title-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    Linked Task{" "}
                    <span className="text-muted-foreground font-normal">
                      (optional)
                    </span>
                  </Label>
                  <div className="relative">
                    <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                    <Input
                      value={rForm.linkedTaskId ?? ""}
                      onChange={(e) =>
                        setRForm((f) => ({
                          ...f,
                          linkedTaskId: e.target.value,
                        }))
                      }
                      placeholder="Morning routine prep"
                      className="pl-9 border-input input-glow"
                      data-ocid="reminder-task-input"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label
                      className="text-foreground"
                      style={{
                        fontSize: "var(--font-label-size)",
                        fontWeight: "var(--font-label-weight)",
                      }}
                    >
                      Time
                    </Label>
                    <Input
                      type="time"
                      value={rForm.reminderTime}
                      onChange={(e) =>
                        setRForm((f) => ({
                          ...f,
                          reminderTime: e.target.value,
                        }))
                      }
                      className="border-input input-glow"
                      data-ocid="reminder-time-input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      className="text-foreground"
                      style={{
                        fontSize: "var(--font-label-size)",
                        fontWeight: "var(--font-label-weight)",
                      }}
                    >
                      Recurrence
                    </Label>
                    <Select
                      value={rForm.recurrence}
                      onValueChange={(v) =>
                        setRForm((f) => ({
                          ...f,
                          recurrence: v as Recurrence,
                        }))
                      }
                    >
                      <SelectTrigger className="border-input input-glow">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {(["Once", "Daily", "Weekly"] as Recurrence[]).map(
                          (r) => (
                            <SelectItem key={r} value={r}>
                              {r}
                            </SelectItem>
                          ),
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="btn-ghost text-muted-foreground"
                    onClick={() => setReminderOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    className="btn-primary border-0"
                    data-ocid="reminder-submit-btn"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    Add Reminder
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* Add Alarm Dialog */}
          <Dialog open={alarmOpen} onOpenChange={setAlarmOpen}>
            <DialogTrigger asChild>
              <Button
                size="sm"
                className="gap-1.5 btn-primary border-0"
                data-ocid="add-alarm-btn"
              >
                <AlarmClock className="w-3.5 h-3.5" />
                Add Alarm
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm bg-card border-border">
              <DialogHeader>
                <DialogTitle
                  className="flex items-center gap-2 text-foreground tracking-tight"
                  style={{ lineHeight: "var(--font-heading-lh)" }}
                >
                  <AlarmClock className="w-4 h-4 text-rose-500" />
                  New Alarm
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateAlarm} className="space-y-4 mt-2">
                <div className="space-y-1.5">
                  <Label
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    Title *
                  </Label>
                  <Input
                    value={aForm.title}
                    onChange={(e) =>
                      setAForm((f) => ({ ...f, title: e.target.value }))
                    }
                    placeholder="Wake up..."
                    required
                    className="border-input input-glow"
                    data-ocid="alarm-title-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    Alarm Time
                  </Label>
                  <Input
                    type="time"
                    value={aForm.alarmTime}
                    onChange={(e) =>
                      setAForm((f) => ({ ...f, alarmTime: e.target.value }))
                    }
                    className="border-input input-glow"
                    data-ocid="alarm-time-input"
                  />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3 bg-muted/40">
                  <div className="flex items-center gap-2">
                    {aForm.soundEnabled ? (
                      <Volume2 className="w-4 h-4 text-primary" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-muted-foreground" />
                    )}
                    <Label
                      htmlFor="a-sound"
                      className="cursor-pointer text-foreground"
                      style={{
                        fontSize: "var(--font-label-size)",
                        fontWeight: "var(--font-label-weight)",
                      }}
                    >
                      Sound enabled
                    </Label>
                  </div>
                  <Switch
                    id="a-sound"
                    checked={aForm.soundEnabled}
                    onCheckedChange={(v) =>
                      setAForm((f) => ({ ...f, soundEnabled: v }))
                    }
                    className="transition-all duration-200"
                    data-ocid="alarm-sound-toggle"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="btn-ghost text-muted-foreground"
                    onClick={() => setAlarmOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    className="btn-primary border-0"
                    data-ocid="alarm-submit-btn"
                  >
                    <AlarmClock className="w-3.5 h-3.5 mr-1" />
                    Set Alarm
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Two-section layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reminders Section */}
        <section data-ocid="reminders-section">
          <div
            className="bg-card rounded-xl border border-border card-hover"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            {/* Section header */}
            <div className="section-gradient flex items-center justify-between p-5 pb-3 border-b border-border rounded-t-xl">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                  <Bell className="w-4 h-4 text-amber-500" />
                </div>
                <h2
                  className="text-sm font-semibold text-foreground tracking-tight"
                  style={{ lineHeight: "var(--font-heading-lh)" }}
                >
                  Reminders
                </h2>
                {/* Animated count badge */}
                <CountBadge count={reminders.length} />
              </div>
            </div>
            <div
              ref={remindersListRef}
              className="p-3 space-y-2 scroll-reveal-container"
            >
              {reminders.length === 0 ? (
                <div
                  className="py-10 text-center modal-scale-in"
                  data-ocid="reminders-empty"
                >
                  <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center mx-auto mb-3">
                    <Bell className="w-6 h-6 text-amber-300 float-idle" />
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    No reminders yet
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Add a reminder to stay on track
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-3 gap-1.5 border border-amber-200 dark:border-amber-700 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 btn-ghost"
                    onClick={() => setReminderOpen(true)}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Reminder
                  </Button>
                </div>
              ) : (
                reminders.map((r, idx) => {
                  const dirClass = idx % 2 === 0 ? "slide-left" : "slide-right";
                  const delayClass = `reveal-delay-${(idx % 6) + 1}`;
                  return (
                    <div
                      key={r.id}
                      className={cn(
                        "reveal-on-scroll card-tilt reminder-card-anim",
                        dirClass,
                        delayClass,
                      )}
                    >
                      <div
                        className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 border border-border card-hover stagger-item"
                        style={
                          {
                            "--stagger-delay": `${idx * 60}ms`,
                            borderLeft: "3px solid oklch(var(--accent))",
                          } as React.CSSProperties
                        }
                        data-ocid={`reminder-item-${r.id}`}
                      >
                        <div className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/30 shrink-0 mt-0.5">
                          <Bell className="w-3.5 h-3.5 text-amber-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-foreground truncate">
                            {r.title}
                          </p>
                          {r.linkedTaskId && (
                            <p className="text-xs text-muted-foreground truncate flex items-center gap-1 mt-0.5">
                              <Link2 className="w-3 h-3 shrink-0" />
                              {r.linkedTaskId}
                            </p>
                          )}
                          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {r.reminderTime}
                            </span>
                            <span
                              className={`inline-flex items-center text-xs px-1.5 py-0.5 rounded-full font-medium ${RECURRENCE_COLORS[r.recurrence]}`}
                            >
                              {r.recurrence}
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground/50 hover:text-rose-500 shrink-0 hover:scale-110 transition-transform duration-150"
                          onClick={() => {
                            acknowledgeAlert(
                              `reminder-${r.id}-${r.reminderTime}`,
                            );
                            deleteReminder(r.id);
                            toast.success("Reminder deleted");
                          }}
                          aria-label="Delete reminder"
                          data-ocid={`reminder-delete-${r.id}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* Alarms Section */}
        <section data-ocid="alarms-section">
          <div
            className="bg-card rounded-xl border border-border card-hover"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            {/* Section header */}
            <div className="section-gradient flex items-center justify-between p-5 pb-3 border-b border-border rounded-t-xl">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-rose-100 dark:bg-rose-900/30">
                  <AlarmClock className="w-4 h-4 text-rose-500" />
                </div>
                <h2
                  className="text-sm font-semibold text-foreground tracking-tight"
                  style={{ lineHeight: "var(--font-heading-lh)" }}
                >
                  Alarms
                </h2>
                {/* Animated count badge */}
                <CountBadge count={alarms.length} />
              </div>
            </div>
            <div
              ref={alarmsListRef}
              className="p-3 space-y-2 scroll-reveal-container"
            >
              {alarms.length === 0 ? (
                <div
                  className="py-10 text-center modal-scale-in"
                  data-ocid="alarms-empty"
                >
                  <div className="w-12 h-12 rounded-full bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center mx-auto mb-3">
                    <AlarmClock className="w-6 h-6 text-rose-300 float-idle" />
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    No alarms set
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Set an alarm for important moments
                  </p>
                  <Button
                    size="sm"
                    className="mt-3 gap-1.5 btn-primary border-0"
                    onClick={() => setAlarmOpen(true)}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Set Alarm
                  </Button>
                </div>
              ) : (
                alarms.map((a, idx) => {
                  const dirClass = idx % 2 === 0 ? "slide-left" : "slide-right";
                  const delayClass = `reveal-delay-${(idx % 6) + 1}`;
                  return (
                    <div
                      key={a.id}
                      className={cn(
                        "reveal-on-scroll card-tilt reminder-card-anim",
                        dirClass,
                        delayClass,
                      )}
                    >
                      <div
                        className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 border border-border card-hover stagger-item"
                        style={
                          {
                            "--stagger-delay": `${idx * 60}ms`,
                            borderLeft: "3px solid oklch(var(--destructive))",
                          } as React.CSSProperties
                        }
                        data-ocid={`alarm-item-${a.id}`}
                      >
                        <div className="p-1.5 rounded-lg bg-rose-100 dark:bg-rose-900/30 shrink-0 mt-0.5">
                          <AlarmClock className="w-3.5 h-3.5 text-rose-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-foreground truncate">
                            {a.title}
                          </p>
                          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {a.alarmTime}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full font-medium transition-all duration-200 ${a.soundEnabled ? "bg-primary/10 text-primary dark:bg-primary/20" : "bg-muted text-muted-foreground"}`}
                            >
                              {a.soundEnabled ? (
                                <Volume2 className="w-3 h-3" />
                              ) : (
                                <VolumeX className="w-3 h-3" />
                              )}
                              {a.soundEnabled ? "Sound on" : "Silent"}
                            </span>
                            {a.snoozedUntil && (
                              <span className="inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full font-medium bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
                                <RotateCcw className="w-3 h-3" />
                                Until {a.snoozedUntil}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-0.5 shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-muted-foreground/50 hover:text-orange-500 hover:scale-110 transition-transform duration-150"
                            onClick={() => {
                              acknowledgeAlert(
                                `reminder-${a.id}-${a.alarmTime}`,
                              );
                              snoozeAlarm(a.id);
                              toast.success("Alarm snoozed for 5 minutes");
                            }}
                            aria-label="Snooze alarm 5 minutes"
                            data-ocid={`alarm-snooze-${a.id}`}
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-muted-foreground/50 hover:text-rose-500 hover:scale-110 transition-transform duration-150"
                            onClick={() => {
                              acknowledgeAlert(
                                `reminder-${a.id}-${a.alarmTime}`,
                              );
                              deleteAlarm(a.id);
                              toast.success("Alarm deleted");
                            }}
                            aria-label="Delete alarm"
                            data-ocid={`alarm-delete-${a.id}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Info banner */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/40 rounded-lg px-4 py-2.5 border border-border">
        <Clock className="w-3.5 h-3.5 shrink-0 text-primary/50" />
        <span>
          Alert triggers are checked every minute. Keep this page open to
          receive real-time alerts.
        </span>
      </div>
    </div>
  );
}
