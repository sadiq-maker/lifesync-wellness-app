import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { HABIT_GOALS, useHabits } from "@/hooks/useHabits";
import { useNotifications } from "@/hooks/useNotifications";
import { useReminders } from "@/hooks/useReminders";
import { useTasks } from "@/hooks/useTasks";
import { useRouter } from "@tanstack/react-router";
import {
  Activity,
  AlarmClock,
  ArrowRight,
  BarChart2,
  Bell,
  Calendar,
  CheckSquare,
  Clock,
  Flame,
  Plus,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ── useInView — IntersectionObserver, fires once ─────────────────────
function useInView(
  threshold = 0.15,
): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ── useCountUp — animates 0 → target with easeOutCubic ───────────────
function useCountUp(
  target: number,
  duration = 1200,
  delay = 0,
  active = false,
): number {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);
  useEffect(() => {
    if (!active) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - t) ** 3; // easeOutCubic
      setCount(Math.round(eased * target));
      if (t < 1) rafRef.current = requestAnimationFrame(step);
    };
    const id = setTimeout(() => {
      rafRef.current = requestAnimationFrame(step);
    }, delay);
    return () => {
      clearTimeout(id);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [active, target, duration, delay]);
  return count;
}

// ── useScrollReveal — adds .in-view to all .reveal-on-scroll ─────────
// Accepts a `ready` flag so it re-runs after async loading completes.
function useScrollReveal(ready = true) {
  useEffect(() => {
    if (!ready) return;
    // Small rAF delay to ensure DOM is painted before observing
    const raf = requestAnimationFrame(() => {
      const els = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
      if (!els.length) return;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("in-view");
              obs.unobserve(e.target);
            }
          }
        },
        { threshold: 0.05 },
      );
      for (const el of Array.from(els)) obs.observe(el);
      // Cleanup stored so the returned function can call it
      (window as Window & { __revealObs?: IntersectionObserver }).__revealObs =
        obs;
    });
    return () => {
      cancelAnimationFrame(raf);
      (
        window as Window & { __revealObs?: IntersectionObserver }
      ).__revealObs?.disconnect();
    };
  }, [ready]);
}

// ── Animated stat value — count-up + gold flash ───────────────────────
function AnimatedCount({
  value,
  active,
  delay = 0,
}: {
  value: number;
  active: boolean;
  delay?: number;
}) {
  const animated = useCountUp(value, 1100, delay, active);
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    if (!active) return;
    const id = setTimeout(() => {
      setFlash(true);
      setTimeout(() => setFlash(false), 300);
    }, delay + 1200);
    return () => clearTimeout(id);
  }, [active, delay]);
  return (
    <span className={flash ? "count-highlight" : undefined}>{animated}</span>
  );
}

const AI_TIPS = [
  "Start your day with 2 glasses of water to boost metabolism by up to 30% for the next hour.",
  "A 10-minute meditation session can reduce cortisol levels by up to 20%. Even a quick breathing exercise counts.",
  "Breaking tasks into 25-minute focused sessions (Pomodoro) can improve productivity by 40%.",
  "Sleeping 7-9 hours nightly improves memory consolidation and emotional regulation significantly.",
  "Regular exercise increases BDNF, a protein that promotes brain health and helps regulate mood.",
  "Writing down 3 things you're grateful for each evening is linked to better sleep and lower anxiety.",
  "Eating a protein-rich breakfast keeps you fuller longer and reduces mid-morning energy crashes.",
  "Taking a 5-minute walk every hour counteracts the effects of prolonged sitting on your metabolism.",
  "Listening to nature sounds or ambient music can boost focus and concentration during deep work.",
  "Cold showers in the morning activate your sympathetic nervous system and improve alertness.",
  "Limiting phone use 1 hour before bed significantly improves sleep quality and duration.",
  "Batch similar tasks together — context switching costs up to 40 minutes of productivity per switch.",
];

function getDailyTip(): string {
  const dayIndex = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
  return AI_TIPS[dayIndex % AI_TIPS.length];
}

type ScheduleItem = {
  id: string;
  title: string;
  time: string;
  type: "task" | "reminder";
  priority?: string;
  status?: string;
  category?: string;
  recurrence?: string;
};

