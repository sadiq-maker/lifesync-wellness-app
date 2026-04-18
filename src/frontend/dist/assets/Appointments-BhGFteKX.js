import { e as createLucideIcon, K as useAppointments, r as reactExports, j as jsxRuntimeExports, D as Dialog, t as DialogTrigger, B as Button, v as DialogContent, w as DialogHeader, x as DialogTitle, z as cn, o as Calendar, q as ue, U as User, n as Clock, T as Trash2 } from "./index-P1Wew9P3.js";
import { B as Badge } from "./badge-_QFlLF7t.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { L as Label } from "./label-pWEZe_Iu.js";
import { T as Textarea } from "./textarea-CyBIPAlJ.js";
import { u as useScrollReveal } from "./useScrollReveal-13h9Ax53.js";
import { P as Plus } from "./plus-L6WAZLsw.js";
import { f as format } from "./format-Bqde3-or.js";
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
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode);
const DELAY_CLASSES = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
  "reveal-delay-5",
  "reveal-delay-6"
];
function AppointmentCard({
  apt,
  isPast,
  onDelete,
  idx
}) {
  const aptDate = /* @__PURE__ */ new Date(`${apt.date}T${apt.time}`);
  const now = /* @__PURE__ */ new Date();
  const hoursUntil = (aptDate.getTime() - now.getTime()) / 1e3 / 3600;
  const dueSoon = !isPast && hoursUntil > 0 && hoursUntil <= 24;
  const delayClass = DELAY_CLASSES[idx % DELAY_CLASSES.length];
  const slideClass = idx % 2 === 0 ? "slide-left" : "slide-right";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "reveal-on-scroll",
        slideClass,
        delayClass,
        "bg-card rounded-xl p-4 border shadow-card card-hover overflow-hidden relative",
        isPast ? "border-border opacity-60" : dueSoon ? "border-accent/50 due-soon-pulse" : "border-border"
      ),
      "data-ocid": `appointment-card-${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "absolute top-0 left-0 right-0 h-1 rounded-t-xl",
              isPast ? "bg-muted" : dueSoon ? "bg-accent animate-pulse" : "bg-accent"
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "p-2 rounded-lg shrink-0 mt-0.5",
                  isPast ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary"
                ),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-semibold text-foreground",
                  style: {
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)"
                  },
                  children: apt.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1 mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3 h-3" }),
                  apt.contactName
                ] }),
                apt.location && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground truncate max-w-[160px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 shrink-0" }),
                  apt.location
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-sm font-medium text-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-accent" }),
                  format(aptDate, "MMM d, yyyy"),
                  " at",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: apt.time })
                ] })
              ] }),
              apt.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-1", children: apt.notes })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            apt.reminderSet && !isPast && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs hidden sm:flex bg-accent/20 text-accent-foreground dark:bg-accent/20 dark:text-accent border border-accent/30", children: "🔔 30 min" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-8 w-8 text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 hover:scale-110 transition-transform duration-150",
                onClick: () => {
                  onDelete(apt.id);
                  ue.success("Appointment removed");
                },
                "aria-label": "Delete",
                "data-ocid": `apt-delete-${apt.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function Appointments() {
  const { createAppointment, deleteAppointment, getUpcoming, getPast } = useAppointments();
  const [open, setOpen] = reactExports.useState(false);
  const [mounted, setMounted] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    title: "",
    contactName: "",
    location: "",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    time: "10:00",
    notes: ""
  });
  const [activeTab, setActiveTab] = reactExports.useState("upcoming");
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  const upcoming = getUpcoming();
  const past = getPast();
  const upcomingRef = useScrollReveal();
  const pastRef = useScrollReveal();
  const handleCreate = (e) => {
    e.preventDefault();
    createAppointment(form);
    ue.success("Appointment scheduled! Reminder set for 30 min before.");
    setOpen(false);
    setForm({
      title: "",
      contactName: "",
      location: "",
      date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      time: "10:00",
      notes: ""
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-5",
      style: { opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" },
      "data-ocid": "appointments-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "font-display text-2xl font-bold text-foreground tracking-tight",
                style: { lineHeight: "var(--font-heading-lh)" },
                children: "Appointments"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
              upcoming.length,
              " upcoming"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "gap-2 btn-primary border-0",
                "data-ocid": "add-appointment-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                  "Schedule"
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md bg-card border-border modal-scale-in shadow-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-foreground font-display tracking-tight", children: "New Appointment" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCreate, className: "space-y-4 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      className: "text-foreground",
                      style: {
                        fontSize: "var(--font-label-size)",
                        fontWeight: "var(--font-label-weight)"
                      },
                      children: "Title"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: form.title,
                      onChange: (e) => setForm((f) => ({ ...f, title: e.target.value })),
                      placeholder: "Annual check-up...",
                      required: true,
                      className: "border-border input-glow",
                      "data-ocid": "apt-title-input"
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
                        children: "Doctor / Contact"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: form.contactName,
                        onChange: (e) => setForm((f) => ({ ...f, contactName: e.target.value })),
                        placeholder: "Dr. Smith",
                        required: true,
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
                        children: "Location"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: form.location,
                        onChange: (e) => setForm((f) => ({ ...f, location: e.target.value })),
                        placeholder: "City Medical...",
                        className: "border-border input-glow"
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
                        children: "Date"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "date",
                        value: form.date,
                        onChange: (e) => setForm((f) => ({ ...f, date: e.target.value })),
                        required: true,
                        className: "border-border input-glow",
                        "data-ocid": "apt-date-input"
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
                        children: "Time"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "time",
                        value: form.time,
                        onChange: (e) => setForm((f) => ({ ...f, time: e.target.value })),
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
                      children: "Notes"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      value: form.notes,
                      onChange: (e) => setForm((f) => ({ ...f, notes: e.target.value })),
                      placeholder: "Bring test results...",
                      rows: 2,
                      className: "border-border input-glow"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "A reminder will be automatically set 30 minutes before." }),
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
                      "data-ocid": "apt-submit-btn",
                      children: "Schedule"
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 bg-card rounded-lg p-1 w-fit border border-border shadow-card", children: ["upcoming", "past"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(t),
            className: cn(
              "px-4 py-1.5 rounded-md text-xs font-medium transition-all duration-200 capitalize hover:scale-105",
              activeTab === t ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            ),
            "data-ocid": `apt-tab-${t}`,
            children: t === "upcoming" ? `Upcoming (${upcoming.length})` : `Past (${past.length})`
          },
          t
        )) }),
        activeTab === "upcoming" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: upcomingRef,
            className: "space-y-3 scroll-reveal-container",
            "data-ocid": "upcoming-appointments",
            children: upcoming.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card rounded-xl py-12 text-center border border-border shadow-card modal-scale-in",
                "data-ocid": "upcoming-empty-state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 float-idle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-7 h-7 text-primary/50" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "No upcoming appointments" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Schedule your next appointment to stay on track" })
                ]
              }
            ) : upcoming.map((apt, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              AppointmentCard,
              {
                apt,
                idx,
                onDelete: deleteAppointment
              },
              apt.id
            ))
          }
        ),
        activeTab === "past" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: pastRef,
            className: "space-y-3 scroll-reveal-container",
            "data-ocid": "past-appointments",
            children: past.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card rounded-xl py-12 text-center border border-border shadow-card modal-scale-in",
                "data-ocid": "past-empty-state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-3 float-idle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-7 h-7 text-muted-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "No past appointments" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Your appointment history will appear here" })
                ]
              }
            ) : past.map((apt, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              AppointmentCard,
              {
                apt,
                isPast: true,
                idx,
                onDelete: deleteAppointment
              },
              apt.id
            ))
          }
        )
      ]
    }
  );
}
export {
  Appointments as default
};
