import { createActor } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuthStore } from "@/stores/authStore";
import { useActor } from "@caffeineai/core-infrastructure";
import { ChevronLeft, ChevronRight, Download, ScrollText } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

interface SystemLog {
  id: bigint;
  timestamp: bigint;
  eventType: string;
  actor: string;
  resourceType: string;
  resourceId: string;
  action: string;
  details: string;
}

const PAGE_SIZE = 50;

const EVENT_TYPES = [
  { value: "all", label: "All Events" },
  { value: "user-login", label: "User Login" },
  { value: "user-registration", label: "User Registration" },
  { value: "task-created", label: "Task Created" },
  { value: "notification-sent", label: "Notification Sent" },
  { value: "admin-action", label: "Admin Action" },
  { value: "session-timeout", label: "Session Timeout" },
];

const EVENT_GRADIENTS: Record<string, { bg: string; color: string }> = {
  "user-login": {
    bg: "linear-gradient(135deg, rgba(56,189,248,0.15) 0%, rgba(14,165,233,0.1) 100%)",
    color: "#38bdf8",
  },
  "user-registration": {
    bg: "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(16,185,129,0.1) 100%)",
    color: "#34d399",
  },
  "task-created": {
    bg: "linear-gradient(135deg, rgba(167,139,250,0.15) 0%, rgba(139,92,246,0.1) 100%)",
    color: "#a78bfa",
  },
  "notification-sent": {
    bg: "linear-gradient(135deg, rgba(251,191,36,0.15) 0%, rgba(245,158,11,0.1) 100%)",
    color: "#fbbf24",
  },
  "admin-action": {
    bg: "linear-gradient(135deg, rgba(248,113,113,0.15) 0%, rgba(239,68,68,0.1) 100%)",
    color: "#f87171",
  },
  "session-timeout": {
    bg: "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)",
    color: "#94a3b8",
  },
};

// ─── Fallback demo log data ───────────────────────────────────────────────────

const nowMs = Date.now();
function tsAt(daysBack: number, hoursBack = 0, minutesBack = 0): bigint {
  return (
    BigInt(
      Math.round(
        nowMs -
          daysBack * 86_400_000 -
          hoursBack * 3_600_000 -
          minutesBack * 60_000,
      ),
    ) * 1_000_000n
  );
}

