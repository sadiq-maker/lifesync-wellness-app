import { j as jsxRuntimeExports, B as Button, q as ue, r as reactExports } from "./index-P1Wew9P3.js";
import { D as Download } from "./download-BF11Zqs2.js";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, P as PieChart, d as Pie, e as Cell, L as Legend, b as LineChart, c as Line } from "./PieChart-aEpBNEDs.js";
const CHART_COLORS = ["#38bdf8", "#34d399", "#f59e0b", "#f87171", "#a78bfa"];
const PIE_COLORS = ["#38bdf8", "#34d399", "#f87171"];
const TOOLTIP_STYLE = {
  contentStyle: {
    backgroundColor: "oklch(var(--card))",
    border: "1px solid oklch(var(--border))",
    color: "oklch(var(--card-foreground))",
    borderRadius: "10px",
    fontSize: 12
  }
};
const MONTHS_12 = [
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr"
];
const userGrowthData = [
  { month: "May", Registrations: 8 },
  { month: "Jun", Registrations: 11 },
  { month: "Jul", Registrations: 14 },
  { month: "Aug", Registrations: 18 },
  { month: "Sep", Registrations: 22 },
  { month: "Oct", Registrations: 28 },
  { month: "Nov", Registrations: 31 },
  { month: "Dec", Registrations: 27 },
  { month: "Jan", Registrations: 33 },
  { month: "Feb", Registrations: 24 },
  { month: "Mar", Registrations: 19 },
  { month: "Apr", Registrations: 12 }
];
const totalTasks = 1842;
const taskCompletionData = [
  { name: "Completed", value: Math.round(totalTasks * 0.72) },
  { name: "Pending", value: Math.round(totalTasks * 0.18) },
  { name: "Overdue", value: Math.round(totalTasks * 0.1) }
];
const totalUsers = 247;
const featureUsageData = [
  { feature: "Tasks", visits: Math.round(totalUsers * 0.89) },
  { feature: "AI Chat", visits: Math.round(totalUsers * 0.67) },
  { feature: "Reminders", visits: Math.round(totalUsers * 0.76) },
  { feature: "Habits", visits: Math.round(totalUsers * 0.54) },
  { feature: "Medicines", visits: Math.round(totalUsers * 0.41) },
  { feature: "Appointments", visits: Math.round(totalUsers * 0.33) }
];
const habitEngagementData = [
  { habit: "Water", logs: 4230 },
  { habit: "Sleep", logs: 3920 },
  { habit: "Exercise", logs: 3180 },
  { habit: "Meditation", logs: 2640 }
];
const reminderUsageData = [
  { month: "Oct", Reminders: 320, Alarms: 140, Medicine: 260 },
  { month: "Nov", Reminders: 380, Alarms: 170, Medicine: 290 },
  { month: "Dec", Reminders: 410, Alarms: 200, Medicine: 310 },
  { month: "Jan", Reminders: 445, Alarms: 185, Medicine: 340 },
  { month: "Feb", Reminders: 490, Alarms: 220, Medicine: 370 },
  { month: "Mar", Reminders: 530, Alarms: 245, Medicine: 400 },
  { month: "Apr", Reminders: 575, Alarms: 260, Medicine: 430 }
];
const wauData = MONTHS_12.map((month, i) => ({
  month,
  WAU: Math.round(20 + i * 13 + (i > 6 ? (i - 6) * 4 : 0))
}));
function useScrollReveal() {
  const ref = reactExports.useRef(null);
  const [inView, setInView] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}
