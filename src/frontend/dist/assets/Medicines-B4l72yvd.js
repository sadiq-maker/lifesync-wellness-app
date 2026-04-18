import { I as useMedicines, r as reactExports, j as jsxRuntimeExports, z as cn, D as Dialog, t as DialogTrigger, B as Button, v as DialogContent, w as DialogHeader, x as DialogTitle, P as Pill, T as Trash2, q as ue, n as Clock, J as Check, H as acknowledgeAlert, X } from "./index-P1Wew9P3.js";
import { B as Badge } from "./badge-_QFlLF7t.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { L as Label } from "./label-pWEZe_Iu.js";
import { T as Textarea } from "./textarea-CyBIPAlJ.js";
import { u as useScrollReveal, a as useCountUp } from "./useScrollReveal-13h9Ax53.js";
import { P as Plus } from "./plus-L6WAZLsw.js";
const DELAY_CLASSES = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
  "reveal-delay-5",
  "reveal-delay-6"
];
function Medicines() {
  const {
    medicines,
    createMedicine,
    deleteMedicine,
    logDose,
    getMissedDoseCount,
    getTodayDoseLogs
  } = useMedicines();
  const [open, setOpen] = reactExports.useState(false);
  const [mounted, setMounted] = reactExports.useState(false);
  const [timesText, setTimesText] = reactExports.useState("08:00");
  const [form, setForm] = reactExports.useState({
    name: "",
    dosage: "",
    timesPerDay: 1,
    startDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3).toISOString().split("T")[0],
    notes: ""
  });
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const todayLogs = getTodayDoseLogs();
  const missedCount = getMissedDoseCount();
  const cardsRef = useScrollReveal();
  const missedRef = useCountUp(missedCount, 800, mounted && missedCount > 0);
  const handleCreate = (e) => {
    e.preventDefault();
    const times = timesText.split(",").map((t) => t.trim()).filter(Boolean);
    createMedicine({ ...form, times, timesPerDay: times.length });
    ue.success(`${form.name} added!`);
    setOpen(false);
    setForm({
      name: "",
      dosage: "",
      timesPerDay: 1,
      startDate: today,
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3).toISOString().split("T")[0],
      notes: ""
    });
    setTimesText("08:00");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-5",
      style: { opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" },
      "data-ocid": "medicines-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "font-display text-2xl font-bold text-foreground tracking-tight",
                style: { lineHeight: "var(--font-heading-lh)" },
                children: "Medicine Reminders"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                medicines.length,
                " medicines tracked"
              ] }),
              missedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "destructive",
                  className: cn("text-xs", missedCount > 0 && "pulse-dot"),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { ref: missedRef, children: missedCount }),
                    " missed doses"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "gap-2 btn-primary border-0",
                "data-ocid": "add-medicine-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                  "Add Medicine"
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md bg-card border-border modal-scale-in shadow-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-foreground font-display tracking-tight", children: "Add Medicine" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCreate, className: "space-y-4 mt-2", children: [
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
                        children: "Medicine Name"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: form.name,
                        onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                        placeholder: "Vitamin D3",
                        required: true,
                        className: "border-border input-glow",
                        "data-ocid": "medicine-name-input"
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
                        children: "Dosage"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: form.dosage,
                        onChange: (e) => setForm((f) => ({ ...f, dosage: e.target.value })),
                        placeholder: "500mg",
                        required: true,
                        className: "border-border input-glow"
                      }
                    )
                  ] })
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
                      children: "Times (comma-separated, e.g. 08:00, 20:00)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: timesText,
                      onChange: (e) => setTimesText(e.target.value),
                      placeholder: "08:00, 20:00",
                      className: "border-border input-glow",
                      "data-ocid": "medicine-times-input"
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
                        children: "Start Date"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "date",
                        value: form.startDate,
                        onChange: (e) => setForm((f) => ({ ...f, startDate: e.target.value })),
                        className: "border-border input-glow"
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
                        children: "End Date"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "date",
                        value: form.endDate,
                        onChange: (e) => setForm((f) => ({ ...f, endDate: e.target.value })),
                        className: "border-border input-glow"
                      }
                    )
                  ] })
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
                      children: "Notes"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      value: form.notes,
                      onChange: (e) => setForm((f) => ({ ...f, notes: e.target.value })),
                      placeholder: "Take with food...",
                      rows: 2,
                      className: "border-border input-glow"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      className: "text-muted-foreground",
                      onClick: () => setOpen(false),
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      className: "btn-primary border-0",
                      "data-ocid": "medicine-submit-btn",
                      children: "Add Medicine"
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: cardsRef,
            className: "space-y-3 scroll-reveal-container",
            children: medicines.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card rounded-xl py-12 text-center border border-border shadow-card modal-scale-in",
                "data-ocid": "medicines-empty-state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 float-idle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { className: "w-7 h-7 text-primary/50" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "No medicines added yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Track your daily medicines and doses" })
                ]
              }
            ) : medicines.map((med, idx) => {
              const medTodayLogs = todayLogs.filter(
                (l) => l.medicineId === med.id
              );
              const delayClass = DELAY_CLASSES[idx % DELAY_CLASSES.length];
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: cn(
                    "reveal-on-scroll roll-in",
                    delayClass,
                    "bg-card rounded-xl p-4 border-l-4 border-l-accent border border-border shadow-card card-hover"
                  ),
                  "data-ocid": `medicine-card-${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10 text-primary shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { className: "w-4 h-4" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "p",
                              {
                                className: "font-semibold text-foreground",
                                style: {
                                  fontSize: "var(--font-label-size)",
                                  fontWeight: "var(--font-label-weight)"
                                },
                                children: med.name
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gradient text-xs", children: "Active" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                            med.dosage,
                            " — ",
                            med.timesPerDay,
                            "x daily"
                          ] }),
                          med.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: med.notes })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          variant: "ghost",
                          size: "icon",
                          className: "h-8 w-8 text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 shrink-0 hover:scale-110 transition-transform duration-150",
                          onClick: () => {
                            deleteMedicine(med.id);
                            ue.success("Medicine removed");
                          },
                          "aria-label": "Delete",
                          "data-ocid": `medicine-delete-${med.id}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: med.times.map((time, ti) => {
                      const log = medTodayLogs.find(
                        (l) => l.scheduledTime === time
                      );
                      const status = (log == null ? void 0 : log.status) ?? "pending";
                      const doseDelay = DELAY_CLASSES[ti % DELAY_CLASSES.length];
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: cn(
                            "reveal-on-scroll slide-right",
                            doseDelay,
                            "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200",
                            status === "taken" ? "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800" : status === "missed" ? "bg-destructive/10 text-destructive border-destructive/20" : "bg-secondary text-muted-foreground border-border"
                          ),
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: time }),
                            status === "pending" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 ml-1", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "hover:text-emerald-600 transition-colors duration-200 hover:scale-110",
                                  onClick: () => {
                                    acknowledgeAlert(`medicine-${med.id}-${time}`);
                                    logDose(med.id, time, "taken");
                                    ue.success("Dose taken!");
                                  },
                                  "aria-label": "Mark taken",
                                  "data-ocid": `dose-taken-${med.id}-${time}`,
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3" })
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "hover:text-destructive transition-colors duration-200 hover:scale-110",
                                  onClick: () => {
                                    acknowledgeAlert(`medicine-${med.id}-${time}`);
                                    logDose(med.id, time, "missed");
                                    ue.error("Dose marked missed");
                                  },
                                  "aria-label": "Mark missed",
                                  "data-ocid": `dose-missed-${med.id}-${time}`,
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                                }
                              )
                            ] }),
                            status !== "pending" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1", children: status === "taken" ? "✓" : "✗" })
                          ]
                        },
                        time
                      );
                    }) })
                  ]
                },
                med.id
              );
            })
          }
        )
      ]
    }
  );
}
export {
  Medicines as default
};
