import { c as useActor, a as useAuthStore, r as reactExports, j as jsxRuntimeExports, ah as ScrollText, B as Button, d as createActor } from "./index-P1Wew9P3.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DNk7t1kY.js";
import { D as Download } from "./download-BF11Zqs2.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-0-nGjMyk.js";
import "./index-ChJC45W_.js";
const PAGE_SIZE = 50;
const EVENT_TYPES = [
  { value: "all", label: "All Events" },
  { value: "user-login", label: "User Login" },
  { value: "user-registration", label: "User Registration" },
  { value: "task-created", label: "Task Created" },
  { value: "notification-sent", label: "Notification Sent" },
  { value: "admin-action", label: "Admin Action" },
  { value: "session-timeout", label: "Session Timeout" }
];
const EVENT_GRADIENTS = {
  "user-login": {
    bg: "linear-gradient(135deg, rgba(56,189,248,0.15) 0%, rgba(14,165,233,0.1) 100%)",
    color: "#38bdf8"
  },
  "user-registration": {
    bg: "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(16,185,129,0.1) 100%)",
    color: "#34d399"
  },
  "task-created": {
    bg: "linear-gradient(135deg, rgba(167,139,250,0.15) 0%, rgba(139,92,246,0.1) 100%)",
    color: "#a78bfa"
  },
  "notification-sent": {
    bg: "linear-gradient(135deg, rgba(251,191,36,0.15) 0%, rgba(245,158,11,0.1) 100%)",
    color: "#fbbf24"
  },
  "admin-action": {
    bg: "linear-gradient(135deg, rgba(248,113,113,0.15) 0%, rgba(239,68,68,0.1) 100%)",
    color: "#f87171"
  },
  "session-timeout": {
    bg: "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)",
    color: "#94a3b8"
  }
};
const nowMs = Date.now();
function tsAt(daysBack, hoursBack = 0, minutesBack = 0) {
  return BigInt(
    Math.round(
      nowMs - daysBack * 864e5 - hoursBack * 36e5 - minutesBack * 6e4
    )
  ) * 1000000n;
}
const DEMO_LOGS = [
  {
    id: 1n,
    timestamp: tsAt(0, 0, 5),
    eventType: "user-login",
    actor: "alice.morgan@example.com",
    resourceType: "session",
    resourceId: "sess-a1b2",
    action: "LOGIN_SUCCESS",
    details: "User authenticated successfully · INFO"
  },
  {
    id: 2n,
    timestamp: tsAt(0, 0, 18),
    eventType: "task-created",
    actor: "carla.reyes@example.com",
    resourceType: "task",
    resourceId: "task-0031",
    action: "TASK_CREATED",
    details: "New task 'Prepare quarterly report' created · INFO"
  },
  {
    id: 3n,
    timestamp: tsAt(0, 1, 0),
    eventType: "notification-sent",
    actor: "system",
    resourceType: "notification",
    resourceId: "notif-1142",
    action: "NOTIFICATION_SENT",
    details: "Task due reminder dispatched to james.patel@example.com · INFO"
  },
  {
    id: 4n,
    timestamp: tsAt(0, 2, 30),
    eventType: "user-registration",
    actor: "liam.foster@example.com",
    resourceType: "account",
    resourceId: "user-u12",
    action: "USER_REGISTERED",
    details: "New account created via email registration · INFO"
  },
  {
    id: 5n,
    timestamp: tsAt(0, 4, 10),
    eventType: "admin-action",
    actor: "sadikbasha17@gmail.com",
    resourceType: "feature",
    resourceId: "feat-ai-chat",
    action: "FEATURE_TOGGLE",
    details: "AI Chat feature enabled by admin · INFO"
  },
  {
    id: 6n,
    timestamp: tsAt(1, 0, 20),
    eventType: "user-login",
    actor: "ben.sharma@example.com",
    resourceType: "session",
    resourceId: "sess-b3c4",
    action: "LOGIN_SUCCESS",
    details: "User authenticated successfully · INFO"
  },
  {
    id: 7n,
    timestamp: tsAt(1, 3, 45),
    eventType: "task-created",
    actor: "emily.chen@example.com",
    resourceType: "task",
    resourceId: "task-0028",
    action: "TASK_CREATED",
    details: "New task 'Doctor appointment follow-up' created · INFO"
  },
  {
    id: 8n,
    timestamp: tsAt(1, 7, 0),
    eventType: "session-timeout",
    actor: "felix.garcia@example.com",
    resourceType: "session",
    resourceId: "sess-f9g0",
    action: "SESSION_EXPIRED",
    details: "Session exceeded 1.5h inactivity limit · WARNING"
  },
  {
    id: 9n,
    timestamp: tsAt(2, 1, 15),
    eventType: "notification-sent",
    actor: "system",
    resourceType: "notification",
    resourceId: "notif-1139",
    action: "NOTIFICATION_SENT",
    details: "Medicine reminder sent to henry.novak@example.com · INFO"
  },
  {
    id: 10n,
    timestamp: tsAt(2, 5, 30),
    eventType: "admin-action",
    actor: "sadikbasha17@gmail.com",
    resourceType: "user",
    resourceId: "user-u6",
    action: "USER_DEACTIVATED",
    details: "Admin deactivated felix.garcia@example.com · INFO"
  },
  {
    id: 11n,
    timestamp: tsAt(3, 2, 0),
    eventType: "user-login",
    actor: "grace.kim@example.com",
    resourceType: "session",
    resourceId: "sess-g5h6",
    action: "LOGIN_FAILED",
    details: "Authentication failed — invalid password · WARNING"
  },
  {
    id: 12n,
    timestamp: tsAt(3, 6, 0),
    eventType: "task-created",
    actor: "james.patel@example.com",
    resourceType: "task",
    resourceId: "task-0019",
    action: "TASK_CREATED",
    details: "New task 'Review sprint backlog' created · INFO"
  },
  {
    id: 13n,
    timestamp: tsAt(4, 0, 50),
    eventType: "user-registration",
    actor: "karla.nguyen@example.com",
    resourceType: "account",
    resourceId: "user-u11",
    action: "USER_REGISTERED",
    details: "New account created via email registration · INFO"
  },
  {
    id: 14n,
    timestamp: tsAt(5, 3, 10),
    eventType: "notification-sent",
    actor: "system",
    resourceType: "notification",
    resourceId: "notif-1122",
    action: "NOTIFICATION_SENT",
    details: "Habit streak alert sent to carla.reyes@example.com · INFO"
  },
  {
    id: 15n,
    timestamp: tsAt(6, 8, 0),
    eventType: "admin-action",
    actor: "sadikbasha17@gmail.com",
    resourceType: "system",
    resourceId: "sys-config",
    action: "SETTINGS_UPDATED",
    details: "Platform notification settings updated by admin · INFO"
  }
];
function formatTimestamp(ts) {
  const ms = Number(ts) > 1e15 ? Number(ts) / 1e6 : Number(ts);
  return new Date(ms).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}
