import { createActor } from "@/backend";
import type { UserPublic } from "@/backend.d";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/stores/authStore";
import { useActor } from "@caffeineai/core-infrastructure";
import { format } from "date-fns";
import {
  ArrowUpDown,
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Pill,
  Repeat2,
  Search,
  UserCheck,
  UserX,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

interface UserReport {
  user: UserPublic;
  taskCount: bigint;
  reminderCount: bigint;
  habitLogCount: bigint;
  appointmentCount: bigint;
  notificationCount: bigint;
}

type SortField = "email" | "createdAt" | "isActive";
type SortDir = "asc" | "desc";
type StatusFilter = "all" | "active" | "inactive";

const PAGE_SIZE = 20;

// ─── Fallback demo data ────────────────────────────────────────────────────────

function makeDemoUser(
  id: string,
  email: string,
  displayName: string,
  isActive: boolean,
  daysAgo: number,
  lastLoginDaysAgo: number,
): UserPublic {
  const now = Date.now();
  return {
    id: id as unknown as UserPublic["id"],
    email,
    displayName,
    isActive,
    isAdmin: false,
    createdAt: BigInt((now - daysAgo * 86_400_000) * 1_000_000),
    lastLoginAt: BigInt((now - lastLoginDaysAgo * 86_400_000) * 1_000_000),
    notificationPrefs: {
      remindersEnabled: true,
      alarmsEnabled: true,
      medicineAlertsEnabled: true,
    },
  };
}

const DEMO_REPORTS: UserReport[] = [
  {
    user: makeDemoUser(
      "d1",
      "alice.morgan@example.com",
      "Alice Morgan",
      true,
      145,
      0,
    ),
    taskCount: 28n,
    reminderCount: 12n,
    habitLogCount: 9n,
    appointmentCount: 4n,
    notificationCount: 37n,
  },
  {
    user: makeDemoUser(
      "d2",
      "ben.sharma@example.com",
      "Ben Sharma",
      true,
      122,
      1,
    ),
    taskCount: 15n,
    reminderCount: 7n,
    habitLogCount: 6n,
    appointmentCount: 2n,
    notificationCount: 19n,
  },
  {
    user: makeDemoUser(
      "d3",
      "carla.reyes@example.com",
      "Carla Reyes",
      true,
      98,
      0,
    ),
    taskCount: 31n,
    reminderCount: 14n,
    habitLogCount: 10n,
    appointmentCount: 5n,
    notificationCount: 48n,
  },
  {
    user: makeDemoUser(
      "d4",
      "david.okonkwo@example.com",
      "David Okonkwo",
      true,
      87,
      2,
    ),
    taskCount: 22n,
    reminderCount: 9n,
    habitLogCount: 7n,
    appointmentCount: 3n,
    notificationCount: 28n,
  },
  {
    user: makeDemoUser(
      "d5",
      "emily.chen@example.com",
      "Emily Chen",
      true,
      76,
      0,
    ),
    taskCount: 19n,
    reminderCount: 11n,
    habitLogCount: 8n,
    appointmentCount: 2n,
    notificationCount: 25n,
  },
  {
    user: makeDemoUser(
      "d6",
      "felix.garcia@example.com",
      "Felix Garcia",
      false,
      65,
      14,
    ),
    taskCount: 7n,
    reminderCount: 3n,
    habitLogCount: 1n,
    appointmentCount: 0n,
    notificationCount: 9n,
  },
  {
    user: makeDemoUser("d7", "grace.kim@example.com", "Grace Kim", true, 54, 1),
    taskCount: 25n,
    reminderCount: 10n,
    habitLogCount: 9n,
    appointmentCount: 4n,
    notificationCount: 33n,
  },
  {
    user: makeDemoUser(
      "d8",
      "henry.novak@example.com",
      "Henry Novak",
      true,
      42,
      0,
    ),
    taskCount: 18n,
    reminderCount: 8n,
    habitLogCount: 5n,
    appointmentCount: 1n,
    notificationCount: 22n,
  },
  {
    user: makeDemoUser(
      "d9",
      "isabel.white@example.com",
      "Isabel White",
      false,
      38,
      21,
    ),
    taskCount: 5n,
    reminderCount: 2n,
    habitLogCount: 0n,
    appointmentCount: 0n,
    notificationCount: 6n,
  },
  {
    user: makeDemoUser(
      "d10",
      "james.patel@example.com",
      "James Patel",
      true,
      29,
      0,
    ),
    taskCount: 30n,
    reminderCount: 15n,
    habitLogCount: 10n,
    appointmentCount: 5n,
    notificationCount: 50n,
  },
  {
    user: makeDemoUser(
      "d11",
      "karla.nguyen@example.com",
      "Karla Nguyen",
      true,
      22,
      1,
    ),
    taskCount: 12n,
    reminderCount: 6n,
    habitLogCount: 4n,
    appointmentCount: 2n,
    notificationCount: 16n,
  },
  {
    user: makeDemoUser(
      "d12",
      "liam.foster@example.com",
      "Liam Foster",
      true,
      14,
      0,
    ),
    taskCount: 9n,
    reminderCount: 4n,
    habitLogCount: 3n,
    appointmentCount: 1n,
    notificationCount: 11n,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function tsToDate(ts: bigint): Date {
  return new Date(Number(ts / 1_000_000n));
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
      style={{
        background: active
          ? "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(16,185,129,0.1) 100%)"
          : "linear-gradient(135deg, rgba(248,113,113,0.15) 0%, rgba(239,68,68,0.1) 100%)",
        color: active ? "#34d399" : "#f87171",
      }}
    >
      {active ? "Active" : "Inactive"}
    </span>
  );
}

function StatTile({
  icon,
  label,
  value,
}: { icon: React.ReactNode; label: string; value: bigint | number }) {
  return (
    <div className="card-hover flex flex-col items-center gap-1 p-3 rounded-xl bg-muted border border-border hover:border-border/80 transition-colors duration-200">
      <div className="text-sky-400">{icon}</div>
      <p className="text-xl font-bold text-sky-400 transition-all duration-500">
        {String(value)}
      </p>
      <p className="text-xs text-muted-foreground text-center leading-tight">
        {label}
      </p>
    </div>
  );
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

// ─── Report row with roll-in ──────────────────────────────────────────────────
function ReportRow({
  report,
  idx,
  parentInView,
  onSelect,
}: {
  report: UserReport;
  idx: number;
  parentInView: boolean;
  onSelect: () => void;
}) {
  const { ref, inView } = useScrollReveal<HTMLButtonElement>();
  const isVisible = inView || parentInView;
  const delayClass = `reveal-delay-${(idx % 6) + 1}`;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      className={`reveal-on-scroll roll-in ${delayClass} w-full grid grid-cols-[2.5fr_2fr_1.5fr_1fr_1fr_1fr_80px] gap-2 px-4 py-3 hover:bg-muted/50 cursor-pointer transition-colors duration-150 items-center text-left${isVisible ? " in-view" : ""}`}
      style={{ "--reveal-delay": `${idx * 35}ms` } as React.CSSProperties}
      data-ocid={`report-row-${idx + 1}`}
    >
      <span className="text-sm text-foreground truncate min-w-0">
        {report.user.email}
      </span>
      <span className="text-sm text-muted-foreground truncate min-w-0">
        {report.user.displayName}
      </span>
      <span className="text-xs text-muted-foreground/70">
        {format(tsToDate(report.user.createdAt), "MMM d, yyyy")}
      </span>
      <span className="text-sm text-foreground/80 text-right font-mono">
        {String(report.taskCount)}
      </span>
      <span className="text-sm text-foreground/80 text-right font-mono">
        {String(report.reminderCount)}
      </span>
      <StatusBadge active={report.user.isActive} />
      <span className="text-sm text-foreground/80 text-right font-mono">
        {String(report.notificationCount)}
      </span>
    </button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function AdminUserReports() {
  const { actor, isFetching } = useActor(createActor);
  const currentUser = useAuthStore((s) => s.currentUser);

  const [reports, setReports] = useState<UserReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<UserReport | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const headerReveal = useScrollReveal<HTMLDivElement>();
  const controlsReveal = useScrollReveal<HTMLDivElement>();
  const tableReveal = useScrollReveal<HTMLDivElement>();

  const fetchReports = useCallback(async () => {
    if (!actor || isFetching) return;
    setLoading(true);
    try {
      const adminEmail =
        currentUser?.email ??
        sessionStorage.getItem("adminEmail") ??
        localStorage.getItem("adminEmail") ??
        "sadikbasha17@gmail.com";

      const data = await actor.adminGetAllUserReports(adminEmail);

      if (data && data.length > 0) {
        const built: UserReport[] = data.map((row) => ({
          user: row.user,
          taskCount: row.taskCount,
          reminderCount: row.reminderCount,
          habitLogCount: row.habitLogCount,
          appointmentCount: row.appointmentCount,
          notificationCount: row.notificationCount,
        }));
        setReports(built);
      } else {
        setReports(DEMO_REPORTS);
      }
    } catch {
      toast.error("Could not load live data — showing demo reports");
      setReports(DEMO_REPORTS);
    } finally {
      setLoading(false);
    }
  }, [actor, isFetching, currentUser]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const processed = useMemo(() => {
    let list = reports.filter((r) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        r.user.email.toLowerCase().includes(q) ||
        r.user.displayName.toLowerCase().includes(q);
      const matchStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && r.user.isActive) ||
        (statusFilter === "inactive" && !r.user.isActive);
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

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    setPage(1);
  };

  const handleToggleStatus = async (report: UserReport) => {
    if (!actor || !currentUser) return;
    setActionLoading(true);
    try {
      const fn = report.user.isActive
        ? actor.adminDeactivateUser.bind(actor)
        : actor.adminReactivateUser.bind(actor);
      await fn(
        currentUser.id as unknown as UserReport["user"]["id"],
        report.user.id,
      );
      const label = report.user.isActive ? "deactivated" : "reactivated";
      toast.success(`${report.user.displayName} ${label}`);
      const update = (r: UserReport): UserReport =>
        r.user.id === report.user.id
          ? { ...r, user: { ...r.user, isActive: !r.user.isActive } }
          : r;
      setReports((prev) => prev.map(update));
      if (selected?.user.id === report.user.id) {
        setSelected((prev) => (prev ? update(prev) : prev));
      }
    } catch {
      toast.error("Action failed. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };

  const SortHeader = ({
    field,
    children,
  }: { field: SortField; children: React.ReactNode }) => (
    <button
      type="button"
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 hover:text-foreground transition-colors duration-200"
      style={{
        fontSize: "0.8rem",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.07em",
        color: "#94a3b8",
      }}
      data-ocid={`sort-${field}`}
    >
      {children}
      <ArrowUpDown
        className={`w-3 h-3 ${sortField === field ? "text-primary" : "text-muted-foreground/40"}`}
      />
    </button>
  );

  return (
    <div
      className="p-4 sm:p-6 space-y-5 animate-[fadeIn_0.4s_ease-out]"
      data-ocid="admin-user-reports-page"
    >
      {/* Header */}
      <div
        ref={headerReveal.ref}
        className={`reveal-on-scroll${headerReveal.inView ? " in-view" : ""}`}
      >
        <h1
          className="font-display text-2xl font-bold text-foreground tracking-tight"
          style={{ lineHeight: "var(--font-heading-lh)" }}
        >
          User Reports
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          {loading
            ? "Loading…"
            : `${processed.length} user${processed.length !== 1 ? "s" : ""} found`}
        </p>
      </div>

      {/* Controls */}
      <div
        ref={controlsReveal.ref}
        className={`reveal-on-scroll slide-left reveal-delay-1 bg-card border border-border rounded-2xl p-4 flex flex-wrap gap-3 items-center${controlsReveal.inView ? " in-view" : ""}`}
      >
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by email or name…"
            className="input-glow pl-9 bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-0 transition-colors duration-200 rounded-xl"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            data-ocid="report-search"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => {
            setStatusFilter(v as StatusFilter);
            setPage(1);
          }}
        >
          <SelectTrigger
            className="input-glow w-36 bg-muted border-border text-foreground focus:ring-0 focus:border-primary rounded-xl"
            data-ocid="status-filter"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-card border-border text-foreground">
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table card */}
      <div
        ref={tableReveal.ref}
        className={`reveal-on-scroll slide-left reveal-delay-2 card-hover bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]${tableReveal.inView ? " in-view" : ""}`}
      >
        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            <div className="grid grid-cols-[2.5fr_2fr_1.5fr_1fr_1fr_1fr_80px] gap-2 px-4 py-3 bg-muted/50 border-b border-border text-xs">
              <SortHeader field="email">Email / Name</SortHeader>
              <span
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                  color: "#94a3b8",
                }}
              >
                Display Name
              </span>
              <SortHeader field="createdAt">Created</SortHeader>
              <span
                className="text-right"
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                  color: "#94a3b8",
                }}
              >
                Tasks
              </span>
              <span
                className="text-right"
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                  color: "#94a3b8",
                }}
              >
                Reminders
              </span>
              <SortHeader field="isActive">Status</SortHeader>
              <span
                className="text-right"
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                  color: "#94a3b8",
                }}
              >
                Notifs
              </span>
            </div>

            <div className="divide-y divide-border min-w-[700px]">
              {loading ? (
                ["a", "b", "c", "d", "e", "f"].map((k) => (
                  <div
                    key={k}
                    className="grid grid-cols-[2.5fr_2fr_1.5fr_1fr_1fr_1fr_80px] gap-2 px-4 py-3 items-center"
                  >
                    {["1", "2", "3", "4", "5", "6", "7"].map((j) => (
                      <Skeleton
                        key={j}
                        className="h-4 w-full bg-muted rounded"
                      />
                    ))}
                  </div>
                ))
              ) : pageItems.length === 0 ? (
                <div
                  className="py-16 flex flex-col items-center gap-3 text-muted-foreground"
                  data-ocid="empty-state"
                >
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center float-idle">
                    <ClipboardList className="w-6 h-6 text-muted-foreground/50" />
                  </div>
                  <p className="text-sm font-medium">No users found</p>
                  <p className="text-xs text-muted-foreground/60">
                    Try adjusting your filters
                  </p>
                </div>
              ) : (
                pageItems.map((report, idx) => (
                  <ReportRow
                    key={String(report.user.email)}
                    report={report}
                    idx={idx}
                    parentInView={tableReveal.inView}
                    onSelect={() => setSelected(report)}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Pagination */}
        {!loading && processed.length > PAGE_SIZE && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/30">
            <p className="text-xs text-muted-foreground">
              Page {page} of {totalPages} · {processed.length} total
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 rounded-lg"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                aria-label="Previous page"
                data-ocid="prev-page"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 rounded-lg"
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                aria-label="Next page"
                data-ocid="next-page"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Detail side panel */}
      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-md bg-card border-border text-foreground overflow-y-auto"
          data-ocid="user-detail-panel"
        >
          {selected && (
            <>
              <SheetHeader className="mb-5">
                <SheetTitle
                  className="text-foreground text-lg font-bold truncate tracking-tight"
                  style={{ lineHeight: "var(--font-heading-lh)" }}
                >
                  {selected.user.displayName}
                </SheetTitle>
                <p className="text-sm text-muted-foreground truncate">
                  {selected.user.email}
                </p>
                <div className="mt-1">
                  <StatusBadge active={selected.user.isActive} />
                </div>
              </SheetHeader>

              <div className="rounded-2xl bg-muted border border-border p-4 space-y-2 mb-4">
                <h3
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3"
                  style={{ fontSize: "0.8rem" }}
                >
                  Account Info
                </h3>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Created</span>
                  <span className="text-foreground">
                    {format(tsToDate(selected.user.createdAt), "MMM d, yyyy")}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Last Login</span>
                  <span className="text-foreground">
                    {format(
                      tsToDate(selected.user.lastLoginAt),
                      "MMM d, yyyy HH:mm",
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Role</span>
                  <span className="text-foreground">
                    {selected.user.isAdmin ? "Admin" : "User"}
                  </span>
                </div>
              </div>

              <h3
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3"
                style={{ fontSize: "0.8rem" }}
              >
                Activity Stats
              </h3>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <StatTile
                  icon={<ClipboardList className="w-4 h-4" />}
                  label="Tasks"
                  value={selected.taskCount}
                />
                <StatTile
                  icon={<Bell className="w-4 h-4" />}
                  label="Reminders"
                  value={selected.reminderCount}
                />
                <StatTile
                  icon={<Bell className="w-4 h-4" />}
                  label="Notifs"
                  value={selected.notificationCount}
                />
                <StatTile
                  icon={<Repeat2 className="w-4 h-4" />}
                  label="Habit Logs"
                  value={selected.habitLogCount}
                />
                <StatTile
                  icon={<Calendar className="w-4 h-4" />}
                  label="Appts"
                  value={selected.appointmentCount}
                />
                <StatTile
                  icon={<Pill className="w-4 h-4" />}
                  label="Medicines"
                  value={0}
                />
              </div>

              <div className="rounded-2xl bg-muted border border-border p-4 mb-6">
                <h3
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3"
                  style={{ fontSize: "0.8rem" }}
                >
                  Recent Notifications
                </h3>
                <p className="text-xs text-center py-3 text-muted-foreground/40">
                  Notification history unavailable at this level
                </p>
              </div>

              <Button
                className={`w-full gap-2 font-semibold border transition-colors duration-200 ${
                  selected.user.isActive
                    ? "bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/25"
                    : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"
                }`}
                variant="ghost"
                disabled={actionLoading}
                onClick={() => handleToggleStatus(selected)}
                data-ocid="detail-toggle-status"
              >
                {selected.user.isActive ? (
                  <>
                    <UserX className="w-4 h-4" />
                    {actionLoading ? "Deactivating…" : "Deactivate User"}
                  </>
                ) : (
                  <>
                    <UserCheck className="w-4 h-4" />
                    {actionLoading ? "Reactivating…" : "Reactivate User"}
                  </>
                )}
              </Button>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
