import { e as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, z as cn, o as Calendar, q as ue } from "./index-P1Wew9P3.js";
import { u as useHabits, H as HABIT_GOALS } from "./useHabits-BFNF5C3Z.js";
import { u as useScrollReveal } from "./useScrollReveal-13h9Ax53.js";
import { F as Flame } from "./flame-CPthOSzM.js";
import { P as Plus } from "./plus-L6WAZLsw.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode);
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DELAY_CLASSES = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
  "reveal-delay-5",
  "reveal-delay-6"
];
function getLast7Days() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split("T")[0];
  });
}
function useCountUp(target) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el || target === 0) {
      if (el) el.textContent = String(target);
      return;
    }
    const start = performance.now();
    const dur = 900;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - (1 - p) ** 3;
      el.textContent = String(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
      else el.classList.add("count-highlight");
    };
    requestAnimationFrame(tick);
  }, [target]);
  return ref;
}
function Habits() {
  const { getTodayLogs, getWeeklyLogs, logHabit, getStreak } = useHabits();
  const [mounted, setMounted] = reactExports.useState(false);
  const [todayValues, setTodayValues] = reactExports.useState(
    () => {
      const logs = getTodayLogs();
      return Object.fromEntries(
        logs.map((l) => [l.habitType, l.value])
      );
    }
  );
  const [flashMap, setFlashMap] = reactExports.useState({});
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  const weeklyLogs = getWeeklyLogs();
  const last7Days = getLast7Days();
  const gridRef = useScrollReveal();
  const calendarRef = useScrollReveal();
  const streakRef = useScrollReveal();
  const totalStreak = Math.max(0, ...HABIT_GOALS.map((g) => getStreak(g.type)));
  const streakNumRef = useCountUp(totalStreak);
  const handleIncrement = (type, step) => {
    const goal = HABIT_GOALS.find((g) => g.type === type);
    if (!goal) return;
    const newVal = Math.max(0, (todayValues[type] ?? 0) + step);
    setTodayValues((prev) => ({ ...prev, [type]: newVal }));
    logHabit(type, newVal);
    if (newVal >= goal.goal) ue.success(`${goal.label} goal reached! 🎉`);
    const key = `${type}-${step > 0 ? "plus" : "minus"}`;
    setFlashMap((prev) => ({ ...prev, [key]: step > 0 ? "green" : "red" }));
    setTimeout(() => setFlashMap((prev) => ({ ...prev, [key]: null })), 450);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-6",
      style: { opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" },
      "data-ocid": "habits-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-2xl font-bold text-foreground tracking-tight",
              style: { lineHeight: "var(--font-heading-lh)" },
              children: "Habit Tracker"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Track your daily wellness habits" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: streakRef,
            className: "scroll-reveal-container",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "reveal-on-scroll scale-reveal reveal-delay-1 inline-flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2.5 shadow-card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "streak-pop text-2xl", children: "🔥" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-medium", children: "Best streak:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  ref: streakNumRef,
                  className: "font-bold text-lg text-foreground counter-animate",
                  children: totalStreak
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "days" })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-semibold text-foreground mb-3 tracking-tight",
              style: {
                lineHeight: "var(--font-heading-lh)",
                fontSize: "var(--font-label-size)",
                fontWeight: "var(--font-label-weight)"
              },
              children: "Today's Goals"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              ref: gridRef,
              className: "grid grid-cols-1 sm:grid-cols-2 gap-4 scroll-reveal-container",
              children: HABIT_GOALS.map((goal, idx) => {
                const value = todayValues[goal.type] ?? 0;
                const pct = Math.min(value / goal.goal * 100, 100);
                const streak = getStreak(goal.type);
                const met = value >= goal.goal;
                const delayClass = DELAY_CLASSES[idx % DELAY_CLASSES.length];
                const plusKey = `${goal.type}-plus`;
                const minusKey = `${goal.type}-minus`;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: cn(
                      "reveal-on-scroll scale-reveal",
                      delayClass,
                      "bg-card rounded-xl p-5 border shadow-card card-hover card-tilt",
                      met ? "border-emerald-200 dark:border-emerald-800/50" : "border-border"
                    ),
                    "data-ocid": `habit-card-${goal.type}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: goal.icon }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "font-semibold text-foreground",
                              style: {
                                fontSize: "var(--font-label-size)",
                                fontWeight: "var(--font-label-weight)"
                              },
                              children: goal.label
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5 flex-wrap", children: [
                            streak > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge-gradient flex items-center gap-0.5 text-xs streak-pop", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3 h-3" }),
                              streak,
                              " day streak"
                            ] }),
                            met && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 font-medium", children: "Goal met! ✓" })
                          ] })
                        ] })
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: cn(
                              "h-8 w-8 shrink-0 btn-ghost bg-secondary hover:bg-secondary/80 text-muted-foreground border border-border hover:scale-110 transition-transform duration-150",
                              flashMap[minusKey] === "red" && "btn-flash-red"
                            ),
                            onClick: () => handleIncrement(goal.type, -1),
                            disabled: value <= 0,
                            "aria-label": `Decrease ${goal.label}`,
                            "data-ocid": `habit-decrease-${goal.type}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm mb-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-base text-foreground", children: value }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs", children: [
                              goal.goal,
                              " ",
                              goal.unit
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-2 rounded-full bg-secondary overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: cn(
                                "h-full rounded-full progress-bar-fill progress-shimmer",
                                met ? "bg-emerald-400" : "bg-primary"
                              ),
                              style: {
                                "--progress-width": `${pct}%`,
                                width: `${pct}%`
                              }
                            }
                          ) })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: cn(
                              "h-8 w-8 shrink-0 btn-ghost bg-secondary hover:bg-secondary/80 text-muted-foreground border border-border hover:scale-110 transition-transform duration-150",
                              flashMap[plusKey] === "green" && "btn-flash-green"
                            ),
                            onClick: () => handleIncrement(goal.type, 1),
                            "aria-label": `Increase ${goal.label}`,
                            "data-ocid": `habit-increase-${goal.type}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ] })
                    ]
                  },
                  goal.type
                );
              })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: calendarRef,
            className: "scroll-reveal-container",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-accent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    className: "font-semibold text-foreground tracking-tight",
                    style: { lineHeight: "var(--font-heading-lh)" },
                    children: "7-Day Overview"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border shadow-card overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[400px]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-medium text-muted-foreground w-32", children: "Habit" }),
                  last7Days.map((date, di) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: cn(
                        "px-2 py-2.5 text-center text-xs font-medium text-muted-foreground reveal-on-scroll slide-left",
                        DELAY_CLASSES[di % DELAY_CLASSES.length]
                      ),
                      children: DAYS[(new Date(date).getDay() + 6) % 7]
                    },
                    date
                  ))
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: HABIT_GOALS.map((goal, gi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: gi % 2 === 0 ? "" : "bg-muted/20",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-sm", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-1.5", children: goal.icon }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "font-medium text-foreground",
                            style: { fontSize: "0.75rem" },
                            children: goal.label
                          }
                        )
                      ] }),
                      last7Days.map((date, di) => {
                        var _a;
                        const log = (_a = weeklyLogs[goal.type]) == null ? void 0 : _a.find(
                          (l) => l.date === date
                        );
                        const val = (log == null ? void 0 : log.value) ?? 0;
                        const met = val >= goal.goal;
                        const partial = val > 0 && !met;
                        return /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            className: cn(
                              "px-2 py-3 text-center reveal-on-scroll slide-left",
                              DELAY_CLASSES[di % DELAY_CLASSES.length]
                            ),
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: cn(
                                  "inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-medium transition-colors duration-150",
                                  met ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : partial ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : "bg-secondary text-muted-foreground",
                                  met && "ring-1 ring-inset ring-emerald-400/50"
                                ),
                                title: `${val} ${goal.unit}`,
                                children: val > 0 ? val : "—"
                              }
                            )
                          },
                          date
                        );
                      })
                    ]
                  },
                  goal.type
                )) })
              ] }) }) })
            ]
          }
        )
      ]
    }
  );
}
export {
  Habits as default
};
