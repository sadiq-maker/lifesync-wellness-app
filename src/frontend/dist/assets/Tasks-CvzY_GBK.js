import { e as createLucideIcon, f as useTasks, c as useActor, r as reactExports, j as jsxRuntimeExports, D as Dialog, t as DialogTrigger, B as Button, v as DialogContent, w as DialogHeader, x as DialogTitle, y as inputToCreateTaskRequest, q as ue, z as cn, T as Trash2, E as ClipboardList, d as createActor } from "./index-P1Wew9P3.js";
import { B as Badge } from "./badge-_QFlLF7t.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { L as Label } from "./label-pWEZe_Iu.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DNk7t1kY.js";
import { T as Textarea } from "./textarea-CyBIPAlJ.js";
import { u as useScrollReveal } from "./useScrollReveal-13h9Ax53.js";
import { P as Plus } from "./plus-L6WAZLsw.js";
import { S as Search } from "./search-C7gNjkp0.js";
import { C as CircleCheck } from "./circle-check-DBPucuwE.js";
import "./index-ChJC45W_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8", key: "bce9hv" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m16 20 2 2 4-4", key: "13tcca" }]
];
const CalendarCheck2 = createLucideIcon("calendar-check-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
const PRIORITY_CONFIG = {
  High: {
    label: "High",
    badgeClass: "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800"
  },
  Medium: {
    label: "Medium",
    badgeClass: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800"
  },
  Low: {
    label: "Low",
    badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800"
  }
};
const CATEGORY_CONFIG = {
  Work: {
    className: "bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-900/30 dark:text-teal-400 dark:border-teal-800"
  },
  Health: {
    className: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800"
  },
  Personal: {
    className: "bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-900/30 dark:text-violet-400 dark:border-violet-800"
  },
  Study: {
    className: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800"
  }
};
const TASK_SUGGESTIONS = [
  { title: "Morning workout", category: "Health", priority: "Medium" },
  { title: "Drink 8 glasses of water", category: "Health", priority: "Low" },
  { title: "Read for 30 minutes", category: "Study", priority: "Low" },
  {
    title: "Plan tomorrow's schedule",
    category: "Personal",
    priority: "Medium"
  }
];
const DEFAULT_FORM = {
  title: "",
  description: "",
  dueDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
  dueTime: "09:00",
  priority: "Medium",
  category: "Personal"
};
function filterTasks(tasks, tab, search) {
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  let filtered;
  switch (tab) {
    case "today":
      filtered = tasks.filter((t) => t.dueDate === today);
      break;
    case "upcoming":
      filtered = tasks.filter(
        (t) => t.dueDate > today && t.status === "Pending"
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
      (t) => t.title.toLowerCase().includes(q) || (t.description ?? "").toLowerCase().includes(q)
    );
  }
  return filtered;
}
function EmptyState({
  tab,
  onSuggestion
}) {
  const isAll = tab === "all";
  const icons = {
    all: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-10 h-10 text-primary/30 dark:text-primary/20 float-idle" }),
    today: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck2, { className: "w-10 h-10 text-primary/30 dark:text-primary/20 float-idle" }),
    upcoming: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck2, { className: "w-10 h-10 text-primary/30 dark:text-primary/20 float-idle" }),
    completed: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-primary/30 dark:text-primary/20 float-idle" })
  };
  const titles = {
    all: "You're all clear — no tasks yet",
    today: "Nothing due today",
    upcoming: "No upcoming tasks",
    completed: "Nothing completed yet"
  };
  const messages = {
    all: "Start building great habits. Try one of these to get going:",
    today: "Enjoy your day — or add something to focus on",
    upcoming: "Plan ahead by adding tasks with future due dates",
    completed: "Mark tasks as done and they'll appear here"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-xl py-12 text-center space-y-3 border border-border modal-scale-in",
      style: { boxShadow: "var(--shadow-card)" },
      "data-ocid": "tasks-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-2", children: icons[tab] ?? icons.all }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-semibold text-foreground fade-in",
            style: { animationDelay: "150ms", animationFillMode: "both" },
            children: titles[tab] ?? titles.all
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-sm text-muted-foreground max-w-xs mx-auto fade-in",
            style: { animationDelay: "260ms", animationFillMode: "both" },
            children: messages[tab] ?? messages.all
          }
        ),
        isAll && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "pt-3 flex flex-wrap justify-center gap-2 px-6 fade-in",
            style: { animationDelay: "360ms", animationFillMode: "both" },
            children: [
              TASK_SUGGESTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => onSuggestion(s),
                  "data-ocid": `suggestion-chip-${s.title.toLowerCase().replace(/\s+/g, "-")}`,
                  className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium hover:bg-primary/10 hover:border-primary/50 transition-colors duration-200",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3" }),
                    s.title
                  ]
                },
                s.title
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "w-full text-[11px] text-muted-foreground mt-1", children: "Click any suggestion to pre-fill the task form" })
            ]
          }
        )
      ]
    }
  );
}
function FilterTabs({
  tabs,
  active,
  onChange
}) {
  const containerRef = reactExports.useRef(null);
  const [indicatorStyle, setIndicatorStyle] = reactExports.useState({ left: 0, width: 0 });
  reactExports.useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const activeBtn = container.querySelector(
      `[data-tab="${active}"]`
    );
    if (!activeBtn) return;
    setIndicatorStyle({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth
    });
  }, [active]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: containerRef,
      className: "relative flex gap-1 bg-card rounded-lg p-1 border border-border",
      style: { boxShadow: "var(--shadow-card)" },
      "data-ocid": "task-filter-tabs",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "tab-indicator",
            style: { left: indicatorStyle.left, width: indicatorStyle.width },
            "aria-hidden": "true"
          }
        ),
        tabs.map(({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-tab": value,
            onClick: () => onChange(value),
            "data-ocid": `tab-${value}`,
            className: cn(
              "relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 z-10",
              active === value ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted"
            ),
            children: label
          },
          value
        ))
      ]
    }
  );
}
function TaskCard({
  task,
  index,
  onComplete,
  onDelete
}) {
  const priority = PRIORITY_CONFIG[task.priority];
  const category = CATEGORY_CONFIG[task.category];
  const isDone = task.status === "Completed";
  const wrapRef = reactExports.useRef(null);
  const handleComplete = () => {
    if (isDone) return;
    const el = wrapRef.current;
    if (el) {
      el.style.maxHeight = `${el.offsetHeight}px`;
      el.classList.add("task-completing");
      const onAnimEnd = () => {
        el.removeEventListener("animationend", onAnimEnd);
        el.classList.remove("task-completing");
        el.classList.add("task-collapsing");
        el.style.maxHeight = "0px";
      };
      el.addEventListener("animationend", onAnimEnd);
    }
    setTimeout(() => {
      onComplete(task.id);
      ue.success("Task completed! 🎉");
    }, 420);
  };
  const handleDelete = () => {
    ue("Delete this task?", {
      description: `"${task.title}" will be permanently removed.`,
      action: {
        label: "Delete",
        onClick: () => {
          onDelete(task.id);
          ue.success("Task deleted");
        }
      },
      cancel: { label: "Cancel", onClick: () => {
      } }
    });
  };
  const delayClass = `reveal-delay-${index % 6 + 1}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref: wrapRef,
      className: cn(
        "reveal-on-scroll roll-in card-tilt",
        delayClass,
        isDone && "opacity-60"
      ),
      style: { "--stagger-delay": `${index * 60}ms` },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "bg-card rounded-xl border border-border card-hover stagger-item"
          ),
          style: {
            "--stagger-delay": `${index * 60}ms`,
            boxShadow: "var(--shadow-card)"
          },
          "data-ocid": `task-card-${task.id}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleComplete,
                disabled: isDone,
                className: cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-transform duration-150 hover:scale-110",
                  isDone ? "bg-emerald-400 border-emerald-400" : "border-primary/40 hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                ),
                "aria-label": isDone ? "Completed" : "Mark complete",
                "data-ocid": `task-complete-${task.id}`,
                children: isDone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "svg",
                  {
                    "aria-hidden": "true",
                    className: "w-3 h-3 text-white",
                    viewBox: "0 0 12 12",
                    fill: "none",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M2 6l3 3 5-5",
                        stroke: "currentColor",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    )
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: cn(
                      "font-medium text-sm text-foreground",
                      isDone && "line-through text-muted-foreground"
                    ),
                    children: task.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn(
                      "text-xs font-medium px-1.5 border badge-gradient",
                      priority.badgeClass
                    ),
                    children: priority.label
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: cn(
                      "text-xs font-medium px-1.5 border",
                      category.className
                    ),
                    children: task.category
                  }
                )
              ] }),
              task.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: task.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1 tabular-nums", children: [
                task.dueDate,
                " · ",
                task.dueTime
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "shrink-0 h-8 w-8 text-muted-foreground/50 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:scale-110 transition-transform duration-150",
                onClick: handleDelete,
                "aria-label": "Delete task",
                "data-ocid": `task-delete-${task.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            )
          ] })
        }
      )
    }
  );
}
function Tasks() {
  const {
    tasks,
    createTask,
    completeTask: storeCompleteTask,
    deleteTask: storeDeleteTask
  } = useTasks();
  const { actor } = useActor(createActor);
  const [tab, setTab] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const [open, setOpen] = reactExports.useState(false);
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState(DEFAULT_FORM);
  const [mounted, setMounted] = reactExports.useState(false);
  const listRef = useScrollReveal();
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  const visible = filterTasks(tasks, tab, search);
  const pendingCount = tasks.filter((t) => t.status === "Pending").length;
  const todayCount = tasks.filter(
    (t) => t.dueDate === (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
  ).length;
  const TABS = [
    { value: "all", label: `All (${tasks.length})` },
    { value: "today", label: "Today" },
    { value: "upcoming", label: "Upcoming" },
    { value: "completed", label: "Done" }
  ];
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setIsSubmitting(true);
    try {
      if (actor) {
        const created = await actor.createTask(inputToCreateTaskRequest(form));
        createTask(form, created.id.toString());
      } else {
        createTask(form);
      }
      ue.success("Task created!", {
        description: `"${form.title}" has been added.`
      });
      setOpen(false);
      setForm(DEFAULT_FORM);
    } catch {
      ue.error("Failed to create task. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleComplete = async (id) => {
    storeCompleteTask(id);
    if (actor) {
      try {
        await actor.completeTask(BigInt(id));
      } catch {
      }
    }
  };
  const handleDelete = async (id) => {
    storeDeleteTask(id);
    if (actor) {
      try {
        await actor.deleteTask(BigInt(id));
      } catch {
      }
    }
  };
  const handleOpenChange = (val) => {
    if (!isSubmitting) {
      setOpen(val);
      if (!val) setForm(DEFAULT_FORM);
    }
  };
  const handleSuggestion = (s) => {
    setForm((f) => ({
      ...f,
      title: s.title,
      category: s.category,
      priority: s.priority
    }));
    setOpen(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 max-w-4xl mx-auto space-y-5",
      style: { opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" },
      "data-ocid": "tasks-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "font-display text-2xl font-bold text-foreground tracking-tight",
                style: { lineHeight: "var(--font-heading-lh)" },
                children: "Task Manager"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
              pendingCount,
              " pending · ",
              todayCount,
              " due today"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: handleOpenChange, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "gap-2 shrink-0 btn-primary border-0",
                "data-ocid": "add-task-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Add Task" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Add" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md bg-card border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                DialogTitle,
                {
                  className: "font-display text-lg text-foreground tracking-tight",
                  style: { lineHeight: "var(--font-heading-lh)" },
                  children: "New Task"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCreate, className: "space-y-4 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      className: "text-foreground",
                      style: {
                        fontSize: "var(--font-label-size)",
                        fontWeight: "var(--font-label-weight)"
                      },
                      children: [
                        "Title ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: "What needs to be done?",
                      value: form.title,
                      onChange: (e) => setForm((f) => ({ ...f, title: e.target.value })),
                      required: true,
                      autoFocus: true,
                      className: "border-input input-glow",
                      "data-ocid": "task-title-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      className: "text-foreground",
                      style: {
                        fontSize: "var(--font-label-size)",
                        fontWeight: "var(--font-label-weight)"
                      },
                      children: "Description"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      placeholder: "Add details (optional)...",
                      value: form.description,
                      onChange: (e) => setForm((f) => ({ ...f, description: e.target.value })),
                      rows: 2,
                      className: "resize-none border-input input-glow"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        className: "text-foreground",
                        style: {
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)"
                        },
                        children: "Due Date"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "date",
                        value: form.dueDate,
                        onChange: (e) => setForm((f) => ({ ...f, dueDate: e.target.value })),
                        className: "border-input input-glow",
                        "data-ocid": "task-date-input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        className: "text-foreground",
                        style: {
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)"
                        },
                        children: "Due Time"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "time",
                        value: form.dueTime,
                        onChange: (e) => setForm((f) => ({ ...f, dueTime: e.target.value })),
                        className: "border-input input-glow"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        className: "text-foreground",
                        style: {
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)"
                        },
                        children: "Priority"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Select,
                      {
                        value: form.priority,
                        onValueChange: (v) => setForm((f) => ({ ...f, priority: v })),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            SelectTrigger,
                            {
                              className: "border-input input-glow",
                              "data-ocid": "task-priority-select",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ["High", "Medium", "Low"].map(
                            (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p, children: p }, p)
                          ) })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        className: "text-foreground",
                        style: {
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)"
                        },
                        children: "Category"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Select,
                      {
                        value: form.category,
                        onValueChange: (v) => setForm((f) => ({ ...f, category: v })),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            SelectTrigger,
                            {
                              className: "border-input input-glow",
                              "data-ocid": "task-category-select",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: [
                            "Work",
                            "Health",
                            "Personal",
                            "Study"
                          ].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      className: "btn-ghost text-muted-foreground hover:text-foreground",
                      onClick: () => handleOpenChange(false),
                      disabled: isSubmitting,
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      disabled: isSubmitting || !form.title.trim(),
                      className: "btn-primary border-0",
                      "data-ocid": "task-submit-btn",
                      children: isSubmitting ? "Creating…" : "Create Task"
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "search-bar-wrap relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search tasks by title or description…",
                className: "pl-9 bg-card border-input input-glow w-full",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                "data-ocid": "task-search-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FilterTabs, { tabs: TABS, active: tab, onChange: setTab })
        ] }),
        visible.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { tab, onSuggestion: handleSuggestion }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: listRef,
            className: "space-y-2 scroll-reveal-container",
            "data-ocid": "task-list",
            children: visible.map((task, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              TaskCard,
              {
                task,
                index: idx,
                onComplete: handleComplete,
                onDelete: handleDelete
              },
              task.id
            ))
          }
        )
      ]
    }
  );
}
export {
  Tasks as default
};