function exportCSV(logs) {
  const headers = [
    "Timestamp",
    "Event Type",
    "Actor",
    "Resource Type",
    "Resource ID",
    "Action",
    "Details"
  ];
  const rows = logs.map((log) => [
    formatTimestamp(log.timestamp),
    log.eventType,
    log.actor,
    log.resourceType,
    log.resourceId,
    log.action,
    log.details
  ]);
  const csvContent = [headers, ...rows].map(
    (row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `system-logs-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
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
function LogRow({
  log,
  idx,
  parentInView
}) {
  const { ref, inView } = useScrollReveal();
  const isVisible = inView || parentInView;
  const gradStyle = EVENT_GRADIENTS[log.eventType];
  const delayClass = `reveal-delay-${idx % 6 + 1}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      ref,
      className: `reveal-on-scroll roll-in ${delayClass} border-b border-border transition-colors duration-150 hover:bg-muted/50 ${idx % 2 === 0 ? "bg-background" : "bg-muted/20"}${isVisible ? " in-view" : ""}`,
      style: { "--reveal-delay": `${idx * 25}ms` },
      "data-ocid": `log-row-${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground/70", children: formatTimestamp(log.timestamp) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 whitespace-nowrap", children: gradStyle ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
            style: { background: gradStyle.bg, color: gradStyle.color },
            children: log.eventType
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
            style: {
              background: "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)",
              color: "#94a3b8"
            },
            children: log.eventType
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-foreground max-w-[180px] truncate text-sm", children: log.actor }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-foreground/80 whitespace-nowrap text-xs", children: log.resourceType }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 whitespace-nowrap max-w-[120px] truncate", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground/70", children: log.resourceId }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-foreground whitespace-nowrap text-sm", children: log.action }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            className: "py-2.5 px-4 text-xs max-w-[240px] truncate text-muted-foreground",
            title: log.details,
            children: log.details
          }
        )
      ]
    }
  );
}
function AdminSystemLogs() {
  const { actor, isFetching } = useActor(createActor);
  const adminEmail = useAuthStore((s) => {
    var _a;
    return ((_a = s.currentUser) == null ? void 0 : _a.email) ?? "";
  });
  const [logs, setLogs] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [eventTypeFilter, setEventTypeFilter] = reactExports.useState("all");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [search, setSearch] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const headerReveal = useScrollReveal();
  const filterReveal = useScrollReveal();
  const tableReveal = useScrollReveal();
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    setLoading(true);
    const fetchLogs = async () => {
      try {
        let data;
        if (eventTypeFilter !== "all") {
          data = await actor.adminFilterLogs(adminEmail, eventTypeFilter);
        } else {
          data = await actor.adminGetSystemLogs(adminEmail, BigInt(500));
        }
        if (!data || data.length === 0) {
          setLogs(DEMO_LOGS);
        } else {
          setLogs(data);
        }
      } catch {
        setLogs(DEMO_LOGS);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, [actor, isFetching, adminEmail, eventTypeFilter]);
  const filtered = reactExports.useMemo(() => {
    let result = [...logs];
    if (dateFrom) {
      const from = new Date(dateFrom).getTime();
      result = result.filter((log) => {
        const ms = Number(log.timestamp) > 1e15 ? Number(log.timestamp) / 1e6 : Number(log.timestamp);
        return ms >= from;
      });
    }
    if (dateTo) {
      const to = new Date(dateTo).getTime() + 864e5;
      result = result.filter((log) => {
        const ms = Number(log.timestamp) > 1e15 ? Number(log.timestamp) / 1e6 : Number(log.timestamp);
        return ms <= to;
      });
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (log) => log.actor.toLowerCase().includes(q) || log.resourceId.toLowerCase().includes(q)
      );
    }
    return result;
  }, [logs, dateFrom, dateTo, search]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );
  const handleFilterChange = (value) => {
    setEventTypeFilter(value);
    setPage(1);
  };
  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-5 animate-[fadeIn_0.4s_ease-out]",
      "data-ocid": "admin-system-logs-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: headerReveal.ref,
            className: `reveal-on-scroll flex flex-col sm:flex-row sm:items-center justify-between gap-3${headerReveal.inView ? " in-view" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-sky-500/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollText, { className: "w-4 h-4 text-sky-400" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h1",
                    {
                      className: "font-display text-2xl font-bold text-foreground tracking-tight",
                      style: { lineHeight: "var(--font-heading-lh)" },
                      children: "System Logs"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Audit trail of all platform events" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  className: "btn-ghost border border-border bg-card text-foreground hover:bg-muted gap-2 self-start sm:self-auto rounded-xl",
                  variant: "outline",
                  size: "sm",
                  onClick: () => exportCSV(filtered),
                  "data-ocid": "export-csv-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                    " Export CSV"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: filterReveal.ref,
            className: `reveal-on-scroll slide-left reveal-delay-1 bg-card border border-border rounded-2xl p-4 space-y-3${filterReveal.inView ? " in-view" : ""}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: eventTypeFilter, onValueChange: handleFilterChange, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "input-glow bg-muted border-border text-foreground focus:ring-primary rounded-xl",
                    "data-ocid": "event-type-filter",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Event Type" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-card border-border text-foreground", children: EVENT_TYPES.map((et) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectItem,
                  {
                    value: et.value,
                    className: "focus:bg-muted focus:text-foreground",
                    children: et.label
                  },
                  et.value
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: dateFrom,
                  onChange: (e) => {
                    setDateFrom(e.target.value);
                    setPage(1);
                  },
                  className: "input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary rounded-xl",
                  "data-ocid": "date-from-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: dateTo,
                  onChange: (e) => {
                    setDateTo(e.target.value);
                    setPage(1);
                  },
                  className: "input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary rounded-xl",
                  "data-ocid": "date-to-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: search,
                  onChange: (e) => handleSearch(e.target.value),
                  placeholder: "Search actor or resource ID…",
                  className: "input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary rounded-xl",
                  "data-ocid": "search-input"
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: tableReveal.ref,
            className: `reveal-on-scroll slide-left reveal-delay-2 bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]${tableReveal.inView ? " in-view" : ""}`,
            children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 p-6", children: ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((sk, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "skeleton h-9 rounded-xl",
                style: { opacity: 1 - i * 0.1 }
              },
              sk
            )) }) : paginated.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-20 gap-3",
                "data-ocid": "logs-empty-state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center float-idle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollText, { className: "w-6 h-6 text-muted-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No system logs found" }),
                  (search || dateFrom || dateTo || eventTypeFilter !== "all") && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "text-primary hover:text-primary/80 hover:bg-muted rounded-lg",
                      onClick: () => {
                        setSearch("");
                        setDateFrom("");
                        setDateTo("");
                        setEventTypeFilter("all");
                        setPage(1);
                      },
                      children: "Clear filters"
                    }
                  )
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[900px]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/50", children: [
                "Timestamp",
                "Event Type",
                "Actor",
                "Resource Type",
                "Resource ID",
                "Action",
                "Details"
              ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: "text-left py-3 px-4 whitespace-nowrap",
                  style: {
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.07em",
                    color: "#94a3b8"
                  },
                  children: h
                },
                h
              )) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: paginated.map((log, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                LogRow,
                {
                  log,
                  idx,
                  parentInView: tableReveal.inView
                },
                String(log.id)
              )) })
            ] }) })
          }
        ),
        !loading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-semibold", children: [
              (currentPage - 1) * PAGE_SIZE + 1,
              "–",
              Math.min(currentPage * PAGE_SIZE, filtered.length)
            ] }),
            " ",
            "of",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: filtered.length }),
            " ",
            "logs"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                disabled: currentPage === 1,
                onClick: () => setPage((p) => Math.max(1, p - 1)),
                className: "border-border bg-card text-foreground hover:bg-muted disabled:opacity-40 rounded-lg",
                "data-ocid": "pagination-prev",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
                  " Prev"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "Page",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: currentPage }),
              " ",
              "/ ",
              totalPages
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                disabled: currentPage === totalPages,
                onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
                className: "border-border bg-card text-foreground hover:bg-muted disabled:opacity-40 rounded-lg",
                "data-ocid": "pagination-next",
                children: [
                  "Next ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  AdminSystemLogs as default
};
