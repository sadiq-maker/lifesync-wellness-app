import type { Category, Priority, TaskPublic } from "@/backend";
import type {
  CreateTaskInput,
  Task,
  TaskCategory,
  TaskPriority,
  TaskStatus,
} from "@/types";
import { useCallback, useEffect, useState } from "react";

const ADMIN_EMAIL = "sadikbasha17@gmail.com";

const today = new Date().toISOString().split("T")[0];

export const SEED_INPUTS: CreateTaskInput[] = [
  {
    title: "Morning Meditation",
    description:
      "Start the day with 10 minutes of mindful breathing to set a calm, focused tone.",
    dueDate: today,
    dueTime: "07:00",
    priority: "High",
    category: "Health",
  },
  {
    title: "Team Standup",
    description:
      "Daily sync with the team — share progress, blockers, and today's priorities.",
    dueDate: today,
    dueTime: "09:00",
    priority: "High",
    category: "Work",
  },
  {
    title: "Drink 8 glasses of water",
    description:
      "Stay hydrated throughout the day — set hourly reminders if needed.",
    dueDate: today,
    dueTime: "10:00",
    priority: "Medium",
    category: "Health",
  },
  {
    title: "Read for 30 minutes",
    description:
      "Pick up that book you've been meaning to finish — even 30 pages make a difference.",
    dueDate: today,
    dueTime: "20:00",
    priority: "Medium",
    category: "Personal",
  },
  {
    title: "Evening Walk",
    description:
      "A 20-minute outdoor walk to unwind, clear your head, and get some light movement.",
    dueDate: today,
    dueTime: "18:30",
    priority: "Low",
    category: "Health",
  },
  {
    title: "Review weekly goals",
    description:
      "Check progress on this week's objectives and adjust priorities as needed.",
    dueDate: today,
    dueTime: "17:00",
    priority: "Medium",
    category: "Work",
  },
  {
    title: "Take vitamins",
    description:
      "Daily supplements — Vitamin D, Omega-3, and multivitamin with breakfast.",
    dueDate: today,
    dueTime: "08:00",
    priority: "High",
    category: "Health",
  },
  {
    title: "Journaling",
    description:
      "Spend 10 minutes reflecting on today — what went well and what you're grateful for.",
    dueDate: today,
    dueTime: "21:30",
    priority: "Low",
    category: "Personal",
  },
];

/** Converts a backend TaskPublic to a frontend Task */
export function taskPublicToTask(t: TaskPublic): Task {
  return {
    id: t.id.toString(),
    userId: t.userId.toText(),
    title: t.title,
    description: t.description,
    dueDate: t.dueDate,
    dueTime: t.dueTime,
    priority: t.priority as TaskPriority,
    category: t.category as TaskCategory,
    status: t.completed
      ? ("Completed" as TaskStatus)
      : ("Pending" as TaskStatus),
    createdAt: Number(t.createdAt) / 1_000_000,
  };
}

/** Converts a CreateTaskInput to a backend CreateTaskRequest */
export function inputToCreateTaskRequest(input: CreateTaskInput): {
  title: string;
  description: string;
  dueDate: string;
  dueTime: string;
  category: Category;
  priority: Priority;
} {
  return {
    title: input.title,
    description: input.description,
    dueDate: input.dueDate,
    dueTime: input.dueTime,
    category: input.category as Category,
    priority: input.priority as Priority,
  };
}

// Module-level store — shared across all hook instances
let taskStore: Task[] = [];
// Subscribers notified when taskStore changes
const subscribers = new Set<() => void>();

function notifySubscribers() {
  for (const sub of subscribers) sub();
}

/** Replace entire task store — called after backend fetch */
export function setTaskStore(tasks: Task[]) {
  taskStore = tasks;
  notifySubscribers();
}

/** Append tasks to the store (used during seeding) */
export function appendToTaskStore(tasks: Task[]) {
  taskStore = [...tasks, ...taskStore];
  notifySubscribers();
}

export const getTasksSnapshot = () => taskStore;

/** Seed key for a given email — localStorage flag to prevent duplicate seeding */
export function getSeedKey(email: string) {
  return `lifesync_tasks_seeded_${email}_v3`;
}

/**
 * Legacy in-memory seed — kept for backward compat with Login.tsx call.
 * On first login the seed happens via the backend in UserLayout (seedTasksToBackend).
 * This no-ops if the backend seed flag is already set.
 */
export function seedTasksForEmail(email: string) {
  if (email === ADMIN_EMAIL) return;
  // Actual seeding to backend is done in UserLayout via seedTasksToBackend
  // This is a no-op placeholder to avoid breaking existing call sites
}

export function useTasks() {
  const [, setTick] = useState(0);

  // Subscribe to store changes so re-renders propagate
  const forceUpdate = useCallback(() => setTick((n) => n + 1), []);

  useEffect(() => {
    subscribers.add(forceUpdate);
    return () => {
      subscribers.delete(forceUpdate);
    };
  }, [forceUpdate]);

  const tasks = taskStore;

  const refresh = useCallback(() => {
    setTick((n) => n + 1);
  }, []);

  // Optimistic local create — caller must also call backend
  const createTask = useCallback(
    (input: CreateTaskInput, backendId?: string) => {
      const task: Task = {
        id: backendId ?? `task-${Date.now()}`,
        userId: "local",
        ...input,
        status: "Pending",
        createdAt: Date.now(),
      };
      taskStore = [task, ...taskStore];
      notifySubscribers();
      return task;
    },
    [],
  );

  // Optimistic local complete — caller must also call backend
  const completeTask = useCallback((id: string) => {
    taskStore = taskStore.map((t) =>
      t.id === id ? { ...t, status: "Completed" as TaskStatus } : t,
    );
    notifySubscribers();
  }, []);

  // Optimistic local delete — caller must also call backend
  const deleteTask = useCallback((id: string) => {
    taskStore = taskStore.filter((t) => t.id !== id);
    notifySubscribers();
  }, []);

  const getTodayTasks = useCallback(() => {
    const todayStr = new Date().toISOString().split("T")[0];
    return taskStore.filter((t) => t.dueDate === todayStr);
  }, []);

  return {
    tasks,
    createTask,
    completeTask,
    deleteTask,
    getTodayTasks,
    refresh,
  };
}
