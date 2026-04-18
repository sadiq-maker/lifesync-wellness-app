import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { HABIT_GOALS, useHabits } from "@/hooks/useHabits";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import type { HabitType } from "@/types";
import { Calendar, Flame, Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DELAY_CLASSES = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
  "reveal-delay-5",
  "reveal-delay-6",
] as const;

function getLast7Days(): string[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split("T")[0];
  });
}

/** Animates a number span from 0 → target via rAF */
function useCountUp(target: number) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || target === 0) {
      if (el) el.textContent = String(target);
      return;
    }
    const start = performance.now();
    const dur = 900;
    const tick = (now: number) => {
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

export default function Habits() {
  const { getTodayLogs, getWeeklyLogs, logHabit, getStreak } = useHabits();
  const [mounted, setMounted] = useState(false);
  const [todayValues, setTodayValues] = useState<Record<HabitType, number>>(
    () => {
      const logs = getTodayLogs();
      return Object.fromEntries(
        logs.map((l) => [l.habitType, l.value]),
      ) as Record<HabitType, number>;
    },
  );
  // Track which buttons were just clicked for flash animation
  const [flashMap, setFlashMap] = useState<
    Record<string, "green" | "red" | null>
  >({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const weeklyLogs = getWeeklyLogs();
  const last7Days = getLast7Days();

  // scroll-reveal refs
  const gridRef = useScrollReveal<HTMLDivElement>();
  const calendarRef = useScrollReveal<HTMLDivElement>();
  const streakRef = useScrollReveal<HTMLDivElement>();

  const totalStreak = Math.max(0, ...HABIT_GOALS.map((g) => getStreak(g.type)));
  const streakNumRef = useCountUp(totalStreak);

  const handleIncrement = (type: HabitType, step: number) => {
    const goal = HABIT_GOALS.find((g) => g.type === type);
    if (!goal) return;
    const newVal = Math.max(0, (todayValues[type] ?? 0) + step);
    setTodayValues((prev) => ({ ...prev, [type]: newVal }));
    logHabit(type, newVal);
    if (newVal >= goal.goal) toast.success(`${goal.label} goal reached! 🎉`);

    // trigger flash
    const key = `${type}-${step > 0 ? "plus" : "minus"}`;
    setFlashMap((prev) => ({ ...prev, [key]: step > 0 ? "green" : "red" }));
    setTimeout(() => setFlashMap((prev) => ({ ...prev, [key]: null })), 450);
  };

  return (
    <div
      className="p-4 sm:p-6 space-y-6"
      style={{ opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" }}
      data-ocid="habits-page"
    >
      <div>
        <h1
          className="font-display text-2xl font-bold text-foreground tracking-tight"
          style={{ lineHeight: "var(--font-heading-lh)" }}
        >
          Habit Tracker
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Track your daily wellness habits
        </p>
      </div>

      {/* Overall streak counter */}
      <div
        ref={streakRef as React.RefObject<HTMLDivElement>}
        className="scroll-reveal-container"
      >
        <div className="reveal-on-scroll scale-reveal reveal-delay-1 inline-flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2.5 shadow-card">
          <span className="streak-pop text-2xl">🔥</span>
          <span className="text-sm text-muted-foreground font-medium">
            Best streak:
          </span>
          <span
            ref={streakNumRef}
            className="font-bold text-lg text-foreground counter-animate"
          >
            {totalStreak}
          </span>
          <span className="text-sm text-muted-foreground">days</span>
        </div>
      </div>

      {/* Today's Goals */}
      <div>
        <h2
          className="font-semibold text-foreground mb-3 tracking-tight"
          style={{
            lineHeight: "var(--font-heading-lh)",
            fontSize: "var(--font-label-size)",
            fontWeight: "var(--font-label-weight)",
          }}
        >
          Today's Goals
        </h2>
        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 scroll-reveal-container"
        >
          {HABIT_GOALS.map((goal, idx) => {
            const value = todayValues[goal.type] ?? 0;
            const pct = Math.min((value / goal.goal) * 100, 100);
            const streak = getStreak(goal.type);
            const met = value >= goal.goal;
            const delayClass = DELAY_CLASSES[idx % DELAY_CLASSES.length];
            const plusKey = `${goal.type}-plus`;
            const minusKey = `${goal.type}-minus`;

            return (
              <div
                key={goal.type}
                className={cn(
                  "reveal-on-scroll scale-reveal",
                  delayClass,
                  "bg-card rounded-xl p-5 border shadow-card card-hover card-tilt",
                  met
                    ? "border-emerald-200 dark:border-emerald-800/50"
                    : "border-border",
                )}
                data-ocid={`habit-card-${goal.type}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{goal.icon}</span>
                    <div>
                      <p
                        className="font-semibold text-foreground"
                        style={{
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)",
                        }}
                      >
                        {goal.label}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                        {streak > 0 && (
                          <span className="badge-gradient flex items-center gap-0.5 text-xs streak-pop">
                            <Flame className="w-3 h-3" />
                            {streak} day streak
                          </span>
                        )}
                        {met && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 font-medium">
                            Goal met! ✓
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "h-8 w-8 shrink-0 btn-ghost bg-secondary hover:bg-secondary/80 text-muted-foreground border border-border hover:scale-110 transition-transform duration-150",
                      flashMap[minusKey] === "red" && "btn-flash-red",
                    )}
                    onClick={() => handleIncrement(goal.type, -1)}
                    disabled={value <= 0}
                    aria-label={`Decrease ${goal.label}`}
                    data-ocid={`habit-decrease-${goal.type}`}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </Button>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-bold text-base text-foreground">
                        {value}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {goal.goal} {goal.unit}
                      </span>
                    </div>
                    {/* Animated progress bar */}
                    <div className="relative h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full progress-bar-fill progress-shimmer",
                          met ? "bg-emerald-400" : "bg-primary",
                        )}
                        style={
                          {
                            "--progress-width": `${pct}%`,
                            width: `${pct}%`,
                          } as React.CSSProperties
                        }
                      />
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "h-8 w-8 shrink-0 btn-ghost bg-secondary hover:bg-secondary/80 text-muted-foreground border border-border hover:scale-110 transition-transform duration-150",
                      flashMap[plusKey] === "green" && "btn-flash-green",
                    )}
                    onClick={() => handleIncrement(goal.type, 1)}
                    aria-label={`Increase ${goal.label}`}
                    data-ocid={`habit-increase-${goal.type}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weekly Grid */}
      <div
        ref={calendarRef as React.RefObject<HTMLDivElement>}
        className="scroll-reveal-container"
      >
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-accent" />
          <h2
            className="font-semibold text-foreground tracking-tight"
            style={{ lineHeight: "var(--font-heading-lh)" }}
          >
            7-Day Overview
          </h2>
        </div>
        <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px]">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground w-32">
                    Habit
                  </th>
                  {last7Days.map((date, di) => (
                    <th
                      key={date}
                      className={cn(
                        "px-2 py-2.5 text-center text-xs font-medium text-muted-foreground reveal-on-scroll slide-left",
                        DELAY_CLASSES[di % DELAY_CLASSES.length],
                      )}
                    >
                      {DAYS[(new Date(date).getDay() + 6) % 7]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HABIT_GOALS.map((goal, gi) => (
                  <tr
                    key={goal.type}
                    className={gi % 2 === 0 ? "" : "bg-muted/20"}
                  >
                    <td className="px-4 py-3 text-sm">
                      <span className="mr-1.5">{goal.icon}</span>
                      <span
                        className="font-medium text-foreground"
                        style={{ fontSize: "0.75rem" }}
                      >
                        {goal.label}
                      </span>
                    </td>
                    {last7Days.map((date, di) => {
                      const log = weeklyLogs[goal.type]?.find(
                        (l) => l.date === date,
                      );
                      const val = log?.value ?? 0;
                      const met = val >= goal.goal;
                      const partial = val > 0 && !met;
                      return (
                        <td
                          key={date}
                          className={cn(
                            "px-2 py-3 text-center reveal-on-scroll slide-left",
                            DELAY_CLASSES[di % DELAY_CLASSES.length],
                          )}
                        >
                          <span
                            className={cn(
                              "inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-medium transition-colors duration-150",
                              met
                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                                : partial
                                  ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                  : "bg-secondary text-muted-foreground",
                              met && "ring-1 ring-inset ring-emerald-400/50",
                            )}
                            title={`${val} ${goal.unit}`}
                          >
                            {val > 0 ? val : "—"}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