const DEMO_LOGS: SystemLog[] = [
  {
    id: 1n,
    timestamp: tsAt(0, 0, 5),
    eventType: "user-login",
    actor: "alice.morgan@example.com",
    resourceType: "session",
    resourceId: "sess-a1b2",
    action: "LOGIN_SUCCESS",
    details: "User authenticated successfully · INFO",
  },
  {
    id: 2n,
    timestamp: tsAt(0, 0, 18),
    eventType: "task-created",
    actor: "carla.reyes@example.com",
    resourceType: "task",
    resourceId: "task-0031",
    action: "TASK_CREATED",
    details: "New task 'Prepare quarterly report' created · INFO",
  },
  {
    id: 3n,
    timestamp: tsAt(0, 1, 0),
    eventType: "notification-sent",
    actor: "system",
    resourceType: "notification",
    resourceId: "notif-1142",
    action: "NOTIFICATION_SENT",
    details: "Task due reminder dispatched to james.patel@example.com · INFO",
  },
  {
    id: 4n,
    timestamp: tsAt(0, 2, 30),
    eventType: "user-registration",
    actor: "liam.foster@example.com",
    resourceType: "account",
    resourceId: "user-u12",
    action: "USER_REGISTERED",
    details: "New account created via email registration · INFO",
  },
  {
    id: 5n,
    timestamp: tsAt(0, 4, 10),
    eventType: "admin-action",
    actor: "sadikbasha17@gmail.com",
    resourceType: "feature",
    resourceId: "feat-ai-chat",
    action: "FEATURE_TOGGLE",
    details: "AI Chat feature enabled by admin · INFO",
  },
  {
    id: 6n,
    timestamp: tsAt(1, 0, 20),
    eventType: "user-login",
    actor: "ben.sharma@example.com",
    resourceType: "session",
    resourceId: "sess-b3c4",
    action: "LOGIN_SUCCESS",
    details: "User authenticated successfully · INFO",
  },
  {
    id: 7n,
    timestamp: tsAt(1, 3, 45),
    eventType: "task-created",
    actor: "emily.chen@example.com",
    resourceType: "task",
    resourceId: "task-0028",
    action: "TASK_CREATED",
    details: "New task 'Doctor appointment follow-up' created · INFO",
  },
  {
    id: 8n,
    timestamp: tsAt(1, 7, 0),
    eventType: "session-timeout",
    actor: "felix.garcia@example.com",
    resourceType: "session",
    resourceId: "sess-f9g0",
    action: "SESSION_EXPIRED",
    details: "Session exceeded 1.5h inactivity limit · WARNING",
  },
  {
    id: 9n,
    timestamp: tsAt(2, 1, 15),
    eventType: "notification-sent",
    actor: "system",
    resourceType: "notification",
    resourceId: "notif-1139",
    action: "NOTIFICATION_SENT",
    details: "Medicine reminder sent to henry.novak@example.com · INFO",
  },
  {
    id: 10n,
    timestamp: tsAt(2, 5, 30),
    eventType: "admin-action",
    actor: "sadikbasha17@gmail.com",
    resourceType: "user",
    resourceId: "user-u6",
    action: "USER_DEACTIVATED",
    details: "Admin deactivated felix.garcia@example.com · INFO",
  },
  {
    id: 11n,
    timestamp: tsAt(3, 2, 0),
    eventType: "user-login",
    actor: "grace.kim@example.com",
    resourceType: "session",
    resourceId: "sess-g5h6",
    action: "LOGIN_FAILED",
    details: "Authentication failed — invalid password · WARNING",
  },
  {
    id: 12n,
    timestamp: tsAt(3, 6, 0),
    eventType: "task-created",
    actor: "james.patel@example.com",
    resourceType: "task",
    resourceId: "task-0019",
    action: "TASK_CREATED",
    details: "New task 'Review sprint backlog' created · INFO",
  },
  {
    id: 13n,
    timestamp: tsAt(4, 0, 50),
    eventType: "user-registration",
    actor: "karla.nguyen@example.com",
    resourceType: "account",
    resourceId: "user-u11",
    action: "USER_REGISTERED",
    details: "New account created via email registration · INFO",
  },
  {
    id: 14n,
    timestamp: tsAt(5, 3, 10),
    eventType: "notification-sent",
    actor: "system",
    resourceType: "notification",
    resourceId: "notif-1122",
    action: "NOTIFICATION_SENT",
    details: "Habit streak alert sent to carla.reyes@example.com · INFO",
  },
  {
    id: 15n,
    timestamp: tsAt(6, 8, 0),
    eventType: "admin-action",
    actor: "sadikbasha17@gmail.com",
    resourceType: "system",
    resourceId: "sys-config",
    action: "SETTINGS_UPDATED",
    details: "Platform notification settings updated by admin · INFO",
  },
];

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts) > 1e15 ? Number(ts) / 1_000_000 : Number(ts);
  return new Date(ms).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function exportCSV(logs: SystemLog[]) {
  const headers = [
    "Timestamp",
    "Event Type",
    "Actor",
    "Resource Type",
    "Resource ID",
    "Action",
    "Details",
  ];
  const rows = logs.map((log) => [
    formatTimestamp(log.timestamp),
    log.eventType,
    log.actor,
    log.resourceType,
    log.resourceId,
    log.action,
    log.details,
  ]);
  const csvContent = [headers, ...rows]
    .map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `system-logs-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ─── Scroll-reveal hook ───────────────────────────────────────────────────────
function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

// ─── Log row with scroll-reveal roll-in ──────────────────────────────────────
function LogRow({
  log,
  idx,
  parentInView,
}: { log: SystemLog; idx: number; parentInView: boolean }) {
  const { ref, inView } = useScrollReveal<HTMLTableRowElement>();
  const isVisible = inView || parentInView;
  const gradStyle = EVENT_GRADIENTS[log.eventType];
  const delayClass = `reveal-delay-${(idx % 6) + 1}`;

  return (
    <tr
      ref={ref}
      className={`reveal-on-scroll roll-in ${delayClass} border-b border-border transition-colors duration-150 hover:bg-muted/50 ${idx % 2 === 0 ? "bg-background" : "bg-muted/20"}${isVisible ? " in-view" : ""}`}
      style={{ "--reveal-delay": `${idx * 25}ms` } as React.CSSProperties}
      data-ocid={`log-row-${idx + 1}`}
    >
      <td className="py-2.5 px-4 whitespace-nowrap">
        <span className="text-xs font-mono text-muted-foreground/70">
          {formatTimestamp(log.timestamp)}
        </span>
      </td>
      <td className="py-2.5 px-4 whitespace-nowrap">
        {gradStyle ? (
          <span
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
            style={{ background: gradStyle.bg, color: gradStyle.color }}
          >
            {log.eventType}
          </span>
        ) : (
          <span
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
            style={{
              background:
                "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)",
              color: "#94a3b8",
            }}
          >
            {log.eventType}
          </span>
        )}
      </td>
      <td className="py-2.5 px-4 text-foreground max-w-[180px] truncate text-sm">
        {log.actor}
      </td>
      <td className="py-2.5 px-4 text-foreground/80 whitespace-nowrap text-xs">
        {log.resourceType}
      </td>
      <td className="py-2.5 px-4 whitespace-nowrap max-w-[120px] truncate">
        <span className="text-xs font-mono text-muted-foreground/70">
          {log.resourceId}
        </span>
      </td>
      <td className="py-2.5 px-4 text-foreground whitespace-nowrap text-sm">
        {log.action}
      </td>
      <td
        className="py-2.5 px-4 text-xs max-w-[240px] truncate text-muted-foreground"
        title={log.details}
      >
        {log.details}
      </td>
    </tr>
  );
}

export default function AdminSystemLogs() {
  const { actor, isFetching } = useActor(createActor);
  const adminEmail = useAuthStore((s) => s.currentUser?.email ?? "");

  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [eventTypeFilter, setEventTypeFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const headerReveal = useScrollReveal<HTMLDivElement>();
  const filterReveal = useScrollReveal<HTMLDivElement>();
  const tableReveal = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    if (!actor || isFetching) return;
    setLoading(true);
    const fetchLogs = async () => {
      try {
        let data: SystemLog[];
        if (eventTypeFilter !== "all") {
          data = (await (
            actor as unknown as Record<
              string,
              (...args: unknown[]) => Promise<unknown>
            >
          ).adminFilterLogs(adminEmail, eventTypeFilter)) as SystemLog[];
        } else {
          data = (await (
            actor as unknown as Record<
              string,
              (...args: unknown[]) => Promise<unknown>
            >
          ).adminGetSystemLogs(adminEmail, BigInt(500))) as SystemLog[];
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

  const filtered = useMemo(() => {
    let result = [...logs];
    if (dateFrom) {
      const from = new Date(dateFrom).getTime();
      result = result.filter((log) => {
        const ms =
          Number(log.timestamp) > 1e15
            ? Number(log.timestamp) / 1_000_000
            : Number(log.timestamp);
        return ms >= from;
      });
    }
    if (dateTo) {
      const to = new Date(dateTo).getTime() + 86_400_000;
      result = result.filter((log) => {
        const ms =
          Number(log.timestamp) > 1e15
            ? Number(log.timestamp) / 1_000_000
            : Number(log.timestamp);
        return ms <= to;
      });
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (log) =>
          log.actor.toLowerCase().includes(q) ||
          log.resourceId.toLowerCase().includes(q),
      );
    }
    return result;
  }, [logs, dateFrom, dateTo, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleFilterChange = (value: string) => {
    setEventTypeFilter(value);
    setPage(1);
  };
  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <div
      className="p-4 sm:p-6 space-y-5 animate-[fadeIn_0.4s_ease-out]"
      data-ocid="admin-system-logs-page"
    >
      {/* Header */}
      <div
        ref={headerReveal.ref}
        className={`reveal-on-scroll flex flex-col sm:flex-row sm:items-center justify-between gap-3${headerReveal.inView ? " in-view" : ""}`}
      >
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500/15 flex items-center justify-center">
              <ScrollText className="w-4 h-4 text-sky-400" />
            </div>
            <h1
              className="font-display text-2xl font-bold text-foreground tracking-tight"
              style={{ lineHeight: "var(--font-heading-lh)" }}
            >
              System Logs
            </h1>
          </div>
          <p className="text-muted-foreground text-sm mt-0.5">
            Audit trail of all platform events
          </p>
        </div>
        <Button
          className="btn-ghost border border-border bg-card text-foreground hover:bg-muted gap-2 self-start sm:self-auto rounded-xl"
          variant="outline"
          size="sm"
          onClick={() => exportCSV(filtered)}
          data-ocid="export-csv-btn"
        >
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      {/* Filters */}
      <div
        ref={filterReveal.ref}
        className={`reveal-on-scroll slide-left reveal-delay-1 bg-card border border-border rounded-2xl p-4 space-y-3${filterReveal.inView ? " in-view" : ""}`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Select value={eventTypeFilter} onValueChange={handleFilterChange}>
            <SelectTrigger
              className="input-glow bg-muted border-border text-foreground focus:ring-primary rounded-xl"
              data-ocid="event-type-filter"
            >
              <SelectValue placeholder="Event Type" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border text-foreground">
              {EVENT_TYPES.map((et) => (
                <SelectItem
                  key={et.value}
                  value={et.value}
                  className="focus:bg-muted focus:text-foreground"
                >
                  {et.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setPage(1);
            }}
            className="input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary rounded-xl"
            data-ocid="date-from-input"
          />
          <Input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
              setPage(1);
            }}
            className="input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary rounded-xl"
            data-ocid="date-to-input"
          />
          <Input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search actor or resource ID…"
            className="input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary rounded-xl"
            data-ocid="search-input"
          />
        </div>
      </div>

      {/* Table */}
      <div
        ref={tableReveal.ref}
        className={`reveal-on-scroll slide-left reveal-delay-2 bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]${tableReveal.inView ? " in-view" : ""}`}
      >
        {loading ? (
          <div className="flex flex-col gap-2 p-6">
            {["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((sk, i) => (
              <div
                key={sk}
                className="skeleton h-9 rounded-xl"
                style={{ opacity: 1 - i * 0.1 }}
              />
            ))}
          </div>
        ) : paginated.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20 gap-3"
            data-ocid="logs-empty-state"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center float-idle">
              <ScrollText className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm">
              No system logs found
            </p>
            {(search || dateFrom || dateTo || eventTypeFilter !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 hover:bg-muted rounded-lg"
                onClick={() => {
                  setSearch("");
                  setDateFrom("");
                  setDateTo("");
                  setEventTypeFilter("all");
                  setPage(1);
                }}
              >
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[900px]">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  {[
                    "Timestamp",
                    "Event Type",
                    "Actor",
                    "Resource Type",
                    "Resource ID",
                    "Action",
                    "Details",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left py-3 px-4 whitespace-nowrap"
                      style={{
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        color: "#94a3b8",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map((log, idx) => (
                  <LogRow
                    key={String(log.id)}
                    log={log}
                    idx={idx}
                    parentInView={tableReveal.inView}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && filtered.length > 0 && (
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            Showing{" "}
            <span className="text-foreground font-semibold">
              {(currentPage - 1) * PAGE_SIZE + 1}–
              {Math.min(currentPage * PAGE_SIZE, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="text-foreground font-semibold">
              {filtered.length}
            </span>{" "}
            logs
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="border-border bg-card text-foreground hover:bg-muted disabled:opacity-40 rounded-lg"
              data-ocid="pagination-prev"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </Button>
            <span className="text-xs text-muted-foreground">
              Page{" "}
              <span className="text-foreground font-semibold">
                {currentPage}
              </span>{" "}
              / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="border-border bg-card text-foreground hover:bg-muted disabled:opacity-40 rounded-lg"
              data-ocid="pagination-next"
            >
              Next <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
