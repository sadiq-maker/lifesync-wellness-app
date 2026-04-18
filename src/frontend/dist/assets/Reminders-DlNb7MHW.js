import { e as createLucideIcon, g as useReminders, f as useTasks, r as reactExports, F as startPolling, G as stopPolling, j as jsxRuntimeExports, D as Dialog, t as DialogTrigger, B as Button, l as Bell, v as DialogContent, w as DialogHeader, x as DialogTitle, p as AlarmClock, n as Clock, T as Trash2, H as acknowledgeAlert, q as ue, z as cn } from "./index-P1Wew9P3.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { L as Label } from "./label-pWEZe_Iu.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DNk7t1kY.js";
import { S as Switch } from "./switch-CHxlQg8k.js";
import { u as useScrollReveal } from "./useScrollReveal-13h9Ax53.js";
import { P as Plus } from "./plus-L6WAZLsw.js";
import "./index-ChJC45W_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
];
const Link2 = createLucideIcon("link-2", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
];
const Volume2 = createLucideIcon("volume-2", __iconNode$1);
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
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
];
const VolumeX = createLucideIcon("volume-x", __iconNode);
const RECURRENCE_COLORS = {
  Once: "bg-muted text-muted-foreground",
  Daily: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Weekly: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
};
function CountBadge({ count }) {
  const [key, setKey] = reactExports.useState(0);
  const prevCount = reactExports.useRef(count);
  reactExports.useEffect(() => {
    if (count !== prevCount.current) {
      setKey((k) => k + 1);
      prevCount.current = count;
    }
  }, [count]);
  if (count === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gradient badge-count-flash text-xs", children: count }, key);
}
function Reminders() {
  const {
    reminders,
    alarms,
    createReminder,
    deleteReminder,
    createAlarm,
    deleteAlarm,
    snoozeAlarm
  } = useReminders();
  const { tasks } = useTasks();
  const [reminderOpen, setReminderOpen] = reactExports.useState(false);
  const [alarmOpen, setAlarmOpen] = reactExports.useState(false);
  const [mounted, setMounted] = reactExports.useState(false);
  const [rForm, setRForm] = reactExports.useState({
    title: "",
    linkedTaskId: "",
    reminderTime: "08:00",
    recurrence: "Daily"
  });
  const [aForm, setAForm] = reactExports.useState({
    title: "",
    alarmTime: "07:00",
    soundEnabled: true
  });
  const remindersListRef = useScrollReveal();
  const alarmsListRef = useScrollReveal();
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  reactExports.useEffect(() => {
    startPolling(() => ({
      reminders: reminders.map((r) => ({
        id: r.id,
        title: r.title,
        reminderTime: r.reminderTime,
        isActive: r.isActive
      })),
      alarms: alarms.map((a) => ({
        id: a.id,
        title: a.title,
        alarmTime: a.alarmTime,
        isActive: a.isActive,
        snoozedUntil: a.snoozedUntil
      })),
      medicines: [],
      appointments: [],
      tasks: tasks.map((t) => ({
        id: t.id,
        title: t.title,
        dueDate: t.dueDate,
        dueTime: t.dueTime,
        status: t.status
      }))
    }));
    return () => stopPolling();
  }, [reminders, alarms, tasks]);
  const handleCreateReminder = (e) => {
    var _a;
    e.preventDefault();
    createReminder({
      ...rForm,
      linkedTaskId: ((_a = rForm.linkedTaskId) == null ? void 0 : _a.trim()) || void 0
    });
    ue.success("Reminder added!");
    setReminderOpen(false);
    setRForm({
      title: "",
      linkedTaskId: "",
      reminderTime: "08:00",
      recurrence: "Daily"
    });
  };
  const handleCreateAlarm = (e) => {
    e.preventDefault();
    createAlarm(aForm);
    ue.success("Alarm set!");
    setAlarmOpen(false);
    setAForm({ title: "", alarmTime: "07:00", soundEnabled: true });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-6",
      style: { opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" },
      "data-ocid": "reminders-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "font-display text-2xl font-bold text-foreground tracking-tight",
                style: { lineHeight: "var(--font-heading-lh)" },
                children: "Reminders & Alarms"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
              reminders.length,
              " active reminder",
              reminders.length !== 1 ? "s" : "",
              ", ",
              alarms.length,
              " alarm",
              alarms.length !== 1 ? "s" : "",
              " set"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open: reminderOpen, onOpenChange: setReminderOpen, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-1.5 border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-900/20 btn-primary",
                  "data-ocid": "add-reminder-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-3.5 h-3.5" }),
                    "Add Reminder"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm bg-card border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  DialogTitle,
                  {
                    className: "flex items-center gap-2 text-foreground tracking-tight",
                    style: { lineHeight: "var(--font-heading-lh)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-amber-500" }),
                      "New Reminder"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCreateReminder, className: "space-y-4 mt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        className: "text-foreground",
                        style: {
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)"
                        },
                        children: "Title *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: rForm.title,
                        onChange: (e) => setRForm((f) => ({ ...f, title: e.target.value })),
                        placeholder: "Morning meditation...",
                        required: true,
                        className: "border-input input-glow",
                        "data-ocid": "reminder-title-input"
                      }
                    )
                  ] }),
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
                          "Linked Task",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          value: rForm.linkedTaskId ?? "",
                          onChange: (e) => setRForm((f) => ({
                            ...f,
                            linkedTaskId: e.target.value
                          })),
                          placeholder: "Morning routine prep",
                          className: "pl-9 border-input input-glow",
                          "data-ocid": "reminder-task-input"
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
                          children: "Time"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          type: "time",
                          value: rForm.reminderTime,
                          onChange: (e) => setRForm((f) => ({
                            ...f,
                            reminderTime: e.target.value
                          })),
                          className: "border-input input-glow",
                          "data-ocid": "reminder-time-input"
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
                          children: "Recurrence"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Select,
                        {
                          value: rForm.recurrence,
                          onValueChange: (v) => setRForm((f) => ({
                            ...f,
                            recurrence: v
                          })),
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "border-input input-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ["Once", "Daily", "Weekly"].map(
                              (r) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: r, children: r }, r)
                            ) })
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
                        size: "sm",
                        className: "btn-ghost text-muted-foreground",
                        onClick: () => setReminderOpen(false),
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "submit",
                        size: "sm",
                        className: "btn-primary border-0",
                        "data-ocid": "reminder-submit-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5 mr-1" }),
                          "Add Reminder"
                        ]
                      }
                    )
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open: alarmOpen, onOpenChange: setAlarmOpen, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: "gap-1.5 btn-primary border-0",
                  "data-ocid": "add-alarm-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "w-3.5 h-3.5" }),
                    "Add Alarm"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm bg-card border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  DialogTitle,
                  {
                    className: "flex items-center gap-2 text-foreground tracking-tight",
                    style: { lineHeight: "var(--font-heading-lh)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "w-4 h-4 text-rose-500" }),
                      "New Alarm"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCreateAlarm, className: "space-y-4 mt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        className: "text-foreground",
                        style: {
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)"
                        },
                        children: "Title *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: aForm.title,
                        onChange: (e) => setAForm((f) => ({ ...f, title: e.target.value })),
                        placeholder: "Wake up...",
                        required: true,
                        className: "border-input input-glow",
                        "data-ocid": "alarm-title-input"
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
                        children: "Alarm Time"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "time",
                        value: aForm.alarmTime,
                        onChange: (e) => setAForm((f) => ({ ...f, alarmTime: e.target.value })),
                        className: "border-input input-glow",
                        "data-ocid": "alarm-time-input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg border border-border px-4 py-3 bg-muted/40", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      aForm.soundEnabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "w-4 h-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { className: "w-4 h-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "a-sound",
                          className: "cursor-pointer text-foreground",
                          style: {
                            fontSize: "var(--font-label-size)",
                            fontWeight: "var(--font-label-weight)"
                          },
                          children: "Sound enabled"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Switch,
                      {
                        id: "a-sound",
                        checked: aForm.soundEnabled,
                        onCheckedChange: (v) => setAForm((f) => ({ ...f, soundEnabled: v })),
                        className: "transition-all duration-200",
                        "data-ocid": "alarm-sound-toggle"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        className: "btn-ghost text-muted-foreground",
                        onClick: () => setAlarmOpen(false),
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "submit",
                        size: "sm",
                        className: "btn-primary border-0",
                        "data-ocid": "alarm-submit-btn",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "w-3.5 h-3.5 mr-1" }),
                          "Set Alarm"
                        ]
                      }
                    )
                  ] })
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "reminders-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-xl border border-border card-hover",
              style: { boxShadow: "var(--shadow-card)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-gradient flex items-center justify-between p-5 pb-3 border-b border-border rounded-t-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-amber-500" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-sm font-semibold text-foreground tracking-tight",
                      style: { lineHeight: "var(--font-heading-lh)" },
                      children: "Reminders"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CountBadge, { count: reminders.length })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    ref: remindersListRef,
                    className: "p-3 space-y-2 scroll-reveal-container",
                    children: reminders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "py-10 text-center modal-scale-in",
                        "data-ocid": "reminders-empty",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-6 h-6 text-amber-300 float-idle" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No reminders yet" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Add a reminder to stay on track" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              variant: "ghost",
                              size: "sm",
                              className: "mt-3 gap-1.5 border border-amber-200 dark:border-amber-700 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 btn-ghost",
                              onClick: () => setReminderOpen(true),
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                                "Add Reminder"
                              ]
                            }
                          )
                        ]
                      }
                    ) : reminders.map((r, idx) => {
                      const dirClass = idx % 2 === 0 ? "slide-left" : "slide-right";
                      const delayClass = `reveal-delay-${idx % 6 + 1}`;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: cn(
                            "reveal-on-scroll card-tilt reminder-card-anim",
                            dirClass,
                            delayClass
                          ),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 border border-border card-hover stagger-item",
                              style: {
                                "--stagger-delay": `${idx * 60}ms`,
                                borderLeft: "3px solid oklch(var(--accent))"
                              },
                              "data-ocid": `reminder-item-${r.id}`,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/30 shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-3.5 h-3.5 text-amber-500" }) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: r.title }),
                                  r.linkedTaskId && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate flex items-center gap-1 mt-0.5", children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-3 h-3 shrink-0" }),
                                    r.linkedTaskId
                                  ] }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1.5 flex-wrap", children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-muted-foreground", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                                      r.reminderTime
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "span",
                                      {
                                        className: `inline-flex items-center text-xs px-1.5 py-0.5 rounded-full font-medium ${RECURRENCE_COLORS[r.recurrence]}`,
                                        children: r.recurrence
                                      }
                                    )
                                  ] })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Button,
                                  {
                                    variant: "ghost",
                                    size: "icon",
                                    className: "h-7 w-7 text-muted-foreground/50 hover:text-rose-500 shrink-0 hover:scale-110 transition-transform duration-150",
                                    onClick: () => {
                                      acknowledgeAlert(
                                        `reminder-${r.id}-${r.reminderTime}`
                                      );
                                      deleteReminder(r.id);
                                      ue.success("Reminder deleted");
                                    },
                                    "aria-label": "Delete reminder",
                                    "data-ocid": `reminder-delete-${r.id}`,
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                                  }
                                )
                              ]
                            }
                          )
                        },
                        r.id
                      );
                    })
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "alarms-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-xl border border-border card-hover",
              style: { boxShadow: "var(--shadow-card)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-gradient flex items-center justify-between p-5 pb-3 border-b border-border rounded-t-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 rounded-lg bg-rose-100 dark:bg-rose-900/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "w-4 h-4 text-rose-500" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-sm font-semibold text-foreground tracking-tight",
                      style: { lineHeight: "var(--font-heading-lh)" },
                      children: "Alarms"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CountBadge, { count: alarms.length })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    ref: alarmsListRef,
                    className: "p-3 space-y-2 scroll-reveal-container",
                    children: alarms.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "py-10 text-center modal-scale-in",
                        "data-ocid": "alarms-empty",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "w-6 h-6 text-rose-300 float-idle" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No alarms set" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Set an alarm for important moments" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              size: "sm",
                              className: "mt-3 gap-1.5 btn-primary border-0",
                              onClick: () => setAlarmOpen(true),
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                                "Set Alarm"
                              ]
                            }
                          )
                        ]
                      }
                    ) : alarms.map((a, idx) => {
                      const dirClass = idx % 2 === 0 ? "slide-left" : "slide-right";
                      const delayClass = `reveal-delay-${idx % 6 + 1}`;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: cn(
                            "reveal-on-scroll card-tilt reminder-card-anim",
                            dirClass,
                            delayClass
                          ),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 border border-border card-hover stagger-item",
                              style: {
                                "--stagger-delay": `${idx * 60}ms`,
                                borderLeft: "3px solid oklch(var(--destructive))"
                              },
                              "data-ocid": `alarm-item-${a.id}`,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-1.5 rounded-lg bg-rose-100 dark:bg-rose-900/30 shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlarmClock, { className: "w-3.5 h-3.5 text-rose-500" }) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: a.title }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1.5 flex-wrap", children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-muted-foreground", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                                      a.alarmTime
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                      "span",
                                      {
                                        className: `inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full font-medium transition-all duration-200 ${a.soundEnabled ? "bg-primary/10 text-primary dark:bg-primary/20" : "bg-muted text-muted-foreground"}`,
                                        children: [
                                          a.soundEnabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { className: "w-3 h-3" }),
                                          a.soundEnabled ? "Sound on" : "Silent"
                                        ]
                                      }
                                    ),
                                    a.snoozedUntil && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full font-medium bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3 h-3" }),
                                      "Until ",
                                      a.snoozedUntil
                                    ] })
                                  ] })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-0.5 shrink-0", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Button,
                                    {
                                      variant: "ghost",
                                      size: "icon",
                                      className: "h-7 w-7 text-muted-foreground/50 hover:text-orange-500 hover:scale-110 transition-transform duration-150",
                                      onClick: () => {
                                        acknowledgeAlert(
                                          `reminder-${a.id}-${a.alarmTime}`
                                        );
                                        snoozeAlarm(a.id);
                                        ue.success("Alarm snoozed for 5 minutes");
                                      },
                                      "aria-label": "Snooze alarm 5 minutes",
                                      "data-ocid": `alarm-snooze-${a.id}`,
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-3.5 h-3.5" })
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Button,
                                    {
                                      variant: "ghost",
                                      size: "icon",
                                      className: "h-7 w-7 text-muted-foreground/50 hover:text-rose-500 hover:scale-110 transition-transform duration-150",
                                      onClick: () => {
                                        acknowledgeAlert(
                                          `reminder-${a.id}-${a.alarmTime}`
                                        );
                                        deleteAlarm(a.id);
                                        ue.success("Alarm deleted");
                                      },
                                      "aria-label": "Delete alarm",
                                      "data-ocid": `alarm-delete-${a.id}`,
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                                    }
                                  )
                                ] })
                              ]
                            }
                          )
                        },
                        a.id
                      );
                    })
                  }
                )
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground bg-muted/40 rounded-lg px-4 py-2.5 border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 shrink-0 text-primary/50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Alert triggers are checked every minute. Keep this page open to receive real-time alerts." })
        ] })
      ]
    }
  );
}
export {
  Reminders as default
};