function ChartCard({
  title,
  children,
  revealClass = "",
  delayClass = "",
  inView = false,
  cardRef
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: cardRef,
      className: `reveal-on-scroll ${revealClass} ${delayClass} card-hover section-gradient bg-card border border-border rounded-2xl p-5 shadow-[var(--shadow-card)]${inView ? " in-view" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h3",
          {
            className: "text-sm font-semibold text-foreground mb-4 tracking-tight",
            style: { lineHeight: "var(--font-heading-lh)" },
            children: title
          }
        ),
        children
      ]
    }
  );
}
function AdminAnalytics() {
  const headerReveal = useScrollReveal();
  const c1 = useScrollReveal();
  const c2 = useScrollReveal();
  const c3 = useScrollReveal();
  const c4 = useScrollReveal();
  const c5 = useScrollReveal();
  const c6 = useScrollReveal();
  const exportReport = () => {
    const lines = [
      "LifeSync Platform Analytics Report",
      `Generated: ${(/* @__PURE__ */ new Date()).toLocaleString()}`,
      "",
      "USER GROWTH (registrations by month)",
      ...userGrowthData.map((d) => `  ${d.month}: ${d.Registrations}`),
      "",
      "TASK COMPLETION",
      ...taskCompletionData.map(
        (d) => `  ${d.name}: ${d.value.toLocaleString()}`
      ),
      "",
      "MOST USED FEATURES (by % of users)",
      ...featureUsageData.map((d) => `  ${d.feature}: ${d.visits} users`),
      "",
      "HABIT ENGAGEMENT",
      ...habitEngagementData.map((d) => `  ${d.habit}: ${d.logs} logs`)
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lifesync-analytics.txt";
    a.click();
    URL.revokeObjectURL(url);
    ue.success("Analytics report exported!");
  };
  const chartGridColor = "oklch(var(--border))";
  const chartTickColor = "oklch(var(--muted-foreground))";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-6 animate-[fadeIn_0.4s_ease-out]",
      "data-ocid": "admin-analytics-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: headerReveal.ref,
            className: `reveal-on-scroll flex items-center justify-between gap-4 flex-wrap${headerReveal.inView ? " in-view" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    className: "font-display text-2xl font-bold text-foreground tracking-tight",
                    style: { lineHeight: "var(--font-heading-lh)" },
                    children: "Analytics & Reports"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
                  "Platform-wide usage statistics · ",
                  totalUsers,
                  " total users"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "btn-primary gap-1.5 text-sm rounded-xl",
                  onClick: exportReport,
                  "data-ocid": "admin-export-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                    " Export Report"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "User Growth — Monthly Registrations (12 Months)",
              revealClass: "scale-reveal",
              delayClass: "reveal-delay-1",
              inView: c1.inView,
              cardRef: c1.ref,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: userGrowthData, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: chartGridColor }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  XAxis,
                  {
                    dataKey: "month",
                    tick: { fontSize: 11, fill: chartTickColor }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: { fontSize: 11, fill: chartTickColor } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { ...TOOLTIP_STYLE }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "Registrations",
                    fill: "#38bdf8",
                    radius: [4, 4, 0, 0],
                    isAnimationActive: true,
                    animationBegin: c1.inView ? 300 : 9999,
                    animationDuration: 1200
                  }
                )
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "Task Completion Rate (72% completed · 18% pending · 10% overdue)",
              revealClass: "scale-reveal",
              delayClass: "reveal-delay-2",
              inView: c2.inView,
              cardRef: c2.ref,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Pie,
                  {
                    data: taskCompletionData,
                    cx: "50%",
                    cy: "50%",
                    innerRadius: 48,
                    outerRadius: 76,
                    dataKey: "value",
                    paddingAngle: 3,
                    label: ({ name, percent }) => `${name} ${Math.round(percent * 100)}%`,
                    labelLine: false,
                    isAnimationActive: true,
                    animationBegin: c2.inView ? 300 : 9999,
                    animationDuration: 1200,
                    children: taskCompletionData.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Cell,
                      {
                        fill: PIE_COLORS[i % PIE_COLORS.length]
                      },
                      entry.name
                    ))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Tooltip,
                  {
                    ...TOOLTIP_STYLE,
                    formatter: (value) => [value.toLocaleString(), "Tasks"]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Legend,
                  {
                    wrapperStyle: { fontSize: 12 },
                    formatter: (value) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: chartTickColor }, children: value })
                  }
                )
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "Feature Adoption (% of active users)",
              revealClass: "slide-left",
              delayClass: "reveal-delay-1",
              inView: c3.inView,
              cardRef: c3.ref,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                BarChart,
                {
                  data: featureUsageData,
                  layout: "vertical",
                  margin: { left: 8 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CartesianGrid,
                      {
                        strokeDasharray: "3 3",
                        stroke: chartGridColor,
                        horizontal: false
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      XAxis,
                      {
                        type: "number",
                        tick: { fontSize: 11, fill: chartTickColor }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      YAxis,
                      {
                        type: "category",
                        dataKey: "feature",
                        tick: { fontSize: 11, fill: chartTickColor },
                        width: 90
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Tooltip,
                      {
                        ...TOOLTIP_STYLE,
                        formatter: (value) => [
                          `${value} users`,
                          "Active Users"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Bar,
                      {
                        dataKey: "visits",
                        radius: [0, 4, 4, 0],
                        isAnimationActive: true,
                        animationBegin: c3.inView ? 300 : 9999,
                        animationDuration: 1200,
                        children: featureUsageData.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Cell,
                          {
                            fill: CHART_COLORS[i % CHART_COLORS.length]
                          },
                          entry.feature
                        ))
                      }
                    )
                  ]
                }
              ) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "Habit Tracking Engagement",
              revealClass: "slide-right",
              delayClass: "reveal-delay-2",
              inView: c4.inView,
              cardRef: c4.ref,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: habitEngagementData, layout: "vertical", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CartesianGrid,
                  {
                    strokeDasharray: "3 3",
                    stroke: chartGridColor,
                    horizontal: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  XAxis,
                  {
                    type: "number",
                    tick: { fontSize: 11, fill: chartTickColor }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  YAxis,
                  {
                    type: "category",
                    dataKey: "habit",
                    tick: { fontSize: 11, fill: chartTickColor },
                    width: 70
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Tooltip,
                  {
                    ...TOOLTIP_STYLE,
                    formatter: (value) => [value.toLocaleString(), "Logs"]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "logs",
                    fill: "#34d399",
                    radius: [0, 4, 4, 0],
                    isAnimationActive: true,
                    animationBegin: c4.inView ? 300 : 9999,
                    animationDuration: 1200
                  }
                )
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "Reminder Usage Statistics",
              revealClass: "scale-reveal",
              delayClass: "reveal-delay-1",
              inView: c5.inView,
              cardRef: c5.ref,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: reminderUsageData, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: chartGridColor }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  XAxis,
                  {
                    dataKey: "month",
                    tick: { fontSize: 11, fill: chartTickColor }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: { fontSize: 11, fill: chartTickColor } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { ...TOOLTIP_STYLE }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Legend,
                  {
                    wrapperStyle: { fontSize: 11 },
                    formatter: (value) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: chartTickColor }, children: value })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "Reminders",
                    fill: "#f59e0b",
                    radius: [4, 4, 0, 0],
                    stackId: "a",
                    isAnimationActive: true,
                    animationBegin: c5.inView ? 300 : 9999,
                    animationDuration: 1200
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "Alarms",
                    fill: "#f87171",
                    stackId: "a",
                    isAnimationActive: true,
                    animationBegin: c5.inView ? 400 : 9999,
                    animationDuration: 1200
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bar,
                  {
                    dataKey: "Medicine",
                    fill: "#a78bfa",
                    radius: [4, 4, 0, 0],
                    stackId: "a",
                    isAnimationActive: true,
                    animationBegin: c5.inView ? 500 : 9999,
                    animationDuration: 1200
                  }
                )
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartCard,
            {
              title: "Weekly Active Users Trend (12 Months)",
              revealClass: "scale-reveal",
              delayClass: "reveal-delay-2",
              inView: c6.inView,
              cardRef: c6.ref,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: wauData, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: chartGridColor }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  XAxis,
                  {
                    dataKey: "month",
                    tick: { fontSize: 11, fill: chartTickColor }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: { fontSize: 11, fill: chartTickColor } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { ...TOOLTIP_STYLE }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Line,
                  {
                    type: "monotone",
                    dataKey: "WAU",
                    stroke: "#38bdf8",
                    strokeWidth: 2,
                    dot: { fill: "#38bdf8", r: 3 },
                    activeDot: { r: 5 },
                    isAnimationActive: true,
                    animationBegin: c6.inView ? 300 : 9999,
                    animationDuration: 1200
                  }
                )
              ] }) })
            }
          )
        ] })
      ]
    }
  );
}
export {
  AdminAnalytics as default
};
