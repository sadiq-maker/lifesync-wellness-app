import { f as useTasks, K as useAppointments, r as reactExports, S as SquareCheckBig, A as Activity, o as Calendar, j as jsxRuntimeExports, B as Button, q as ue } from "./index-P1Wew9P3.js";
import { u as useHabits, H as HABIT_GOALS } from "./useHabits-BFNF5C3Z.js";
import { F as Flame } from "./flame-CPthOSzM.js";
import { D as Download } from "./download-BF11Zqs2.js";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, L as Legend, a as Bar, b as LineChart, c as Line, P as PieChart, d as Pie, e as Cell } from "./PieChart-aEpBNEDs.js";
const CHART_COLORS = ["#818cf8", "#fbbf24", "#34d399", "#f87171", "#c084fc"];
function getLast7Labels() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      date: d.toISOString().split("T")[0]
    };
  });
}
function useCountUp(target, duration = 1200, startDelay = 0) {
  const [value, setValue] = reactExports.useState(0);
  const [done, setDone] = reactExports.useState(false);
  const rafRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (target === 0) {
      setValue(0);
      setDone(true);
      return;
    }
    const timer = setTimeout(() => {
      const start = performance.now();
      function easeOutCubic(t) {
        return 1 - (1 - t) ** 3;
      }
      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        setValue(Math.round(easeOutCubic(progress) * target));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setValue(target);
          setDone(true);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    }, startDelay);
    return () => {
      clearTimeout(timer);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, startDelay]);
  return { value, done };
}
function useScrollReveal() {
  const ref = reactExports.useRef(null);
  const [inView, setInView] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, inView };
}
function AnimatedStatCard({
  label,
  numericValue,
  displayValue,
  icon: Icon,
  colorClass,
  bgClass,
  idx
}) {
  const { ref, inView } = useScrollReveal();
  const { value, done } = useCountUp(numericValue, 1200, idx * 120);
  const isNumeric = typeof displayValue === "number";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      className: `reveal-on-scroll scale-reveal reveal-delay-${idx + 1} bg-card rounded-xl p-4 border border-border shadow-card card-hover section-gradient${inView ? " in-view" : ""}`,
      "data-ocid": `stat-card-${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-muted-foreground font-medium",
              style: { fontSize: "var(--font-label-size)" },
              children: label
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `p-1.5 rounded-lg ${bgClass}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-4 h-4 ${colorClass}` }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: `text-2xl font-bold font-display counter-animate ${colorClass}${done ? " count-highlight" : ""}`,
            children: isNumeric ? value : displayValue
          }
        )
      ]
    }
  );
}
function Analytics() {
  const { tasks } = useTasks();
  const { getWeeklyLogs, getStreak, getTodayLogs } = useHabits();
  const { getUpcoming } = useAppointments();
  const [mounted, setMounted] = reactExports.useState(false);
  const chart1 = useScrollReveal();
  const chart2 = useScrollReveal();
  const chart3 = useScrollReveal();
  const chart4 = useScrollReveal();
  const headerRef = useScrollReveal();
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  const days = getLast7Labels();
  const weeklyLogs = getWeeklyLogs();
  const todayLogs = getTodayLogs();
  const upcomingApts = getUpcoming();
  const taskBarData = days.map(({ label, date }) => ({
    day: label,
    Completed: tasks.filter(
      (t) => t.dueDate === date && t.status === "Completed"
    ).length,
    Pending: tasks.filter((t) => t.dueDate === date && t.status === "Pending").length
  }));
  const habitLineData = days.map(({ label, date }) => {
    var _a;
    const row = { day: label };
    for (const g of HABIT_GOALS) {
      const log = (_a = weeklyLogs[g.type]) == null ? void 0 : _a.find((l) => l.date === date);
      row[g.label] = (log == null ? void 0 : log.value) ?? 0;
    }
    return row;
  });
  const categories = ["Work", "Health", "Personal", "Study"];
  const pieData = categories.map((cat) => ({
    name: cat,
    value: tasks.filter((t) => t.category === cat).length
  })).filter((d) => d.value > 0);
  const completedTotal = tasks.filter((t) => t.status === "Completed").length;
  const pendingTotal = tasks.filter((t) => t.status === "Pending").length;
  const taskRate = tasks.length > 0 ? Math.round(completedTotal / tasks.length * 100) : 0;
  const habitsToday = todayLogs.filter((l) => l.value >= l.goal).length;
  const maxStreak = Math.max(...HABIT_GOALS.map((g) => getStreak(g.type)));
  const exportSummary = () => {
    const lines = [
      "=== LifeSync Weekly Summary ===",
      `Date: ${(/* @__PURE__ */ new Date()).toLocaleDateString()}`,
      "",
      `Tasks Completed: ${completedTotal} / ${tasks.length} (${taskRate}%)`,
      `Habits Met Today: ${habitsToday} / ${HABIT_GOALS.length}`,
      `Best Streak: ${maxStreak} days`,
      `Upcoming Appointments: ${upcomingApts.length}`,
      "",
      "=== Habit Details ===",
      ...HABIT_GOALS.map((g) => {
        const log = todayLogs.find((l) => l.habitType === g.type);
        return `${g.label}: ${(log == null ? void 0 : log.value) ?? 0} / ${g.goal} ${g.unit} (streak: ${getStreak(g.type)} days)`;
      })
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lifesync-summary-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    ue.success("Summary exported!");
  };
  const statCards = [
    {
      label: "Tasks Completed",
      numericValue: completedTotal,
      displayValue: completedTotal,
      icon: SquareCheckBig,
      colorClass: "text-primary",
      bgClass: "bg-primary/10"
    },
    {
      label: "Habits Today",
      numericValue: habitsToday,
      displayValue: `${habitsToday}/${HABIT_GOALS.length}`,
      icon: Activity,
      colorClass: "text-emerald-500",
      bgClass: "bg-emerald-50 dark:bg-emerald-900/20"
    },
    {
      label: "Best Streak",
      numericValue: maxStreak,
      displayValue: `${maxStreak}d`,
      icon: Flame,
      colorClass: "text-accent dark:text-accent",
      bgClass: "bg-accent/15"
    },
    {
      label: "Upcoming Apts",
      numericValue: upcomingApts.length,
      displayValue: upcomingApts.length,
      icon: Calendar,
      colorClass: "text-violet-500",
      bgClass: "bg-violet-50 dark:bg-violet-900/20"
    }
  ];
  const isDark = document.documentElement.classList.contains("dark");
  const tooltipStyle = isDark ? {
    backgroundColor: "#1E1C2E",
    border: "1px solid rgba(79,70,229,0.3)",
    borderRadius: "8px",
    color: "#E8E6F0",
    fontSize: 11,
    boxShadow: "0 4px 16px rgba(0,0,0,0.3)"
  } : {
    backgroundColor: "#ffffff",
    border: "1px solid rgba(79,70,229,0.12)",
    borderRadius: "8px",
    color: "#1A1A2E",
    fontSize: 11,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
  };
  const axisColor = isDark ? "rgba(148,163,184,0.7)" : "rgba(100,116,139,0.7)";
  const gridColor = isDark ? "rgba(79,70,229,0.12)" : "rgba(79,70,229,0.06)";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-6",
      style: { opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" },
      "data-ocid": "analytics-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: headerRef.ref,
            className: `reveal-on-scroll flex items-center justify-between${headerRef.inView ? " in-view" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    className: "font-display text-2xl font-bold text-foreground tracking-tight",
                    style: { lineHeight: "var(--font-heading-lh)" },
                    children: "Analytics & Progress"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Your wellness insights at a glance" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-1.5 border-border text-muted-foreground hover:bg-secondary hover:scale-105 transition-transform duration-150 btn-ghost",
                  onClick: exportSummary,
                  "data-ocid": "export-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                    " Export"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3", children: statCards.map((card, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedStatCard, { ...card, idx }, card.label)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: chart1.ref,
              className: `reveal-on-scroll scale-reveal reveal-delay-1 bg-card rounded-2xl p-5 border border-border shadow-card${chart1.inView ? " in-view" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-foreground mb-4 tracking-tight",
                    style: {
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                      lineHeight: "var(--font-heading-lh)"
                    },
                    children: "Tasks: Completed vs Pending (Last 7 Days)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: taskBarData, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: gridColor }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    XAxis,
                    {
                      dataKey: "day",
                      tick: { fontSize: 11, fill: axisColor },
                      axisLine: false,
                      tickLine: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    YAxis,
                    {
                      tick: { fontSize: 11, fill: axisColor },
                      axisLine: false,
                      tickLine: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tooltip,
                    {
                      contentStyle: tooltipStyle,
                      cursor: { fill: "rgba(79,70,229,0.06)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, { wrapperStyle: { fontSize: 11, color: axisColor } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Bar,
                    {
                      dataKey: "Completed",
                      fill: "#34d399",
                      radius: [4, 4, 0, 0],
                      isAnimationActive: true,
                      animationBegin: chart1.inView ? 300 : 9999,
                      animationDuration: 1200
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Bar,
                    {
                      dataKey: "Pending",
                      fill: "#818cf8",
                      radius: [4, 4, 0, 0],
                      isAnimationActive: true,
                      animationBegin: chart1.inView ? 400 : 9999,
                      animationDuration: 1200
                    }
                  )
                ] }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: chart2.ref,
              className: `reveal-on-scroll scale-reveal reveal-delay-2 bg-card rounded-2xl p-5 border border-border shadow-card${chart2.inView ? " in-view" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-foreground mb-4 tracking-tight",
                    style: {
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                      lineHeight: "var(--font-heading-lh)"
                    },
                    children: "Habit Trends (Last 7 Days)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: habitLineData, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: gridColor }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    XAxis,
                    {
                      dataKey: "day",
                      tick: { fontSize: 11, fill: axisColor },
                      axisLine: false,
                      tickLine: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    YAxis,
                    {
                      tick: { fontSize: 11, fill: axisColor },
                      axisLine: false,
                      tickLine: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: tooltipStyle }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, { wrapperStyle: { fontSize: 11, color: axisColor } }),
                  HABIT_GOALS.map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Line,
                    {
                      type: "monotone",
                      dataKey: g.label,
                      stroke: CHART_COLORS[i],
                      strokeWidth: 2,
                      dot: false,
                      isAnimationActive: true,
                      animationBegin: chart2.inView ? 300 + i * 80 : 9999,
                      animationDuration: 1200
                    },
                    g.type
                  ))
                ] }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: chart3.ref,
              className: `reveal-on-scroll scale-reveal reveal-delay-3 bg-card rounded-2xl p-5 border border-border shadow-card${chart3.inView ? " in-view" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-foreground mb-4 tracking-tight",
                    style: {
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                      lineHeight: "var(--font-heading-lh)"
                    },
                    children: "Task Distribution by Category"
                  }
                ),
                pieData.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-52 flex items-center justify-center text-muted-foreground text-sm", children: "No task data yet" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Pie,
                    {
                      data: pieData,
                      cx: "50%",
                      cy: "50%",
                      innerRadius: 50,
                      outerRadius: 80,
                      dataKey: "value",
                      label: ({ name, percent }) => `${name} ${Math.round(percent * 100)}%`,
                      labelLine: false,
                      isAnimationActive: true,
                      animationBegin: chart3.inView ? 300 : 9999,
                      animationDuration: 1200,
                      children: pieData.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Cell,
                        {
                          fill: CHART_COLORS[i % CHART_COLORS.length]
                        },
                        entry.name
                      ))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: tooltipStyle })
                ] }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: chart4.ref,
              className: `reveal-on-scroll scale-reveal reveal-delay-4 bg-card rounded-2xl p-5 border border-border shadow-card${chart4.inView ? " in-view" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-foreground mb-4 tracking-tight",
                    style: {
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                      lineHeight: "var(--font-heading-lh)"
                    },
                    children: "Overall Stats"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 pt-2", children: [
                  {
                    label: "Task Completion Rate",
                    value: taskRate,
                    suffix: "%",
                    color: "#818cf8"
                  },
                  {
                    label: "Habits Met Today",
                    value: Math.round(habitsToday / HABIT_GOALS.length * 100),
                    suffix: "%",
                    color: "#34d399"
                  },
                  {
                    label: "Pending Tasks",
                    value: pendingTotal,
                    suffix: ` / ${tasks.length}`,
                    color: "#fbbf24"
                  }
                ].map(({ label, value, suffix, color }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "reveal-on-scroll",
                    style: { "--reveal-delay": `${i * 120}ms` },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm mb-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "span",
                          {
                            className: "font-semibold text-foreground counter-animate",
                            style: {
                              fontSize: "var(--font-label-size)",
                              fontWeight: "var(--font-label-weight)"
                            },
                            children: [
                              value,
                              suffix
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full bg-secondary overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "h-full rounded-full progress-bar-fill",
                          style: {
                            "--progress-width": `${Math.min(value, 100)}%`,
                            backgroundColor: color
                          }
                        }
                      ) })
                    ]
                  },
                  label
                )) })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  Analytics as default
};
