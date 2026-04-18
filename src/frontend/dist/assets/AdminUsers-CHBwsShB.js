import { r as reactExports, j as jsxRuntimeExports, D as Dialog, v as DialogContent, w as DialogHeader, x as DialogTitle, B as Button, q as ue } from "./index-P1Wew9P3.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { S as Search } from "./search-C7gNjkp0.js";
import { f as format } from "./format-Bqde3-or.js";
import { U as UserX, a as UserCheck } from "./user-x-BFtrO32v.js";
import { E as Eye } from "./eye-BzzY2YDO.js";
const now = Date.now();
function daysBack(d) {
  return new Date(now - d * 864e5);
}
function hoursBack(h) {
  return new Date(now - h * 36e5);
}
const SAMPLE_USERS = [
  {
    id: "u1",
    name: "Alice Morgan",
    email: "alice.morgan@example.com",
    registeredAt: daysBack(165),
    lastLogin: hoursBack(0.5),
    isActive: true,
    taskCount: 28,
    habitLogs: 163,
    appointmentCount: 9
  },
  {
    id: "u2",
    name: "Ben Sharma",
    email: "ben.sharma@example.com",
    registeredAt: daysBack(148),
    lastLogin: hoursBack(6),
    isActive: true,
    taskCount: 15,
    habitLogs: 87,
    appointmentCount: 3
  },
  {
    id: "u3",
    name: "Carla Reyes",
    email: "carla.reyes@example.com",
    registeredAt: daysBack(134),
    lastLogin: hoursBack(1),
    isActive: true,
    taskCount: 31,
    habitLogs: 211,
    appointmentCount: 12
  },
  {
    id: "u4",
    name: "David Okonkwo",
    email: "david.okonkwo@example.com",
    registeredAt: daysBack(120),
    lastLogin: daysBack(3),
    isActive: false,
    taskCount: 7,
    habitLogs: 19,
    appointmentCount: 1
  },
  {
    id: "u5",
    name: "Emily Chen",
    email: "emily.chen@example.com",
    registeredAt: daysBack(107),
    lastLogin: hoursBack(2),
    isActive: true,
    taskCount: 22,
    habitLogs: 148,
    appointmentCount: 7
  },
  {
    id: "u6",
    name: "Felix Garcia",
    email: "felix.garcia@example.com",
    registeredAt: daysBack(95),
    lastLogin: daysBack(14),
    isActive: false,
    taskCount: 5,
    habitLogs: 23,
    appointmentCount: 2
  },
  {
    id: "u7",
    name: "Grace Kim",
    email: "grace.kim@example.com",
    registeredAt: daysBack(82),
    lastLogin: hoursBack(4),
    isActive: true,
    taskCount: 25,
    habitLogs: 179,
    appointmentCount: 8
  },
  {
    id: "u8",
    name: "Henry Novak",
    email: "henry.novak@example.com",
    registeredAt: daysBack(70),
    lastLogin: hoursBack(12),
    isActive: true,
    taskCount: 18,
    habitLogs: 102,
    appointmentCount: 4
  },
  {
    id: "u9",
    name: "Isabel White",
    email: "isabel.white@example.com",
    registeredAt: daysBack(58),
    lastLogin: daysBack(21),
    isActive: false,
    taskCount: 3,
    habitLogs: 12,
    appointmentCount: 0
  },
  {
    id: "u10",
    name: "James Patel",
    email: "james.patel@example.com",
    registeredAt: daysBack(44),
    lastLogin: hoursBack(0.2),
    isActive: true,
    taskCount: 30,
    habitLogs: 196,
    appointmentCount: 11
  },
  {
    id: "u11",
    name: "Karla Nguyen",
    email: "karla.nguyen@example.com",
    registeredAt: daysBack(30),
    lastLogin: hoursBack(18),
    isActive: true,
    taskCount: 12,
    habitLogs: 68,
    appointmentCount: 3
  },
  {
    id: "u12",
    name: "Liam Foster",
    email: "liam.foster@example.com",
    registeredAt: daysBack(14),
    lastLogin: hoursBack(3),
    isActive: true,
    taskCount: 9,
    habitLogs: 41,
    appointmentCount: 2
  }
];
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
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}
function AdminUsers() {
  const [users, setUsers] = reactExports.useState(SAMPLE_USERS);
  const [search, setSearch] = reactExports.useState("");
  const [selected, setSelected] = reactExports.useState(null);
  const headerReveal = useScrollReveal();
  const tableReveal = useScrollReveal();
  const filtered = users.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );
  const toggleStatus = (id) => {
    setUsers(
      (prev) => prev.map((u) => u.id === id ? { ...u, isActive: !u.isActive } : u)
    );
    const user = users.find((u) => u.id === id);
    ue.success(
      `${user == null ? void 0 : user.name} ${(user == null ? void 0 : user.isActive) ? "deactivated" : "reactivated"}`
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-5 animate-[fadeIn_0.4s_ease-out]",
      "data-ocid": "admin-users-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: headerReveal.ref,
            className: `reveal-on-scroll${headerReveal.inView ? " in-view" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h1",
                {
                  className: "font-display text-2xl font-bold text-foreground tracking-tight",
                  style: { lineHeight: "var(--font-heading-lh)" },
                  children: "User Management"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
                users.length,
                " registered users —",
                " ",
                users.filter((u) => u.isActive).length,
                " active"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: tableReveal.ref,
            className: `reveal-on-scroll slide-left reveal-delay-1 card-hover section-gradient bg-card border border-border rounded-2xl p-5 shadow-[var(--shadow-card)]${tableReveal.inView ? " in-view" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[200px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: "Search users...",
                      className: "input-glow pl-9 bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-0 transition-colors duration-200",
                      value: search,
                      onChange: (e) => setSearch(e.target.value),
                      "data-ocid": "admin-user-search"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "text-xs px-3 py-1 rounded-full font-semibold",
                    style: {
                      background: "linear-gradient(135deg, rgba(56,189,248,0.12) 0%, rgba(14,165,233,0.08) 100%)",
                      color: "#38bdf8"
                    },
                    children: [
                      filtered.length,
                      " users shown"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-x-auto rounded-xl border border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-[2fr_2fr_1fr_1fr_80px_90px] gap-3 px-3 py-2.5 bg-muted border-b border-border min-w-[680px]", children: [
                  "Name",
                  "Email",
                  "Registered",
                  "Last Login",
                  "Status",
                  "Actions"
                ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "#94a3b8",
                      textAlign: h === "Actions" ? "right" : h === "Status" ? "center" : "left"
                    },
                    children: h
                  },
                  h
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/60 min-w-[680px]", children: filtered.map((user, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  UserRow,
                  {
                    user,
                    idx,
                    parentInView: tableReveal.inView,
                    onView: () => setSelected(user),
                    onToggle: () => toggleStatus(user.id)
                  },
                  user.id
                )) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!selected, onOpenChange: (o) => !o && setSelected(null), children: selected && /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "modal-scale-in max-w-sm bg-card border-border text-foreground shadow-[var(--shadow-elevated)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DialogTitle,
            {
              className: "text-foreground tracking-tight",
              style: { lineHeight: "var(--font-heading-lh)" },
              children: selected.name
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: selected.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
              { label: "Tasks", value: selected.taskCount },
              { label: "Habit Logs", value: selected.habitLogs },
              { label: "Appointments", value: selected.appointmentCount }
            ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-center p-3 rounded-xl bg-muted border border-border hover:border-border/80 transition-colors duration-200",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-sky-400", children: value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
                ]
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground/70 space-y-1 font-mono", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                "Registered: ",
                format(selected.registeredAt, "MMMM d, yyyy")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                "Last login: ",
                format(selected.lastLogin, "MMMM d, yyyy HH:mm")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "block w-full text-center py-1.5 rounded-lg text-sm font-semibold",
                style: {
                  background: selected.isActive ? "linear-gradient(135deg, rgba(52,211,153,0.12) 0%, rgba(16,185,129,0.08) 100%)" : "linear-gradient(135deg, rgba(248,113,113,0.12) 0%, rgba(239,68,68,0.08) 100%)",
                  color: selected.isActive ? "#34d399" : "#f87171",
                  border: `1px solid ${selected.isActive ? "rgba(52,211,153,0.3)" : "rgba(248,113,113,0.3)"}`
                },
                children: selected.isActive ? "Account Active" : "Account Inactive"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: `w-full gap-2 font-semibold border transition-colors duration-200 ${selected.isActive ? "bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/25" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"}`,
                variant: "ghost",
                onClick: () => {
                  toggleStatus(selected.id);
                  setSelected(null);
                },
                "data-ocid": `dialog-toggle-user-${selected.id}`,
                children: selected.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "w-4 h-4" }),
                  " Deactivate User"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-4 h-4" }),
                  " Reactivate User"
                ] })
              }
            )
          ] })
        ] }) })
      ]
    }
  );
}
function UserRow({
  user,
  idx,
  parentInView,
  onView,
  onToggle
}) {
  const { ref, inView } = useScrollReveal();
  const isVisible = inView || parentInView;
  const delayClass = `reveal-delay-${idx % 6 + 1}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      className: `reveal-on-scroll roll-in ${delayClass} grid grid-cols-[2fr_2fr_1fr_1fr_80px_90px] gap-3 px-3 py-3 hover:bg-muted/50 transition-colors duration-150 items-center${isVisible ? " in-view" : ""}`,
      style: { "--reveal-delay": `${idx * 45}ms` },
      "data-ocid": `admin-user-row-${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground truncate", children: user.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground truncate", children: user.email }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: format(user.registeredAt, "MMM d, yyyy") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: format(user.lastLogin, "MMM d, HH:mm") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-xs px-2.5 py-0.5 rounded-full font-semibold",
            style: {
              background: user.isActive ? "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(16,185,129,0.1) 100%)" : "linear-gradient(135deg, rgba(248,113,113,0.15) 0%, rgba(239,68,68,0.1) 100%)",
              color: user.isActive ? "#34d399" : "#f87171"
            },
            children: user.isActive ? "Active" : "Inactive"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "btn-ghost h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg",
              onClick: onView,
              "aria-label": "View user details",
              "data-ocid": `view-user-${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: `btn-ghost h-7 w-7 rounded-lg transition-colors duration-200 ${user.isActive ? "text-rose-400 hover:bg-rose-500/15 hover:text-rose-300" : "text-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-300"}`,
              onClick: onToggle,
              "aria-label": user.isActive ? "Deactivate user" : "Reactivate user",
              "data-ocid": `toggle-user-${idx + 1}`,
              children: user.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-3.5 h-3.5" })
            }
          )
        ] })
      ]
    }
  );
}
export {
  AdminUsers as default
};
