import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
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
import { Textarea } from "@/components/ui/textarea";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  inputToCreateTaskRequest,
  taskPublicToTask,
  useTasks,
} from "@/hooks/useTasks";
import { cn } from "@/lib/utils";
import type {
  CreateTaskInput,
  Task,
  TaskCategory,
  TaskPriority,
} from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import {
  CalendarCheck2,
  CheckCircle2,
  ClipboardList,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { toast } from "sonner";

const PRIORITY_CONFIG: Record<
  TaskPriority,
  { label: string; badgeClass: string }
> = {
  High: {
    label: "High",
    badgeClass:
      "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800",
  },
  Medium: {
    label: "Medium",
    badgeClass:
      "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800",
  },
  Low: {
    label: "Low",
    badgeClass:
      "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800",
  },
};

const CATEGORY_CONFIG: Record<TaskCategory, { className: string }> = {
  Work: {
    className:
      "bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-900/30 dark:text-teal-400 dark:border-teal-800",
  },
  Health: {
    className:
      "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800",
  },
  Personal: {
    className:
      "bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-900/30 dark:text-violet-400 dark:border-violet-800",
  },
  Study: {
    className:
      "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800",
  },
};

type Suggestion = {
  title: string;
  category: TaskCategory;
  priority: TaskPriority;
};

const TASK_SUGGESTIONS: Suggestion[] = [
  { title: "Morning workout", category: "Health", priority: "Medium" },
  { title: "Drink 8 glasses of water", category: "Health", priority: "Low" },
  { title: "Read for 30 minutes", category: "Study", priority: "Low" },
  {
    title: "Plan tomorrow's schedule",
    category: "Personal",
    priority: "Medium",
  },
];

const DEFAULT_FORM: CreateTaskInput = {
  title: "",
  description: "",
  dueDate: new Date().toISOString().split("T")[0],
  dueTime: "09:00",
  priority: "Medium",
  category: "Personal",
};

function filterTasks(tasks: Task[], tab: string, search: string): Task[] {
  const today = new Date().toISOString().split("T")[0];
  let filtered: Task[];
  switch (tab) {
    case "today":
      filtered = tasks.filter((t) => t.dueDate === today);
      break;
    case "upcoming":
      filtered = tasks.filter(
        (t) => t.dueDate > today && t.status === "Pending",
      );
      break;
    case "completed":
      filtered = tasks.filter((t) => t.status === "Completed");
      break;
    default:
      filtered = tasks;
  }
  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.description ?? "").toLowerCase().includes(q),
    );
  }
  return filtered;
}

