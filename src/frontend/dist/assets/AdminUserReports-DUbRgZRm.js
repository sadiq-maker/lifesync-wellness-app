import { e as createLucideIcon, j as jsxRuntimeExports, ai as Root, aj as Content, ak as Close, X, z as cn, al as Title, am as Portal, an as Overlay, c as useActor, a as useAuthStore, r as reactExports, q as ue, m as Skeleton, E as ClipboardList, B as Button, l as Bell, o as Calendar, P as Pill, d as createActor } from "./index-P1Wew9P3.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DNk7t1kY.js";
import { S as Search } from "./search-C7gNjkp0.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-0-nGjMyk.js";
import { f as format } from "./format-Bqde3-or.js";
import { U as UserX, a as UserCheck } from "./user-x-BFtrO32v.js";
import "./index-ChJC45W_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m2 9 3-3 3 3", key: "1ltn5i" }],
  ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6", key: "1r6tfw" }],
  ["path", { d: "m22 15-3 3-3-3", key: "4rnwn2" }],
  ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10", key: "2f72bc" }]
];
const Repeat2 = createLucideIcon("repeat-2", __iconNode);
function Sheet({ ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "sheet", ...props });
}
function SheetPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "sheet-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function SheetContent({
  className,
  children,
  side = "right",
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SheetOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "sheet-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          side === "right" && "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          side === "left" && "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          side === "top" && "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
          side === "bottom" && "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
          className
        ),
        ...props,
        children: [
          children,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Close, { className: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
}
function SheetHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "sheet-header",
      className: cn("flex flex-col gap-1.5 p-4", className),
      ...props
    }
  );
}
function SheetTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "sheet-title",
      className: cn("text-foreground font-semibold", className),
      ...props
    }
  );
}
const PAGE_SIZE = 20;
function makeDemoUser(id, email, displayName, isActive, daysAgo, lastLoginDaysAgo) {
  const now = Date.now();
  return {
    id,
    email,
    displayName,
    isActive,
    isAdmin: false,
    createdAt: BigInt((now - daysAgo * 864e5) * 1e6),
    lastLoginAt: BigInt((now - lastLoginDaysAgo * 864e5) * 1e6),
    notificationPrefs: {
      remindersEnabled: true,
      alarmsEnabled: true,
      medicineAlertsEnabled: true
    }
  };
}
const DEMO_REPORTS = [
  {
    user: makeDemoUser(
      "d1",
      "alice.morgan@example.com",
      "Alice Morgan",
      true,
      145,
      0
    ),
    taskCount: 28n,
    reminderCount: 12n,
    habitLogCount: 9n,
    appointmentCount: 4n,
    notificationCount: 37n
  },
  {
    user: makeDemoUser(
      "d2",
      "ben.sharma@example.com",
      "Ben Sharma",
      true,
      122,
      1
    ),
    taskCount: 15n,
    reminderCount: 7n,
    habitLogCount: 6n,
    appointmentCount: 2n,
    notificationCount: 19n
  },
  {
    user: makeDemoUser(
      "d3",
      "carla.reyes@example.com",
      "Carla Reyes",
      true,
      98,
      0
    ),
    taskCount: 31n,
    reminderCount: 14n,
    habitLogCount: 10n,
    appointmentCount: 5n,
    notificationCount: 48n
  },
  {
    user: makeDemoUser(
      "d4",
      "david.okonkwo@example.com",
      "David Okonkwo",
      true,
      87,
      2
    ),
    taskCount: 22n,
    reminderCount: 9n,
    habitLogCount: 7n,
    appointmentCount: 3n,
    notificationCount: 28n
  },
  {
    user: makeDemoUser(
      "d5",
      "emily.chen@example.com",
      "Emily Chen",
      true,
      76,
      0
    ),
    taskCount: 19n,
    reminderCount: 11n,
    habitLogCount: 8n,
    appointmentCount: 2n,
    notificationCount: 25n
  },
  {
    user: makeDemoUser(
      "d6",
      "felix.garcia@example.com",
      "Felix Garcia",
      false,
      65,
      14
    ),
    taskCount: 7n,
    reminderCount: 3n,
    habitLogCount: 1n,
    appointmentCount: 0n,
    notificationCount: 9n
  },
  {
    user: makeDemoUser("d7", "grace.kim@example.com", "Grace Kim", true, 54, 1),
    taskCount: 25n,
    reminderCount: 10n,
    habitLogCount: 9n,
    appointmentCount: 4n,
    notificationCount: 33n
  },
  {
    user: makeDemoUser(
      "d8",
      "henry.novak@example.com",
      "Henry Novak",
      true,
      42,
      0
    ),
    taskCount: 18n,
    reminderCount: 8n,
    habitLogCount: 5n,
    appointmentCount: 1n,
    notificationCount: 22n
  },
  {
    user: makeDemoUser(
      "d9",
      "isabel.white@example.com",
      "Isabel White",
      false,
      38,
      21
    ),
    taskCount: 5n,
    reminderCount: 2n,
    habitLogCount: 0n,
    appointmentCount: 0n,
    notificationCount: 6n
  },
  {
    user: makeDemoUser(
      "d10",
      "james.patel@example.com",
      "James Patel",
      true,
      29,
      0
    ),
    taskCount: 30n,
    reminderCount: 15n,
    habitLogCount: 10n,
    appointmentCount: 5n,
    notificationCount: 50n
  },
  {
    user: makeDemoUser(
      "d11",
      "karla.nguyen@example.com",
      "Karla Nguyen",
      true,
      22,
      1
    ),
    taskCount: 12n,
    reminderCount: 6n,
    habitLogCount: 4n,
    appointmentCount: 2n,
    notificationCount: 16n
  },
  {
    user: makeDemoUser(
      "d12",
      "liam.foster@example.com",
      "Liam Foster",
      true,
      14,
      0
    ),
    taskCount: 9n,
    reminderCount: 4n,
    habitLogCount: 3n,
    appointmentCount: 1n,
    notificationCount: 11n
  }
];
function tsToDate(ts) {
  return new Date(Number(ts / 1000000n));
}
function StatusBadge({ active }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
      style: {
        background: active ? "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(16,185,129,0.1) 100%)" : "linear-gradient(135deg, rgba(248,113,113,0.15) 0%, rgba(239,68,68,0.1) 100%)",
        color: active ? "#34d399" : "#f87171"
      },
      children: active ? "Active" : "Inactive"
    }
  );
}
function StatTile({
  icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-hover flex flex-col items-center gap-1 p-3 rounded-xl bg-muted border border-border hover:border-border/80 transition-colors duration-200", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sky-400", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-sky-400 transition-all duration-500", children: String(value) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center leading-tight", children: label })
  ] });
}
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
function ReportRow({
  report,
  idx,
  parentInView,
  onSelect
}) {
  const { ref, inView } = useScrollReveal();
  const isVisible = inView || parentInView;
  const delayClass = `reveal-delay-${idx % 6 + 1}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      ref,
      type: "button",
      onClick: onSelect,
      className: `reveal-on-scroll roll-in ${delayClass} w-full grid grid-cols-[2.5fr_2fr_1.5fr_1fr_1fr_1fr_80px] gap-2 px-4 py-3 hover:bg-muted/50 cursor-pointer transition-colors duration-150 items-center text-left${isVisible ? " in-view" : ""}`,
      style: { "--reveal-delay": `${idx * 35}ms` },
      "data-ocid": `report-row-${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground truncate min-w-0", children: report.user.email }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground truncate min-w-0", children: report.user.displayName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/70", children: format(tsToDate(report.user.createdAt), "MMM d, yyyy") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/80 text-right font-mono", children: String(report.taskCount) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/80 text-right font-mono", children: String(report.reminderCount) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { active: report.user.isActive }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/80 text-right font-mono", children: String(report.notificationCount) })
      ]
    }
  );
}
function AdminUserReports() {
  const { actor, isFetching } = useActor(createActor);
  const currentUser = useAuthStore((s) => s.currentUser);
  const [reports, setReports] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [sortField, setSortField] = reactExports.useState("createdAt");
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const [page, setPage] = reactExports.useState(1);
  const [selected, setSelected] = reactExports.useState(null);
  const [actionLoading, setActionLoading] = reactExports.useState(false);
  const headerReveal = useScrollReveal();
  const controlsReveal = useScrollReveal();
  const tableReveal = useScrollReveal();
  const fetchReports = reactExports.useCallback(async () => {
    if (!actor || isFetching) return;
    setLoading(true);
    try {
      const adminEmail = (currentUser == null ? void 0 : currentUser.email) ?? sessionStorage.getItem("adminEmail") ?? localStorage.getItem("adminEmail") ?? "sadikbasha17@gmail.com";
      const data = await actor.adminGetAllUserReports(adminEmail);
      if (data && data.length > 0) {
        const built = data.map((row) => ({
          user: row.user,
          taskCount: row.taskCount,
          reminderCount: row.reminderCount,
          habitLogCount: row.habitLogCount,
          appointmentCount: row.appointmentCount,
          notificationCount: row.notificationCount
        }));
        setReports(built);
      } else {
        setReports(DEMO_REPORTS);
      }
    } catch {
      ue.error("Could not load live data — showing demo reports");
      setReports(DEMO_REPORTS);
    } finally {
      setLoading(false);
    }
  }, [actor, isFetching, currentUser]);
  reactExports.useEffect(() => {
    fetchReports();
  }, [fetchReports]);
  const processed = reactExports.useMemo(() => {
    let list = reports.filter((r) => {
      const q = search.toLowerCase();
      const matchSearch = !q || r.user.email.toLowerCase().includes(q) || r.user.displayName.toLowerCase().includes(q);
      const matchStatus = statusFilter === "all" || statusFilter === "active" && r.user.isActive || statusFilter === "inactive" && !r.user.isActive;
      return matchSearch && matchStatus;
    });
    list = [...list].sort((a, b) => {
      let cmp = 0;
      if (sortField === "email") {
        cmp = a.user.email.localeCompare(b.user.email);
      } else if (sortField === "createdAt") {
        cmp = Number(a.user.createdAt - b.user.createdAt);
      } else if (sortField === "isActive") {
        cmp = Number(b.user.isActive) - Number(a.user.isActive);
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
    return list;
  }, [reports, search, statusFilter, sortField, sortDir]);
  const totalPages = Math.max(1, Math.ceil(processed.length / PAGE_SIZE));
  const pageItems = processed.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => d === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    setPage(1);
  };
  const handleToggleStatus = async (report) => {
    if (!actor || !currentUser) return;
    setActionLoading(true);
    try {
      const fn = report.user.isActive ? actor.adminDeactivateUser.bind(actor) : actor.adminReactivateUser.bind(actor);
      await fn(
        currentUser.id,
        report.user.id
      );
      const label = report.user.isActive ? "deactivated" : "reactivated";
      ue.success(`${report.user.displayName} ${label}`);
      const update = (r) => r.user.id === report.user.id ? { ...r, user: { ...r.user, isActive: !r.user.isActive } } : r;
      setReports((prev) => prev.map(update));
      if ((selected == null ? void 0 : selected.user.id) === report.user.id) {
        setSelected((prev) => prev ? update(prev) : prev);
      }
    } catch {
      ue.error("Action failed. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };
  const SortHeader = ({
    field,
    children
  }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => handleSort(field),
      className: "flex items-center gap-1 hover:text-foreground transition-colors duration-200",
      style: {
        fontSize: "0.8rem",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.07em",
        color: "#94a3b8"
      },
      "data-ocid": `sort-${field}`,
      children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ArrowUpDown,
          {
            className: `w-3 h-3 ${sortField === field ? "text-primary" : "text-muted-foreground/40"}`
          }
        )
      ]
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-5 animate-[fadeIn_0.4s_ease-out]",
      "data-ocid": "admin-user-reports-page",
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
                  children: "User Reports"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: loading ? "Loading…" : `${processed.length} user${processed.length !== 1 ? "s" : ""} found` })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: controlsReveal.ref,
            className: `reveal-on-scroll slide-left reveal-delay-1 bg-card border border-border rounded-2xl p-4 flex flex-wrap gap-3 items-center${controlsReveal.inView ? " in-view" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[200px]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Search by email or name…",
                    className: "input-glow pl-9 bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-0 transition-colors duration-200 rounded-xl",
                    value: search,
                    onChange: (e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    },
                    "data-ocid": "report-search"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: statusFilter,
                  onValueChange: (v) => {
                    setStatusFilter(v);
                    setPage(1);
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "input-glow w-36 bg-muted border-border text-foreground focus:ring-0 focus:border-primary rounded-xl",
                        "data-ocid": "status-filter",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "bg-card border-border text-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Statuses" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "active", children: "Active" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "inactive", children: "Inactive" })
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: tableReveal.ref,
            className: `reveal-on-scroll slide-left reveal-delay-2 card-hover bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]${tableReveal.inView ? " in-view" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[700px]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[2.5fr_2fr_1.5fr_1fr_1fr_1fr_80px] gap-2 px-4 py-3 bg-muted/50 border-b border-border text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SortHeader, { field: "email", children: "Email / Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        color: "#94a3b8"
                      },
                      children: "Display Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SortHeader, { field: "createdAt", children: "Created" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-right",
                      style: {
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        color: "#94a3b8"
                      },
                      children: "Tasks"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-right",
                      style: {
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        color: "#94a3b8"
                      },
                      children: "Reminders"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SortHeader, { field: "isActive", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-right",
                      style: {
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        color: "#94a3b8"
                      },
                      children: "Notifs"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border min-w-[700px]", children: loading ? ["a", "b", "c", "d", "e", "f"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "grid grid-cols-[2.5fr_2fr_1.5fr_1fr_1fr_1fr_80px] gap-2 px-4 py-3 items-center",
                    children: ["1", "2", "3", "4", "5", "6", "7"].map((j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Skeleton,
                      {
                        className: "h-4 w-full bg-muted rounded"
                      },
                      j
                    ))
                  },
                  k
                )) : pageItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "py-16 flex flex-col items-center gap-3 text-muted-foreground",
                    "data-ocid": "empty-state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center float-idle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-6 h-6 text-muted-foreground/50" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No users found" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60", children: "Try adjusting your filters" })
                    ]
                  }
                ) : pageItems.map((report, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ReportRow,
                  {
                    report,
                    idx,
                    parentInView: tableReveal.inView,
                    onSelect: () => setSelected(report)
                  },
                  String(report.user.email)
                )) })
              ] }) }),
              !loading && processed.length > PAGE_SIZE && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-t border-border bg-muted/30", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "Page ",
                  page,
                  " of ",
                  totalPages,
                  " · ",
                  processed.length,
                  " total"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 rounded-lg",
                      disabled: page === 1,
                      onClick: () => setPage((p) => p - 1),
                      "aria-label": "Previous page",
                      "data-ocid": "prev-page",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 rounded-lg",
                      disabled: page === totalPages,
                      onClick: () => setPage((p) => p + 1),
                      "aria-label": "Next page",
                      "data-ocid": "next-page",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { open: !!selected, onOpenChange: (o) => !o && setSelected(null), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SheetContent,
          {
            side: "right",
            className: "w-full sm:max-w-md bg-card border-border text-foreground overflow-y-auto",
            "data-ocid": "user-detail-panel",
            children: selected && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetHeader, { className: "mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SheetTitle,
                  {
                    className: "text-foreground text-lg font-bold truncate tracking-tight",
                    style: { lineHeight: "var(--font-heading-lh)" },
                    children: selected.user.displayName
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: selected.user.email }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { active: selected.user.isActive }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-muted border border-border p-4 space-y-2 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3",
                    style: { fontSize: "0.8rem" },
                    children: "Account Info"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Created" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: format(tsToDate(selected.user.createdAt), "MMM d, yyyy") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Last Login" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: format(
                    tsToDate(selected.user.lastLoginAt),
                    "MMM d, yyyy HH:mm"
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Role" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: selected.user.isAdmin ? "Admin" : "User" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3",
                  style: { fontSize: "0.8rem" },
                  children: "Activity Stats"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatTile,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-4 h-4" }),
                    label: "Tasks",
                    value: selected.taskCount
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatTile,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4" }),
                    label: "Reminders",
                    value: selected.reminderCount
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatTile,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4" }),
                    label: "Notifs",
                    value: selected.notificationCount
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatTile,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Repeat2, { className: "w-4 h-4" }),
                    label: "Habit Logs",
                    value: selected.habitLogCount
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatTile,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
                    label: "Appts",
                    value: selected.appointmentCount
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatTile,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { className: "w-4 h-4" }),
                    label: "Medicines",
                    value: 0
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-muted border border-border p-4 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3",
                    style: { fontSize: "0.8rem" },
                    children: "Recent Notifications"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center py-3 text-muted-foreground/40", children: "Notification history unavailable at this level" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: `w-full gap-2 font-semibold border transition-colors duration-200 ${selected.user.isActive ? "bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/25" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"}`,
                  variant: "ghost",
                  disabled: actionLoading,
                  onClick: () => handleToggleStatus(selected),
                  "data-ocid": "detail-toggle-status",
                  children: selected.user.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "w-4 h-4" }),
                    actionLoading ? "Deactivating…" : "Deactivate User"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-4 h-4" }),
                    actionLoading ? "Reactivating…" : "Reactivate User"
                  ] })
                }
              )
            ] })
          }
        ) })
      ]
    }
  );
}
export {
  AdminUserReports as default
};
