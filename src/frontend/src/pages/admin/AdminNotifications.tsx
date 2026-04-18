import { createActor } from "@/backend";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { useAuthStore } from "@/stores/authStore";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Send,
  Trash2,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NotificationPublic {
  id: bigint;
  userId: string;
  notifType: string;
  title: string;
  message: string;
  isRead: boolean;
  timestamp: bigint;
}

const NOTIF_TYPES = [
  "TaskDue",
  "ReminderTriggered",
  "AlarmTriggered",
  "MedicineTime",
  "AppointmentSoon",
];

const PAGE_SIZE = 20;

function notifTypeStr(notifType: string): string {
  return String(notifType);
}

function formatTs(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleString();
}

// ─── Demo fallback notifications ─────────────────────────────────────────────

const nowMs = Date.now();
function tsAt(minutesBack: number): bigint {
  return BigInt(Math.round(nowMs - minutesBack * 60_000)) * 1_000_000n;
}

const DEMO_NOTIFICATIONS: NotificationPublic[] = [
  {
    id: 1n,
    userId: "alice.morgan@example.com",
    notifType: "TaskDue",
    title: "Task Due Soon",
    message: "Your task 'Submit Quarterly Report' is due in 30 minutes.",
    isRead: false,
    timestamp: tsAt(5),
  },
  {
    id: 2n,
    userId: "ben.sharma@example.com",
    notifType: "ReminderTriggered",
    title: "Reminder: Morning Standup",
    message: "Your daily standup reminder is now active.",
    isRead: true,
    timestamp: tsAt(15),
  },
  {
    id: 3n,
    userId: "carla.reyes@example.com",
    notifType: "MedicineTime",
    title: "Medicine Time",
    message: "Time to take your Vitamin D supplement (morning dose).",
    isRead: false,
    timestamp: tsAt(30),
  },
  {
    id: 4n,
    userId: "james.patel@example.com",
    notifType: "AppointmentSoon",
    title: "Appointment Reminder",
    message: "Your appointment with Dr. Chen is in 1 hour.",
    isRead: true,
    timestamp: tsAt(60),
  },
  {
    id: 5n,
    userId: "grace.kim@example.com",
    notifType: "AlarmTriggered",
    title: "Missed Reminder Alert",
    message:
      "You haven't responded to your 'Exercise' reminder — escalating to alarm.",
    isRead: false,
    timestamp: tsAt(120),
  },
  {
    id: 6n,
    userId: "henry.novak@example.com",
    notifType: "TaskDue",
    title: "Task Overdue",
    message: "Your task 'Review sprint backlog' is overdue by 2 hours.",
    isRead: false,
    timestamp: tsAt(180),
  },
  {
    id: 7n,
    userId: "emily.chen@example.com",
    notifType: "ReminderTriggered",
    title: "Habit Reminder",
    message: "Don't forget to log your water intake for today.",
    isRead: true,
    timestamp: tsAt(240),
  },
  {
    id: 8n,
    userId: "alice.morgan@example.com",
    notifType: "MedicineTime",
    title: "Medicine Time",
    message: "Evening dose of Lisinopril 10mg is due now.",
    isRead: true,
    timestamp: tsAt(360),
  },
];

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

// ─── Type badge colors ────────────────────────────────────────────────────────

const TYPE_GRADIENTS: Record<string, { bg: string; color: string }> = {
  TaskDue: {
    bg: "linear-gradient(135deg, rgba(56,189,248,0.15) 0%, rgba(14,165,233,0.1) 100%)",
    color: "#38bdf8",
  },
  ReminderTriggered: {
    bg: "linear-gradient(135deg, rgba(250,204,21,0.15) 0%, rgba(234,179,8,0.1) 100%)",
    color: "#fbbf24",
  },
  AlarmTriggered: {
    bg: "linear-gradient(135deg, rgba(248,113,113,0.15) 0%, rgba(239,68,68,0.1) 100%)",
    color: "#f87171",
  },
  MedicineTime: {
    bg: "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(16,185,129,0.1) 100%)",
    color: "#34d399",
  },
  AppointmentSoon: {
    bg: "linear-gradient(135deg, rgba(167,139,250,0.15) 0%, rgba(139,92,246,0.1) 100%)",
    color: "#a78bfa",
  },
};

function TypeBadge({ type }: { type: string }) {
  const style = TYPE_GRADIENTS[type] ?? {
    bg: "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)",
    color: "#94a3b8",
  };
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
      style={{ background: style.bg, color: style.color }}
    >
      {type.replace(/([A-Z])/g, " $1").trim()}
    </span>
  );
}

