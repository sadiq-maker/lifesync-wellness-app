import { e as createLucideIcon, u as useAuth, f as useTasks, g as useReminders, i as useNotifications, k as useRouter, r as reactExports, S as SquareCheckBig, l as Bell, A as Activity, j as jsxRuntimeExports, m as Skeleton, B as Button, C as ChartNoAxesColumn, n as Clock, o as Calendar, p as AlarmClock, q as ue } from "./index-P1Wew9P3.js";
import { B as Badge } from "./badge-_QFlLF7t.js";
import { P as Progress, Z as Zap } from "./progress-DQIPJGYv.js";
import { u as useHabits, H as HABIT_GOALS } from "./useHabits-BFNF5C3Z.js";
import { T as TrendingUp } from "./trending-up-BdRbDydo.js";
import { P as Plus } from "./plus-L6WAZLsw.js";
import { F as Flame } from "./flame-CPthOSzM.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
function useInView(threshold = 0.15) {
  const ref = reactExports.useRef(null);
  const [inView, setInView] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}
function useCountUp(target, duration = 1200, delay = 0, active = false) {
  const [count, setCount] = reactExports.useState(0);
  const rafRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!active) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - t) ** 3;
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
function useScrollReveal(ready = true) {
  reactExports.useEffect(() => {
    if (!ready) return;
    const raf = requestAnimationFrame(() => {
      const els = document.querySelectorAll(".reveal-on-scroll");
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
        { threshold: 0.05 }
      );
      for (const el of Array.from(els)) obs.observe(el);
      window.__revealObs = obs;
    });
    return () => {
      var _a;
      cancelAnimationFrame(raf);
      (_a = window.__revealObs) == null ? void 0 : _a.disconnect();
    };
  }, [ready]);
}
function AnimatedCount({
  value,
  active,
  delay = 0
}) {
  const animated = useCountUp(value, 1100, delay, active);
  const [flash, setFlash] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!active) return;
    const id = setTimeout(() => {
      setFlash(true);
      setTimeout(() => setFlash(false), 300);
    }, delay + 1200);
    return () => clearTimeout(id);
  }, [active, delay]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: flash ? "count-highlight" : void 0, children: animated });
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
  "Batch similar tasks together — context switching costs up to 40 minutes of productivity per switch."
];
function getDailyTip() {
  const dayIndex = Math.floor(Date.now() / (24 * 60 * 60 * 1e3));
  return AI_TIPS[dayIndex % AI_TIPS.length];
}
function Dashboard() {
  var _a;
  const { currentUser } = useAuth();
  const { tasks, getTodayTasks } = useTasks();
  const { getTodayLogs, getStreak } = useHabits();
  const { reminders } = useReminders();
  const { unreadCount } = useNotifications();
  const router = useRouter();
  const [isLoading, setIsLoading] = reactExports.useState(true);
  useScrollReveal(!isLoading);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);
  const parallaxRef = reactExports.useRef(null);
  const handleScroll = reactExports.useCallback(() => {
    const el = parallaxRef.current;
    if (!el) return;
    el.style.setProperty("--parallax-y", `${window.scrollY * 0.18}px`);
  }, []);
  reactExports.useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);
  const [statRef, statInView] = useInView(0.2);
  const [habitRef, habitInView] = useInView(0.15);
  const todayTasks = getTodayTasks();
  const pendingTasks = todayTasks.filter((t) => t.status === "Pending").length;
  const completedTasks = todayTasks.filter(
    (t) => t.status === "Completed"
  ).length;
  const todayLogs = getTodayLogs();
  const habitsCompleted = todayLogs.filter((l) => l.value >= l.goal).length;
  const activeReminders = reminders.filter((r) => r.isActive).length;
  const schedule = [
    ...todayTasks.map(
      (t) => ({
        id: t.id,
        title: t.title,
        time: t.dueTime,
        type: "task",
        priority: t.priority,
        status: t.status,
        category: t.category
      })
    ),
    ...reminders.filter((r) => r.isActive && r.recurrence !== "Once").map(
      (r) => ({
        id: r.id,
        title: r.title,
        time: r.reminderTime,
        type: "reminder",
        recurrence: r.recurrence
      })
    )
  ].sort((a, b) => a.time.localeCompare(b.time)).slice(0, 8);
  const firstName = ((_a = currentUser == null ? void 0 : currentUser.displayName) == null ? void 0 : _a.split(" ")[0]) ?? "there";
  const todayTip = getDailyTip();
  const statCards = [
    {
      label: "Pending Tasks",
      value: pendingTasks,
      icon: SquareCheckBig,
      accent: "text-primary",
      bg: "bg-primary/10 dark:bg-primary/20",
      ocid: "stat-pending-tasks"
    },
    {
      label: "Reminders Active",
      value: activeReminders,
      icon: Bell,
      accent: "text-amber-500",
      bg: "bg-amber-50 dark:bg-amber-900/20",
      ocid: "stat-reminders"
    },
    {
      label: "Habits Done",
      value: habitsCompleted,
      icon: Activity,
      accent: "text-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-900/20",
      ocid: "stat-habits",
      suffix: `/${HABIT_GOALS.length}`
    },
    {
      label: "All Tasks",
      value: tasks.length,
      icon: TrendingUp,
      accent: "text-violet-500",
      bg: "bg-violet-50 dark:bg-violet-900/20",
      ocid: "stat-all-tasks"
    }
  ];
  const quickActions = [
    {
      label: "Add Task",
      icon: Plus,
      to: "/tasks",
      ocid: "quick-action-add-task"
    },
    {
      label: "Add Reminder",
      icon: Bell,
      to: "/reminders",
      ocid: "quick-action-add-reminder"
    },
    {
      label: "Log Habit",
      icon: Activity,
      to: "/habits",
      ocid: "quick-action-log-habit"
    },
    {
      label: "Analytics",
      icon: ChartNoAxesColumn,
      to: "/analytics",
      ocid: "quick-action-analytics"
    }
  ];
  const handleQuickAction = (label, to) => {
    ue.success(`Opening ${label}…`, { duration: 2e3 });
    router.navigate({ to });
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 sm:p-6 space-y-6", "data-ocid": "dashboard-loading", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-52" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-36" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3", children: ["s1", "s2", "s3", "s4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, k)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 sm:p-6 space-y-6", "data-ocid": "dashboard-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden rounded-2xl border border-border bg-card",
        style: { boxShadow: "var(--shadow-card)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: parallaxRef,
              className: "parallax-slow pointer-events-none absolute inset-0 overflow-hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "orb orb-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "orb orb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "orb orb-3" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-start justify-between p-5 sm:p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "h1",
                {
                  className: "font-display text-2xl font-bold text-foreground tracking-tight",
                  style: { lineHeight: "var(--font-heading-lh)" },
                  children: [
                    "Welcome back, ",
                    firstName,
                    "! 👋"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-0.5 text-sm", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric"
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "destructive",
                  className: "text-xs gap-1",
                  "data-ocid": "dashboard-unread-badge",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-3 h-3" }),
                    unreadCount,
                    " new"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: "gap-1.5 hidden sm:flex btn-primary border-0",
                  onClick: () => handleQuickAction("Tasks", "/tasks"),
                  "data-ocid": "dashboard-add-task-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                    "Add Task"
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: statRef,
        className: "grid grid-cols-2 lg:grid-cols-4 gap-3 reveal-on-scroll reveal-delay-1",
        children: statCards.map(
          ({ label, value, icon: Icon, accent, bg, ocid, ...rest }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-xl border border-border card-hover stagger-item overflow-hidden",
              style: { "--stagger-delay": `${i * 80}ms` },
              "data-ocid": ocid,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-gradient h-1 w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium leading-tight", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `p-1.5 rounded-lg ${bg}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-3.5 h-3.5 ${accent}` }) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `text-2xl font-bold font-display ${accent}`, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      AnimatedCount,
                      {
                        value,
                        active: statInView,
                        delay: i * 80
                      }
                    ),
                    "suffix" in rest && rest.suffix != null ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-normal text-muted-foreground ml-0.5", children: rest.suffix }) : null
                  ] })
                ] })
              ]
            },
            label
          )
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "reveal-on-scroll reveal-delay-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-3", children: "Quick Actions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2", children: quickActions.map(({ label, icon: Icon, to, ocid }, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "bg-card flex flex-col items-center gap-2 py-3 px-2 rounded-xl text-muted-foreground hover:bg-primary/5 hover:text-primary dark:hover:text-primary border border-border card-hover cursor-pointer transition-colors duration-200 stagger-item",
          style: { "--stagger-delay": `${idx * 60}ms` },
          onClick: () => handleQuickAction(label, to),
          "data-ocid": ocid,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: label })
          ]
        },
        label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 reveal-on-scroll reveal-delay-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border h-full card-hover",
          style: { boxShadow: "var(--shadow-card)" },
          "data-ocid": "schedule-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-gradient flex items-center justify-between p-5 pb-3 border-b border-border rounded-t-xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "h2",
                {
                  className: "text-sm font-semibold text-foreground flex items-center gap-2 tracking-tight",
                  style: { lineHeight: "var(--font-heading-lh)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary/60" }),
                    "Today's Schedule"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "btn-ghost gap-1 text-xs h-7 text-muted-foreground hover:text-primary",
                  onClick: () => router.navigate({ to: "/tasks" }),
                  "data-ocid": "schedule-view-all-btn",
                  children: [
                    "View all ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 space-y-1", children: [
              schedule.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "py-10 text-center modal-scale-in",
                  "data-ocid": "schedule-empty-state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-10 h-10 mx-auto text-primary/20 mb-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Your day is wide open" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 max-w-xs mx-auto", children: "Add your first task to start building a productive routine" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        className: "mt-3 btn-primary border-0",
                        onClick: () => handleQuickAction("Tasks", "/tasks"),
                        "data-ocid": "schedule-add-task-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5 mr-1.5" }),
                          "Add Your First Task"
                        ]
                      }
                    )
                  ]
                }
              ) : schedule.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted/50 transition-colors duration-200 group reveal-on-scroll roll-in",
                  style: {
                    "--reveal-delay": `${idx * 70}ms`
                  },
                  "data-ocid": `schedule-item-${item.id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono w-11 shrink-0 tabular-nums", children: item.time }),
                    item.type === "task" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-2 h-2 rounded-full shrink-0 ${item.status === "Completed" ? "bg-emerald-400" : item.priority === "High" ? "bg-rose-400" : item.priority === "Medium" ? "bg-amber-400" : "bg-primary/50"}`
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-3 h-3 text-amber-400 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: `text-sm font-medium text-foreground truncate ${item.status === "Completed" ? "line-through text-muted-foreground" : ""}`,
                          children: item.title
                        }
                      ),
                      (item.category || item.recurrence) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.category ?? `${item.recurrence} reminder` })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-xs px-2 py-0.5 rounded-full shrink-0 ${item.type === "reminder" ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" : item.status === "Completed" ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-primary/10 text-primary dark:bg-primary/20"}`,
                        children: item.type === "task" ? item.status === "Completed" ? "✓ Done" : item.priority ?? "—" : "Reminder"
                      }
                    )
                  ]
                },
                item.id
              )),
              todayTasks.length > 0 && completedTasks > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-3 border-t border-border mt-2 px-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    completedTasks,
                    " of ",
                    todayTasks.length,
                    " tasks done"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-emerald-500", children: [
                    Math.round(
                      completedTasks / Math.max(todayTasks.length, 1) * 100
                    ),
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Progress,
                  {
                    value: completedTasks / Math.max(todayTasks.length, 1) * 100,
                    className: "h-1.5 bg-muted [&>div]:bg-emerald-400"
                  }
                )
              ] })
            ] })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: habitRef,
            className: "bg-card rounded-xl border border-border card-hover reveal-on-scroll reveal-delay-2",
            style: { boxShadow: "var(--shadow-card)" },
            "data-ocid": "habit-progress-card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-gradient flex items-center justify-between p-5 pb-3 border-b border-border rounded-t-xl", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "text-sm font-semibold text-foreground flex items-center gap-2 tracking-tight",
                    style: { lineHeight: "var(--font-heading-lh)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 text-primary/60" }),
                      "Today's Habits"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "btn-ghost gap-1 text-xs h-7 text-muted-foreground hover:text-primary",
                    onClick: () => router.navigate({ to: "/habits" }),
                    "data-ocid": "habits-view-all-btn",
                    children: [
                      "Log ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 space-y-3.5", children: HABIT_GOALS.map((goal, idx) => {
                const log = todayLogs.find((l) => l.habitType === goal.type);
                const value = (log == null ? void 0 : log.value) ?? 0;
                const pct = Math.min(value / goal.goal * 100, 100);
                const streak = getStreak(goal.type);
                const done = value >= goal.goal;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "reveal-on-scroll",
                    style: {
                      "--reveal-delay": `${idx * 80}ms`
                    },
                    "data-ocid": `habit-${goal.type}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: goal.icon }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: goal.label }),
                          streak > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5 text-xs text-orange-500", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3 h-3" }),
                            streak
                          ] }),
                          done && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-emerald-500 font-semibold", children: "✓" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground tabular-nums", children: [
                          value,
                          "/",
                          goal.goal,
                          " ",
                          goal.unit
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "progress-bar-fill",
                          style: {
                            "--progress-width": habitInView ? `${pct}%` : "0%"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Progress,
                            {
                              value: habitInView ? pct : 0,
                              className: `h-1.5 bg-muted ${done ? "[&>div]:bg-emerald-400" : "[&>div]:bg-primary/60"}`
                            }
                          )
                        }
                      )
                    ]
                  },
                  goal.type
                );
              }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "rounded-xl border border-primary/25 card-hover reveal-on-scroll reveal-delay-3",
            style: {
              background: "oklch(var(--primary) / 0.05)",
              boxShadow: "0 0 0 1px oklch(var(--primary) / 0.15), var(--shadow-card)"
            },
            "data-ocid": "ai-tip-card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10 dark:bg-primary/20 shrink-0 self-start mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold text-primary uppercase tracking-widest mb-1.5", children: "AI Tip of the Day" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 leading-relaxed", children: todayTip })
              ] })
            ] }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-card rounded-xl border border-border card-hover reveal-on-scroll reveal-delay-4",
            style: { boxShadow: "var(--shadow-card)" },
            "data-ocid": "summary-stats-card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3",
                  style: { lineHeight: "var(--font-heading-lh)" },
                  children: "Week Overview"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "w-3.5 h-3.5" }),
                    "Completed tasks"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-foreground", children: [
                    completedTasks,
                    " today"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-3.5 h-3.5" }),
                    "Habits on track"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-emerald-500", children: [
                    habitsCompleted,
                    "/",
                    HABIT_GOALS.length
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-3.5 h-3.5" }),
                    "Active reminders"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: activeReminders })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "btn-ghost w-full mt-1 h-8 text-xs gap-1.5 text-muted-foreground hover:text-primary border border-border",
                    onClick: () => router.navigate({ to: "/analytics" }),
                    "data-ocid": "view-full-analytics-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-3.5 h-3.5" }),
                      "Full Analytics"
                    ]
                  }
                )
              ] })
            ] })
          }
        )
      ] })
    ] })
  ] });
}
export {
  Dashboard as default
};