function EmptyState({
  tab,
  onSuggestion,
}: {
  tab: string;
  onSuggestion: (s: Suggestion) => void;
}) {
  const isAll = tab === "all";

  const icons: Record<string, React.ReactNode> = {
    all: (
      <ClipboardList className="w-10 h-10 text-primary/30 dark:text-primary/20 float-idle" />
    ),
    today: (
      <CalendarCheck2 className="w-10 h-10 text-primary/30 dark:text-primary/20 float-idle" />
    ),
    upcoming: (
      <CalendarCheck2 className="w-10 h-10 text-primary/30 dark:text-primary/20 float-idle" />
    ),
    completed: (
      <CheckCircle2 className="w-10 h-10 text-primary/30 dark:text-primary/20 float-idle" />
    ),
  };

  const titles: Record<string, string> = {
    all: "You're all clear — no tasks yet",
    today: "Nothing due today",
    upcoming: "No upcoming tasks",
    completed: "Nothing completed yet",
  };

  const messages: Record<string, string> = {
    all: "Start building great habits. Try one of these to get going:",
    today: "Enjoy your day — or add something to focus on",
    upcoming: "Plan ahead by adding tasks with future due dates",
    completed: "Mark tasks as done and they'll appear here",
  };

  return (
    <div
      className="bg-card rounded-xl py-12 text-center space-y-3 border border-border modal-scale-in"
      style={{ boxShadow: "var(--shadow-card)" }}
      data-ocid="tasks-empty-state"
    >
      <div className="flex justify-center mb-2">{icons[tab] ?? icons.all}</div>
      {/* Text fades in slightly after icon */}
      <p
        className="font-semibold text-foreground fade-in"
        style={{ animationDelay: "150ms", animationFillMode: "both" }}
      >
        {titles[tab] ?? titles.all}
      </p>
      <p
        className="text-sm text-muted-foreground max-w-xs mx-auto fade-in"
        style={{ animationDelay: "260ms", animationFillMode: "both" }}
      >
        {messages[tab] ?? messages.all}
      </p>

      {isAll && (
        <div
          className="pt-3 flex flex-wrap justify-center gap-2 px-6 fade-in"
          style={{ animationDelay: "360ms", animationFillMode: "both" }}
        >
          {TASK_SUGGESTIONS.map((s) => (
            <button
              key={s.title}
              type="button"
              onClick={() => onSuggestion(s)}
              data-ocid={`suggestion-chip-${s.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium hover:bg-primary/10 hover:border-primary/50 transition-colors duration-200"
            >
              <Sparkles className="w-3 h-3" />
              {s.title}
            </button>
          ))}
          <p className="w-full text-[11px] text-muted-foreground mt-1">
            Click any suggestion to pre-fill the task form
          </p>
        </div>
      )}
    </div>
  );
}

/* ── Animated filter tab bar ──────────────────────────────────────── */
function FilterTabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { value: string; label: string }[];
  active: string;
  onChange: (v: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  // Move the indicator whenever the active tab changes
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const activeBtn = container.querySelector<HTMLButtonElement>(
      `[data-tab="${active}"]`,
    );
    if (!activeBtn) return;
    setIndicatorStyle({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
    });
  }, [active]);

  return (
    <div
      ref={containerRef}
      className="relative flex gap-1 bg-card rounded-lg p-1 border border-border"
      style={{ boxShadow: "var(--shadow-card)" }}
      data-ocid="task-filter-tabs"
    >
      {/* Sliding accent indicator */}
      <span
        className="tab-indicator"
        style={{ left: indicatorStyle.left, width: indicatorStyle.width }}
        aria-hidden="true"
      />

      {tabs.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          data-tab={value}
          onClick={() => onChange(value)}
          data-ocid={`tab-${value}`}
          className={cn(
            "relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 z-10",
            active === value
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-muted",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/* ── Task card with roll-in + tilt + melt-away ────────────────────── */
function TaskCard({
  task,
  index,
  onComplete,
  onDelete,
}: {
  task: Task;
  index: number;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const priority = PRIORITY_CONFIG[task.priority];
  const category = CATEGORY_CONFIG[task.category];
  const isDone = task.status === "Completed";

  // Wrapper ref for melt-away animation
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleComplete = () => {
    if (isDone) return;
    const el = wrapRef.current;
    if (el) {
      // 1. Record current height for collapse transition
      el.style.maxHeight = `${el.offsetHeight}px`;
      // 2. Play scale+fade keyframe
      el.classList.add("task-completing");
      // 3. After the scale anim, collapse the height away
      const onAnimEnd = () => {
        el.removeEventListener("animationend", onAnimEnd);
        el.classList.remove("task-completing");
        el.classList.add("task-collapsing");
        el.style.maxHeight = "0px";
      };
      el.addEventListener("animationend", onAnimEnd);
    }
    // Small delay so user sees the anim before state updates
    setTimeout(() => {
      onComplete(task.id);
      toast.success("Task completed! 🎉");
    }, 420);
  };

  const handleDelete = () => {
    toast("Delete this task?", {
      description: `"${task.title}" will be permanently removed.`,
      action: {
        label: "Delete",
        onClick: () => {
          onDelete(task.id);
          toast.success("Task deleted");
        },
      },
      cancel: { label: "Cancel", onClick: () => {} },
    });
  };

  const delayClass = `reveal-delay-${(index % 6) + 1}`;

  return (
    <div
      ref={wrapRef}
      className={cn(
        "reveal-on-scroll roll-in card-tilt",
        delayClass,
        isDone && "opacity-60",
      )}
      style={{ "--stagger-delay": `${index * 60}ms` } as React.CSSProperties}
    >
      <div
        className={cn(
          "bg-card rounded-xl border border-border card-hover stagger-item",
        )}
        style={
          {
            "--stagger-delay": `${index * 60}ms`,
            boxShadow: "var(--shadow-card)",
          } as React.CSSProperties
        }
        data-ocid={`task-card-${task.id}`}
      >
        <div className="p-4 flex items-center gap-3">
          <button
            type="button"
            onClick={handleComplete}
            disabled={isDone}
            className={cn(
              "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-transform duration-150 hover:scale-110",
              isDone
                ? "bg-emerald-400 border-emerald-400"
                : "border-primary/40 hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20",
            )}
            aria-label={isDone ? "Completed" : "Mark complete"}
            data-ocid={`task-complete-${task.id}`}
          >
            {isDone && (
              <svg
                aria-hidden="true"
                className="w-3 h-3 text-white"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M2 6l3 3 5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p
                className={cn(
                  "font-medium text-sm text-foreground",
                  isDone && "line-through text-muted-foreground",
                )}
              >
                {task.title}
              </p>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs font-medium px-1.5 border badge-gradient",
                  priority.badgeClass,
                )}
              >
                {priority.label}
              </Badge>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs font-medium px-1.5 border",
                  category.className,
                )}
              >
                {task.category}
              </Badge>
            </div>
            {task.description && (
              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                {task.description}
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-1 tabular-nums">
              {task.dueDate} · {task.dueTime}
            </p>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 h-8 w-8 text-muted-foreground/50 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:scale-110 transition-transform duration-150"
            onClick={handleDelete}
            aria-label="Delete task"
            data-ocid={`task-delete-${task.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Tasks() {
  const {
    tasks,
    createTask,
    completeTask: storeCompleteTask,
    deleteTask: storeDeleteTask,
  } = useTasks();
  const { actor } = useActor(createActor);
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState<CreateTaskInput>(DEFAULT_FORM);
  const [mounted, setMounted] = useState(false);

  // Scroll-reveal: observe all .reveal-on-scroll inside the task list
  const listRef = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    setMounted(true);
  }, []);

  const visible = filterTasks(tasks, tab, search);
  const pendingCount = tasks.filter((t) => t.status === "Pending").length;
  const todayCount = tasks.filter(
    (t) => t.dueDate === new Date().toISOString().split("T")[0],
  ).length;

  const TABS = [
    { value: "all", label: `All (${tasks.length})` },
    { value: "today", label: "Today" },
    { value: "upcoming", label: "Upcoming" },
    { value: "completed", label: "Done" },
  ];

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setIsSubmitting(true);
    try {
      if (actor) {
        // Persist to backend — use backend-assigned id
        const created = await actor.createTask(inputToCreateTaskRequest(form));
        createTask(form, created.id.toString());
      } else {
        // Fallback: optimistic only
        createTask(form);
      }
      toast.success("Task created!", {
        description: `"${form.title}" has been added.`,
      });
      setOpen(false);
      setForm(DEFAULT_FORM);
    } catch {
      toast.error("Failed to create task. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleComplete = async (id: string) => {
    storeCompleteTask(id); // optimistic
    if (actor) {
      try {
        await actor.completeTask(BigInt(id));
      } catch {
        // best-effort — store already updated
      }
    }
  };

  const handleDelete = async (id: string) => {
    storeDeleteTask(id); // optimistic
    if (actor) {
      try {
        await actor.deleteTask(BigInt(id));
      } catch {
        // best-effort — store already updated
      }
    }
  };

  const handleOpenChange = (val: boolean) => {
    if (!isSubmitting) {
      setOpen(val);
      if (!val) setForm(DEFAULT_FORM);
    }
  };

  const handleSuggestion = (s: Suggestion) => {
    setForm((f) => ({
      ...f,
      title: s.title,
      category: s.category,
      priority: s.priority,
    }));
    setOpen(true);
  };

  return (
    <div
      className="p-4 sm:p-6 max-w-4xl mx-auto space-y-5"
      style={{ opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" }}
      data-ocid="tasks-page"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1
            className="font-display text-2xl font-bold text-foreground tracking-tight"
            style={{ lineHeight: "var(--font-heading-lh)" }}
          >
            Task Manager
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {pendingCount} pending · {todayCount} due today
          </p>
        </div>
        <Dialog open={open} onOpenChange={handleOpenChange}>
          <DialogTrigger asChild>
            <Button
              className="gap-2 shrink-0 btn-primary border-0"
              data-ocid="add-task-btn"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Task</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md bg-card border-border">
            <DialogHeader>
              <DialogTitle
                className="font-display text-lg text-foreground tracking-tight"
                style={{ lineHeight: "var(--font-heading-lh)" }}
              >
                New Task
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-2">
              <div className="space-y-1.5">
                <Label
                  className="text-foreground"
                  style={{
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)",
                  }}
                >
                  Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  placeholder="What needs to be done?"
                  value={form.title}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  required
                  autoFocus
                  className="border-input input-glow"
                  data-ocid="task-title-input"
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
                  Description
                </Label>
                <Textarea
                  placeholder="Add details (optional)..."
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  rows={2}
                  className="resize-none border-input input-glow"
                />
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
                    Due Date
                  </Label>
                  <Input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, dueDate: e.target.value }))
                    }
                    className="border-input input-glow"
                    data-ocid="task-date-input"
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
                    Due Time
                  </Label>
                  <Input
                    type="time"
                    value={form.dueTime}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, dueTime: e.target.value }))
                    }
                    className="border-input input-glow"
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
                    Priority
                  </Label>
                  <Select
                    value={form.priority}
                    onValueChange={(v) =>
                      setForm((f) => ({ ...f, priority: v as TaskPriority }))
                    }
                  >
                    <SelectTrigger
                      className="border-input input-glow"
                      data-ocid="task-priority-select"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(["High", "Medium", "Low"] as TaskPriority[]).map(
                        (p) => (
                          <SelectItem key={p} value={p}>
                            {p}
                          </SelectItem>
                        ),
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    Category
                  </Label>
                  <Select
                    value={form.category}
                    onValueChange={(v) =>
                      setForm((f) => ({ ...f, category: v as TaskCategory }))
                    }
                  >
                    <SelectTrigger
                      className="border-input input-glow"
                      data-ocid="task-category-select"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(
                        [
                          "Work",
                          "Health",
                          "Personal",
                          "Study",
                        ] as TaskCategory[]
                      ).map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <Button
                  type="button"
                  variant="ghost"
                  className="btn-ghost text-muted-foreground hover:text-foreground"
                  onClick={() => handleOpenChange(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting || !form.title.trim()}
                  className="btn-primary border-0"
                  data-ocid="task-submit-btn"
                >
                  {isSubmitting ? "Creating…" : "Create Task"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Expanding search bar */}
        <div className="search-bar-wrap relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search tasks by title or description…"
            className="pl-9 bg-card border-input input-glow w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="task-search-input"
          />
        </div>

        {/* Animated tab indicator */}
        <FilterTabs tabs={TABS} active={tab} onChange={setTab} />
      </div>

      {/* Task List */}
      {visible.length === 0 ? (
        <EmptyState tab={tab} onSuggestion={handleSuggestion} />
      ) : (
        <div
          ref={listRef}
          className="space-y-2 scroll-reveal-container"
          data-ocid="task-list"
        >
          {visible.map((task, idx) => (
            <TaskCard
              key={task.id}
              task={task}
              index={idx}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
