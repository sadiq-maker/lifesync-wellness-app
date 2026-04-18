import type {
  DailyHabitSummary,
  HabitGoal,
  HabitLog,
  HabitType,
} from "@/types";
import { useCallback, useState } from "react";

export const HABIT_GOALS: HabitGoal[] = [
  {
    type: "water",
    label: "Water Intake",
    unit: "glasses",
    goal: 8,
    icon: "💧",
  },
  { type: "sleep", label: "Sleep", unit: "hours", goal: 8, icon: "🌙" },
  {
    type: "exercise",
    label: "Exercise",
    unit: "minutes",
    goal: 30,
    icon: "🏃",
  },
  {
    type: "meditation",
    label: "Meditation",
    unit: "minutes",
    goal: 15,
    icon: "🧘",
  },
];

function generateWeekLogs(): HabitLog[] {
  const logs: HabitLog[] = [];
  const habits: { type: HabitType; values: number[] }[] = [
    { type: "water", values: [6, 8, 7, 5, 8, 8, 6] },
    { type: "sleep", values: [7, 6, 8, 7, 7, 8, 6] },
    { type: "exercise", values: [30, 0, 45, 20, 30, 60, 0] },
    { type: "meditation", values: [15, 10, 0, 15, 20, 15, 10] },
  ];

  for (let dayOffset = 6; dayOffset >= 0; dayOffset--) {
    const d = new Date();
    d.setDate(d.getDate() - dayOffset);
    const date = d.toISOString().split("T")[0];
    for (const habit of habits) {
      const value = habit.values[6 - dayOffset];
      if (value > 0) {
        logs.push({
          id: `log-${habit.type}-${date}`,
          userId: "user-001",
          habitType: habit.type,
          value,
          date,
          loggedAt: d.getTime(),
        });
      }
    }
  }
  return logs;
}

let habitLogStore: HabitLog[] = generateWeekLogs();

export function useHabits() {
  const [habitLogs, setHabitLogs] = useState<HabitLog[]>(habitLogStore);

  const today = new Date().toISOString().split("T")[0];

  const getTodayLogs = useCallback((): DailyHabitSummary[] => {
    return HABIT_GOALS.map((goal) => {
      const log = habitLogStore.find(
        (l) => l.habitType === goal.type && l.date === today,
      );
      return {
        habitType: goal.type,
        value: log?.value ?? 0,
        goal: goal.goal,
        date: today,
      };
    });
  }, [today]);

  const getWeeklyLogs = useCallback((): Record<string, HabitLog[]> => {
    const result: Record<string, HabitLog[]> = {};
    for (const goal of HABIT_GOALS) {
      result[goal.type] = habitLogStore.filter(
        (l) => l.habitType === goal.type,
      );
    }
    return result;
  }, []);

  const logHabit = useCallback(
    (habitType: HabitType, value: number) => {
      const existing = habitLogStore.find(
        (l) => l.habitType === habitType && l.date === today,
      );
      if (existing) {
        habitLogStore = habitLogStore.map((l) =>
          l.id === existing.id ? { ...l, value, loggedAt: Date.now() } : l,
        );
      } else {
        const newLog: HabitLog = {
          id: `log-${habitType}-${today}-${Date.now()}`,
          userId: "user-001",
          habitType,
          value,
          date: today,
          loggedAt: Date.now(),
        };
        habitLogStore = [...habitLogStore, newLog];
      }
      setHabitLogs([...habitLogStore]);
    },
    [today],
  );

  const getStreak = useCallback((habitType: HabitType): number => {
    const goal = HABIT_GOALS.find((g) => g.type === habitType);
    if (!goal) return 0;
    let streak = 0;
    const d = new Date();
    while (true) {
      const date = d.toISOString().split("T")[0];
      const log = habitLogStore.find(
        (l) => l.habitType === habitType && l.date === date,
      );
      if (!log || log.value < goal.goal) break;
      streak++;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }, []);

  return {
    habitLogs,
    getTodayLogs,
    getWeeklyLogs,
    logHabit,
    getStreak,
    HABIT_GOALS,
  };
}