export default function Dashboard() {
  const { currentUser } = useAuth();
  const { tasks, getTodayTasks } = useTasks();
  const { getTodayLogs, getStreak } = useHabits();
  const { reminders } = useReminders();
  const { unreadCount } = useNotifications();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  // Scroll-reveal hook — fires only after content is mounted
  useScrollReveal(!isLoading);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Parallax for greeting banner orbs
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const handleScroll = useCallback(() => {
    const el = parallaxRef.current;
    if (!el) return;
    el.style.setProperty("--parallax-y", `${window.scrollY * 0.18}px`);
  }, []);
  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // InView refs for count-up trigger
  const [statRef, statInView] = useInView(0.2);
  const [habitRef, habitInView] = useInView(0.15);

  const todayTasks = getTodayTasks();
  const pendingTasks = todayTasks.filter((t) => t.status === "Pending").length;
  const completedTasks = todayTasks.filter(
    (t) => t.status === "Completed",
  ).length;
  const todayLogs = getTodayLogs();
  const habitsCompleted = todayLogs.filter((l) => l.value >= l.goal).length;
  const activeReminders = reminders.filter((r) => r.isActive).length;

  const schedule: ScheduleItem[] = [
    ...todayTasks.map(
      (t): ScheduleItem => ({
        id: t.id,
        title: t.title,
        time: t.dueTime,
        type: "task",
        priority: t.priority,
        status: t.status,
        category: t.category,
      }),
    ),
    ...reminders
      .filter((r) => r.isActive && r.recurrence !== "Once")
      .map(
        (r): ScheduleItem => ({
          id: r.id,
          title: r.title,
          time: r.reminderTime,
          type: "reminder",
          recurrence: r.recurrence,
        }),
      ),
  ]
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, 8);

  const firstName = currentUser?.displayName?.split(" ")[0] ?? "there";
  const todayTip = getDailyTip();

  const statCards = [
    {
      label: "Pending Tasks",
      value: pendingTasks,
      icon: CheckSquare,
      accent: "text-primary",
      bg: "bg-primary/10 dark:bg-primary/20",
      ocid: "stat-pending-tasks",
    },
    {
      label: "Reminders Active",
      value: activeReminders,
      icon: Bell,
      accent: "text-amber-500",
      bg: "bg-amber-50 dark:bg-amber-900/20",
      ocid: "stat-reminders",
    },
    {
      label: "Habits Done",
      value: habitsCompleted,
      icon: Activity,
      accent: "text-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-900/20",
      ocid: "stat-habits",
      suffix: `/${HABIT_GOALS.length}`,
    },
    {
      label: "All Tasks",
      value: tasks.length,
      icon: TrendingUp,
      accent: "text-violet-500",
      bg: "bg-violet-50 dark:bg-violet-900/20",
      ocid: "stat-all-tasks",
    },
  ];

  const quickActions = [
    {
      label: "Add Task",
      icon: Plus,
      to: "/tasks",
      ocid: "quick-action-add-task",
    },
    {
      label: "Add Reminder",
      icon: Bell,
      to: "/reminders",
      ocid: "quick-action-add-reminder",
    },
    {
      label: "Log Habit",
      icon: Activity,
      to: "/habits",
      ocid: "quick-action-log-habit",
    },
    {
      label: "Analytics",
      icon: BarChart2,
      to: "/analytics",
      ocid: "quick-action-analytics",
    },
  ];

  const handleQuickAction = (label: string, to: string) => {
    toast.success(`Opening ${label}…`, { duration: 2000 });
    router.navigate({ to });
  };

  if (isLoading) {
    return (
      <div className="p-4 sm:p-6 space-y-6" data-ocid="dashboard-loading">
        <div className="space-y-2">
          <Skeleton className="h-7 w-52" />
          <Skeleton className="h-4 w-36" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {["s1", "s2", "s3", "s4"].map((k) => (
            <Skeleton key={k} className="h-24 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6" data-ocid="dashboard-page">
      {/* ── Greeting Banner ── */}
      <div
        className="relative overflow-hidden rounded-2xl border border-border bg-card"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        {/* Parallax decorative orbs — only these move */}
        <div
          ref={parallaxRef}
          className="parallax-slow pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        <div className="relative z-10 flex items-start justify-between p-5 sm:p-6">
          <div>
            <h1
              className="font-display text-2xl font-bold text-foreground tracking-tight"
              style={{ lineHeight: "var(--font-heading-lh)" }}
            >
              Welcome back, {firstName}! 👋
            </h1>
            <p className="text-muted-foreground mt-0.5 text-sm">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Badge
                variant="destructive"
                className="text-xs gap-1"
                data-ocid="dashboard-unread-badge"
              >
                <Bell className="w-3 h-3" />
                {unreadCount} new
              </Badge>
            )}
            <Button
              size="sm"
              className="gap-1.5 hidden sm:flex btn-primary border-0"
              onClick={() => handleQuickAction("Tasks", "/tasks")}
              data-ocid="dashboard-add-task-btn"
            >
              <Plus className="w-4 h-4" />
              Add Task
            </Button>
          </div>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div
        ref={statRef}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 reveal-on-scroll reveal-delay-1"
      >
        {statCards.map(
          ({ label, value, icon: Icon, accent, bg, ocid, ...rest }, i) => (
            <div
              key={label}
              className="bg-card rounded-xl border border-border card-hover stagger-item overflow-hidden"
              style={
                { "--stagger-delay": `${i * 80}ms` } as React.CSSProperties
              }
              data-ocid={ocid}
            >
              <div className="section-gradient h-1 w-full" />
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-muted-foreground font-medium leading-tight">
                    {label}
                  </p>
                  <div className={`p-1.5 rounded-lg ${bg}`}>
                    <Icon className={`w-3.5 h-3.5 ${accent}`} />
                  </div>
                </div>
                <p className={`text-2xl font-bold font-display ${accent}`}>
                  <AnimatedCount
                    value={value}
                    active={statInView}
                    delay={i * 80}
                  />
                  {"suffix" in rest && rest.suffix != null ? (
                    <span className="text-sm font-normal text-muted-foreground ml-0.5">
                      {rest.suffix as string}
                    </span>
                  ) : null}
                </p>
              </div>
            </div>
          ),
        )}
      </div>

      {/* ── Quick Actions ── */}
      <div className="reveal-on-scroll reveal-delay-2">
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-3">
          Quick Actions
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {quickActions.map(({ label, icon: Icon, to, ocid }, idx) => (
            <button
              key={label}
              type="button"
              className="bg-card flex flex-col items-center gap-2 py-3 px-2 rounded-xl text-muted-foreground hover:bg-primary/5 hover:text-primary dark:hover:text-primary border border-border card-hover cursor-pointer transition-colors duration-200 stagger-item"
              style={
                { "--stagger-delay": `${idx * 60}ms` } as React.CSSProperties
              }
              onClick={() => handleQuickAction(label, to)}
              data-ocid={ocid}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Main Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 reveal-on-scroll reveal-delay-1">
          <div
            className="bg-card rounded-xl border border-border h-full card-hover"
            style={{ boxShadow: "var(--shadow-card)" }}
            data-ocid="schedule-card"
          >
            <div className="section-gradient flex items-center justify-between p-5 pb-3 border-b border-border rounded-t-xl">
              <h2
                className="text-sm font-semibold text-foreground flex items-center gap-2 tracking-tight"
                style={{ lineHeight: "var(--font-heading-lh)" }}
              >
                <Clock className="w-4 h-4 text-primary/60" />
                Today's Schedule
              </h2>
              <Button
                variant="ghost"
                size="sm"
                className="btn-ghost gap-1 text-xs h-7 text-muted-foreground hover:text-primary"
                onClick={() => router.navigate({ to: "/tasks" })}
                data-ocid="schedule-view-all-btn"
              >
                View all <ArrowRight className="w-3 h-3" />
              </Button>
            </div>
            <div className="p-3 space-y-1">
              {schedule.length === 0 ? (
                <div
                  className="py-10 text-center modal-scale-in"
                  data-ocid="schedule-empty-state"
                >
                  <Calendar className="w-10 h-10 mx-auto text-primary/20 mb-3" />
                  <p className="text-sm font-medium text-foreground">
                    Your day is wide open
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 max-w-xs mx-auto">
                    Add your first task to start building a productive routine
                  </p>
                  <Button
                    size="sm"
                    className="mt-3 btn-primary border-0"
                    onClick={() => handleQuickAction("Tasks", "/tasks")}
                    data-ocid="schedule-add-task-btn"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1.5" />
                    Add Your First Task
                  </Button>
                </div>
              ) : (
                schedule.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/50 transition-colors duration-200 group reveal-on-scroll roll-in"
                    style={
                      {
                        "--reveal-delay": `${idx * 70}ms`,
                      } as React.CSSProperties
                    }
                    data-ocid={`schedule-item-${item.id}`}
                  >
                    <span className="text-xs text-muted-foreground font-mono w-11 shrink-0 tabular-nums">
                      {item.time}
                    </span>
                    {item.type === "task" ? (
                      <div
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          item.status === "Completed"
                            ? "bg-emerald-400"
                            : item.priority === "High"
                              ? "bg-rose-400"
                              : item.priority === "Medium"
                                ? "bg-amber-400"
                                : "bg-primary/50"
                        }`}
                      />
                    ) : (
                      <Bell className="w-3 h-3 text-amber-400 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium text-foreground truncate ${item.status === "Completed" ? "line-through text-muted-foreground" : ""}`}
                      >
                        {item.title}
                      </p>
                      {(item.category || item.recurrence) && (
                        <p className="text-xs text-muted-foreground">
                          {item.category ?? `${item.recurrence} reminder`}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${
                        item.type === "reminder"
                          ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
                          : item.status === "Completed"
                            ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                            : "bg-primary/10 text-primary dark:bg-primary/20"
                      }`}
                    >
                      {item.type === "task"
                        ? item.status === "Completed"
                          ? "✓ Done"
                          : (item.priority ?? "—")
                        : "Reminder"}
                    </span>
                  </div>
                ))
              )}

              {todayTasks.length > 0 && completedTasks > 0 && (
                <div className="pt-3 border-t border-border mt-2 px-2.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-xs text-muted-foreground">
                      {completedTasks} of {todayTasks.length} tasks done
                    </p>
                    <p className="text-xs font-semibold text-emerald-500">
                      {Math.round(
                        (completedTasks / Math.max(todayTasks.length, 1)) * 100,
                      )}
                      %
                    </p>
                  </div>
                  <Progress
                    value={
                      (completedTasks / Math.max(todayTasks.length, 1)) * 100
                    }
                    className="h-1.5 bg-muted [&>div]:bg-emerald-400"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Habit Progress */}
          <div
            ref={habitRef}
            className="bg-card rounded-xl border border-border card-hover reveal-on-scroll reveal-delay-2"
            style={{ boxShadow: "var(--shadow-card)" }}
            data-ocid="habit-progress-card"
          >
            <div className="section-gradient flex items-center justify-between p-5 pb-3 border-b border-border rounded-t-xl">
              <h2
                className="text-sm font-semibold text-foreground flex items-center gap-2 tracking-tight"
                style={{ lineHeight: "var(--font-heading-lh)" }}
              >
                <Activity className="w-4 h-4 text-primary/60" />
                Today's Habits
              </h2>
              <Button
                variant="ghost"
                size="sm"
                className="btn-ghost gap-1 text-xs h-7 text-muted-foreground hover:text-primary"
                onClick={() => router.navigate({ to: "/habits" })}
                data-ocid="habits-view-all-btn"
              >
                Log <ArrowRight className="w-3 h-3" />
              </Button>
            </div>
            <div className="p-5 space-y-3.5">
              {HABIT_GOALS.map((goal, idx) => {
                const log = todayLogs.find((l) => l.habitType === goal.type);
                const value = log?.value ?? 0;
                const pct = Math.min((value / goal.goal) * 100, 100);
                const streak = getStreak(goal.type);
                const done = value >= goal.goal;
                return (
                  <div
                    key={goal.type}
                    className="reveal-on-scroll"
                    style={
                      {
                        "--reveal-delay": `${idx * 80}ms`,
                      } as React.CSSProperties
                    }
                    data-ocid={`habit-${goal.type}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm">{goal.icon}</span>
                        <span className="text-sm font-medium text-foreground">
                          {goal.label}
                        </span>
                        {streak > 0 && (
                          <span className="flex items-center gap-0.5 text-xs text-orange-500">
                            <Flame className="w-3 h-3" />
                            {streak}
                          </span>
                        )}
                        {done && (
                          <span className="text-xs text-emerald-500 font-semibold">
                            ✓
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {value}/{goal.goal} {goal.unit}
                      </span>
                    </div>
                    {/* Animated progress bar */}
                    <div
                      className="progress-bar-fill"
                      style={
                        {
                          "--progress-width": habitInView ? `${pct}%` : "0%",
                        } as React.CSSProperties
                      }
                    >
                      <Progress
                        value={habitInView ? pct : 0}
                        className={`h-1.5 bg-muted ${done ? "[&>div]:bg-emerald-400" : "[&>div]:bg-primary/60"}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Tip */}
          <div
            className="rounded-xl border border-primary/25 card-hover reveal-on-scroll reveal-delay-3"
            style={{
              background: "oklch(var(--primary) / 0.05)",
              boxShadow:
                "0 0 0 1px oklch(var(--primary) / 0.15), var(--shadow-card)",
            }}
            data-ocid="ai-tip-card"
          >
            <div className="p-5">
              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-primary/10 dark:bg-primary/20 shrink-0 self-start mt-0.5">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-primary uppercase tracking-widest mb-1.5">
                    AI Tip of the Day
                  </p>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {todayTip}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Week Overview */}
          <div
            className="bg-card rounded-xl border border-border card-hover reveal-on-scroll reveal-delay-4"
            style={{ boxShadow: "var(--shadow-card)" }}
            data-ocid="summary-stats-card"
          >
            <div className="p-5">
              <p
                className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3"
                style={{ lineHeight: "var(--font-heading-lh)" }}
              >
                Week Overview
              </p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <AlarmClock className="w-3.5 h-3.5" />
                    Completed tasks
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    {completedTasks} today
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    Habits on track
                  </span>
                  <span className="text-xs font-semibold text-emerald-500">
                    {habitsCompleted}/{HABIT_GOALS.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5" />
                    Active reminders
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    {activeReminders}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="btn-ghost w-full mt-1 h-8 text-xs gap-1.5 text-muted-foreground hover:text-primary border border-border"
                  onClick={() => router.navigate({ to: "/analytics" })}
                  data-ocid="view-full-analytics-btn"
                >
                  <BarChart2 className="w-3.5 h-3.5" />
                  Full Analytics
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