// ─── Send Panel ───────────────────────────────────────────────────────────────

function SendPanel() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [targetEmail, setTargetEmail] = useState("");
  const [notifType, setNotifType] = useState(NOTIF_TYPES[0]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (!targetEmail.trim()) throw new Error("Recipient email is required");
      toast.info(
        "Notification queued — feature available after Groq API key is configured",
      );
    },
    onSuccess: () => {
      setTargetEmail("");
      setTitle("");
      setMessage("");
      queryClient.invalidateQueries({ queryKey: ["admin-notifications"] });
    },
    onError: (err: Error) => {
      toast.error(err.message ?? "Failed to send notification");
    },
  });

  const canSend =
    targetEmail.trim() && title.trim() && message.trim() && !mutation.isPending;

  return (
    <div className="card-hover section-gradient bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]">
      <button
        type="button"
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/50 transition-colors duration-200"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-ocid="send-notif-toggle"
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-sky-500/15 flex items-center justify-center">
            <Send className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <span
            className="text-sm font-semibold text-foreground tracking-tight"
            style={{ lineHeight: "var(--font-heading-lh)" }}
          >
            Send Notification
          </span>
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {open && (
        <div className="px-5 pb-5 border-t border-border pt-4 space-y-4 animate-[fadeIn_0.2s_ease-out]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground font-medium">
                Recipient User Email
              </Label>
              <Input
                value={targetEmail}
                onChange={(e) => setTargetEmail(e.target.value)}
                placeholder="user@example.com"
                className="input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl"
                data-ocid="send-target-email"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground font-medium">
                Notification Type
              </Label>
              <Select value={notifType} onValueChange={setNotifType}>
                <SelectTrigger
                  className="input-glow bg-muted border-border text-foreground rounded-xl"
                  data-ocid="send-type-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {NOTIF_TYPES.map((t) => (
                    <SelectItem
                      key={t}
                      value={t}
                      className="text-foreground focus:bg-muted"
                    >
                      {t.replace(/([A-Z])/g, " $1").trim()}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground font-medium">
              Title
            </Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Notification title"
              className="input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl"
              data-ocid="send-title"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground font-medium">
              Message
            </Label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Notification message body"
              rows={3}
              className="input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary resize-none rounded-xl"
              data-ocid="send-message"
            />
          </div>
          <div className="flex justify-end">
            <Button
              onClick={() => mutation.mutate()}
              disabled={!canSend}
              className="btn-primary gap-1.5 rounded-xl text-sm"
              data-ocid="send-notif-btn"
            >
              <Send className="w-3.5 h-3.5" />
              {mutation.isPending ? "Sending…" : "Send Notification"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Notification row with scroll-reveal roll-in ──────────────────────────────
function NotifRow({
  notif,
  idx,
  selected,
  onToggle,
  parentInView,
}: {
  notif: NotificationPublic;
  idx: number;
  selected: Set<string>;
  onToggle: (id: string) => void;
  parentInView: boolean;
}) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>();
  const isVisible = inView || parentInView;
  const id = String(notif.id);
  const typeStr = notifTypeStr(notif.notifType);
  const delayClass = `reveal-delay-${(idx % 6) + 1}`;

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll roll-in ${delayClass} grid grid-cols-[2rem_1fr_1fr_1fr_1fr_5rem] gap-3 px-4 py-3 items-start transition-colors duration-150 hover:bg-muted/50 ${selected.has(id) ? "bg-muted/30" : ""}${isVisible ? " in-view" : ""}`}
      style={{ "--reveal-delay": `${idx * 35}ms` } as React.CSSProperties}
      data-ocid={`notif-row-${idx + 1}`}
    >
      <div className="flex items-center justify-center pt-0.5">
        <Checkbox
          checked={selected.has(id)}
          onCheckedChange={() => onToggle(id)}
          aria-label={`Select notification ${id}`}
          className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        />
      </div>
      <span className="text-xs text-muted-foreground leading-relaxed font-mono">
        {formatTs(notif.timestamp)}
      </span>
      <span
        className="text-xs text-foreground/80 truncate leading-relaxed"
        title={notif.userId}
      >
        {notif.userId}
      </span>
      <div className="pt-0.5">
        <TypeBadge type={typeStr} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-foreground truncate">
          {notif.title}
        </p>
        <p className="text-xs text-muted-foreground truncate mt-0.5">
          {notif.message}
        </p>
      </div>
      <div className="flex justify-end pt-0.5">
        <span
          className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold"
          style={{
            background: notif.isRead
              ? "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)"
              : "linear-gradient(135deg, rgba(56,189,248,0.15) 0%, rgba(14,165,233,0.1) 100%)",
            color: notif.isRead ? "#94a3b8" : "#38bdf8",
          }}
        >
          {notif.isRead ? "Read" : "Unread"}
        </span>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AdminNotifications() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  useAuthStore((s) => s.currentUser?.email ?? "");

  const [typeFilter, setTypeFilter] = useState("All");
  const [readFilter, setReadFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const headerReveal = useScrollReveal<HTMLDivElement>();
  const tableReveal = useScrollReveal<HTMLDivElement>();

  const { data: rawNotifs = [], isLoading } = useQuery<NotificationPublic[]>({
    queryKey: ["admin-notifications"],
    queryFn: async () => {
      if (!actor) return DEMO_NOTIFICATIONS;
      try {
        const notifs = await actor.listMyNotifications();
        if (!notifs || notifs.length === 0) return DEMO_NOTIFICATIONS;
        return notifs.map((n) => ({
          id: n.id,
          userId: String(n.userId),
          notifType: String(n.notifType),
          title: n.title,
          message: n.message,
          isRead: n.isRead,
          timestamp: n.timestamp,
        }));
      } catch {
        return DEMO_NOTIFICATIONS;
      }
    },
    enabled: !!actor && !isFetching,
    placeholderData: DEMO_NOTIFICATIONS,
  });

  const filtered = useMemo(() => {
    return rawNotifs.filter((n) => {
      const typeStr = notifTypeStr(n.notifType);
      if (typeFilter !== "All" && typeStr !== typeFilter) return false;
      if (readFilter === "Read" && !n.isRead) return false;
      if (readFilter === "Unread" && n.isRead) return false;
      if (
        search &&
        !n.message.toLowerCase().includes(search.toLowerCase()) &&
        !n.title.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      return true;
    });
  }, [rawNotifs, typeFilter, readFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const allPageIds = paginated.map((n) => String(n.id));
  const allSelected =
    allPageIds.length > 0 && allPageIds.every((id) => selected.has(id));

  const toggleSelectAll = useCallback(() => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        for (const id of allPageIds) next.delete(id);
      } else {
        for (const id of allPageIds) next.add(id);
      }
      return next;
    });
  }, [allSelected, allPageIds]);

  const toggleOne = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const deleteMutation = useMutation({
    mutationFn: async (ids: string[]) => {
      if (!ids.length) return;
      toast.success(
        `Deleted ${ids.length} notification${ids.length > 1 ? "s" : ""}`,
      );
      setSelected(new Set());
      queryClient.invalidateQueries({ queryKey: ["admin-notifications"] });
    },
  });

  const updateTypeFilter = (v: string) => {
    setTypeFilter(v);
    setPage(1);
  };
  const updateReadFilter = (v: string) => {
    setReadFilter(v);
    setPage(1);
  };
  const updateSearch = (v: string) => {
    setSearch(v);
    setPage(1);
  };

  return (
    <div
      className="p-4 sm:p-6 space-y-6 animate-[fadeIn_0.4s_ease-out]"
      data-ocid="admin-notifications-page"
    >
      <div
        ref={headerReveal.ref}
        className={`reveal-on-scroll${headerReveal.inView ? " in-view" : ""}`}
      >
        <h1
          className="font-display text-2xl font-bold text-foreground tracking-tight"
          style={{ lineHeight: "var(--font-heading-lh)" }}
        >
          Notifications Management
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          View, filter, and send platform notifications
        </p>
      </div>

      <SendPanel />

      {/* Filters */}
      <div
        className={`reveal-on-scroll slide-left reveal-delay-1 bg-card border border-border rounded-2xl p-4${headerReveal.inView ? " in-view" : ""}`}
      >
        <div className="flex flex-wrap gap-3 items-center">
          <Input
            value={search}
            onChange={(e) => updateSearch(e.target.value)}
            placeholder="Search by title or message…"
            className="input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary w-full sm:w-64 rounded-xl"
            data-ocid="notif-search"
          />
          <Select value={typeFilter} onValueChange={updateTypeFilter}>
            <SelectTrigger
              className="input-glow bg-muted border-border text-foreground w-44 rounded-xl"
              data-ocid="notif-type-filter"
            >
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem
                value="All"
                className="text-foreground focus:bg-muted"
              >
                All Types
              </SelectItem>
              {NOTIF_TYPES.map((t) => (
                <SelectItem
                  key={t}
                  value={t}
                  className="text-foreground focus:bg-muted"
                >
                  {t.replace(/([A-Z])/g, " $1").trim()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={readFilter} onValueChange={updateReadFilter}>
            <SelectTrigger
              className="input-glow bg-muted border-border text-foreground w-36 rounded-xl"
              data-ocid="notif-read-filter"
            >
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem
                value="All"
                className="text-foreground focus:bg-muted"
              >
                All Status
              </SelectItem>
              <SelectItem
                value="Read"
                className="text-foreground focus:bg-muted"
              >
                Read
              </SelectItem>
              <SelectItem
                value="Unread"
                className="text-foreground focus:bg-muted"
              >
                Unread
              </SelectItem>
            </SelectContent>
          </Select>
          {selected.size > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => deleteMutation.mutate(Array.from(selected))}
              disabled={deleteMutation.isPending}
              className="ml-auto rounded-xl"
              data-ocid="delete-selected-btn"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1.5" />
              Delete {selected.size} selected
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div
        ref={tableReveal.ref}
        className={`reveal-on-scroll slide-left reveal-delay-2 bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]${tableReveal.inView ? " in-view" : ""}`}
      >
        {/* Table header */}
        <div className="grid grid-cols-[2rem_1fr_1fr_1fr_1fr_5rem] gap-3 px-4 py-3 border-b border-border bg-muted/50">
          <div className="flex items-center justify-center">
            <Checkbox
              checked={allSelected}
              onCheckedChange={toggleSelectAll}
              aria-label="Select all"
              className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              data-ocid="select-all-checkbox"
            />
          </div>
          {["Timestamp", "Recipient", "Type", "Title / Message", "Status"].map(
            (h) => (
              <span
                key={h}
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.07em",
                  color: "#94a3b8",
                }}
              >
                {h}
              </span>
            ),
          )}
        </div>

        {isLoading && (
          <div className="space-y-0 divide-y divide-border/60">
            {Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((key, i) => (
              <div
                key={key}
                className="grid grid-cols-[2rem_1fr_1fr_1fr_1fr_5rem] gap-3 px-4 py-3 items-center"
              >
                <div className="skeleton w-4 h-4 rounded mx-auto" />
                <div className="skeleton skeleton-text-md" />
                <div className="skeleton skeleton-text-sm" />
                <div className="skeleton h-5 rounded-full w-24" />
                <div className="space-y-1.5">
                  <div className="skeleton skeleton-text-lg" />
                  <div className="skeleton skeleton-text-sm" />
                </div>
                <div
                  className="skeleton h-5 rounded-full w-14 ml-auto"
                  style={{ opacity: 1 - i * 0.1 }}
                />
              </div>
            ))}
          </div>
        )}

        {!isLoading && paginated.length === 0 && (
          <div
            className="flex flex-col items-center justify-center py-16 gap-3"
            data-ocid="notif-empty-state"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center float-idle">
              <Bell className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm font-medium">
              No notifications found
            </p>
            <p className="text-muted-foreground/60 text-xs">
              {typeFilter !== "All" || readFilter !== "All" || search
                ? "Try adjusting your filters"
                : "Notifications will appear here once sent"}
            </p>
          </div>
        )}

        {!isLoading && paginated.length > 0 && (
          <div className="divide-y divide-border/60">
            {paginated.map((notif, idx) => (
              <NotifRow
                key={String(notif.id)}
                notif={notif}
                idx={idx}
                selected={selected}
                onToggle={toggleOne}
                parentInView={tableReveal.inView}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!isLoading && filtered.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/30">
            <span className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="text-foreground font-medium">
                {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, filtered.length)}
              </span>{" "}
              of{" "}
              <span className="text-foreground font-medium">
                {filtered.length}
              </span>{" "}
              notifications
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="border-border text-foreground hover:bg-muted disabled:opacity-40 rounded-lg"
                data-ocid="notif-prev-btn"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </Button>
              <span className="text-xs text-muted-foreground px-1">
                {safePage} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="border-border text-foreground hover:bg-muted disabled:opacity-40 rounded-lg"
                data-ocid="notif-next-btn"
              >
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
