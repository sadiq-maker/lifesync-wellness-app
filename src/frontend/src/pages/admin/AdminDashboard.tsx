import { Badge } from "@/components/ui/badge";
import {
  Activity,
  Calendar,
  CheckSquare,
  Clock,
  Shield,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const STATS = [
  {
    label: "Total Users",
    value: 247,
    icon: Users,
    color: "text-sky-400",
    borderColor: "border-t-sky-400",
    trend: "+12%",
    trendUp: true,
  },
  {
    label: "Tasks Created",
    value: 1842,
    icon: CheckSquare,
    color: "text-emerald-400",
    borderColor: "border-t-emerald-400",
    trend: "+24%",
    trendUp: true,
  },
  {
    label: "Habits Tracked",
    value: 593,
    icon: Activity,
    color: "text-violet-400",
    borderColor: "border-t-violet-400",
    trend: "+8%",
    trendUp: true,
  },
  {
    label: "Total Appointments",
    value: 184,
    icon: Calendar,
    color: "text-rose-400",
    borderColor: "border-t-rose-400",
    trend: "+5%",
    trendUp: true,
  },
  {
    label: "Active Sessions",
    value: 38,
    icon: TrendingUp,
    color: "text-amber-400",
    borderColor: "border-t-amber-400",
    trend: "+3%",
    trendUp: true,
  },
];

const now = Date.now();
function hoursAgo(h: number) {
  return new Date(now - h * 3_600_000).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}
function daysAgo(d: number, h = 0) {
  const date = new Date(now - d * 86_400_000 - h * 3_600_000);
  return `${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
}

const RECENT_ACTIVITY = [
  {
    user: "Alice Morgan",
    action: 'Completed task "Submit Weekly Report"',
    time: hoursAgo(0.03),
    type: "task",
  },
  {
    user: "Ben Sharma",
    action: "Registered a new account",
    time: hoursAgo(0.15),
    type: "user",
  },
  {
    user: "Carla Reyes",
    action: "Achieved 7-day habit streak for Exercise",
    time: hoursAgo(0.4),
    type: "habit",
  },
  {
    user: "David Okonkwo",
    action: "Scheduled appointment with Dr. Chen",
    time: hoursAgo(1.2),
    type: "appointment",
  },
  {
    user: "Emily Chen",
    action: 'Set reminder "Take Vitamin D at 8:00 AM"',
    time: hoursAgo(2.5),
    type: "reminder",
  },
  {
    user: "Felix Garcia",
    action: 'Added medicine "Lisinopril 10mg" schedule',
    time: hoursAgo(5),
    type: "medicine",
  },
  {
    user: "Grace Kim",
    action: "Logged 8.5 hours of sleep",
    time: hoursAgo(10),
    type: "habit",
  },
  {
    user: "Henry Novak",
    action: 'Booked appointment "Annual Checkup"',
    time: daysAgo(1, 3),
    type: "appointment",
  },
  {
    user: "Isabel White",
    action: "Created 4 new tasks for the week",
    time: daysAgo(1, 8),
    type: "task",
  },
  {
    user: "James Patel",
    action: "Achieved 14-day meditation streak",
    time: daysAgo(2, 2),
    type: "habit",
  },
];

const TYPE_COLORS: Record<string, string> = {
  task: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  habit: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  appointment: "bg-violet-500/15 text-violet-400 border-violet-500/30",
  alarm: "bg-rose-500/15 text-rose-400 border-rose-500/30",
  medicine: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  reminder: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  user: "bg-fuchsia-500/15 text-fuchsia-400 border-fuchsia-500/30",
};

const HEALTH_METRICS = [
  { label: "API Response Time", value: "98ms", status: "healthy" },
  { label: "Uptime (30 days)", value: "99.97%", status: "healthy" },
  { label: "Active Sessions", value: "38", status: "healthy" },
  { label: "Error Rate", value: "0.02%", status: "healthy" },
  { label: "Storage Used", value: "34.2 GB / 100 GB", status: "ok" },
];

// ─── Count-up hook ────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1200, startDelay = 0) {
  const [val, setVal] = useState(0);
  const [done, setDone] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (target === 0) {
      setVal(0);
      setDone(true);
      return;
    }
    const timer = setTimeout(() => {
      const start = performance.now();
      function ease(t: number) {
        return 1 - (1 - t) ** 3;
      }
      function tick(now: number) {
        const progress = Math.min((now - start) / duration, 1);
        setVal(Math.round(ease(progress) * target));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setVal(target);
          setDone(true);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    }, startDelay);
    return () => {
      clearTimeout(timer);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, startDelay]);

  return { val, done };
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
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

// ─── Animated stat card ───────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  icon: Icon,
  color,
  borderColor,
  trend,
  trendUp,
  idx,
}: {
  label: string;
  value: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  borderColor: string;
  trend: string;
  trendUp: boolean;
  idx: number;
}) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>();
  const { val, done } = useCountUp(value, 1200, idx * 80);

  const delayClass = `reveal-delay-${Math.min(idx + 1, 6)}`;

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll scale-reveal ${delayClass} card-hover section-gradient bg-card border border-border border-t-2 ${borderColor} rounded-2xl p-4 cursor-default${inView ? " in-view" : ""}`}
      data-ocid={`admin-stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
          <Icon className={`w-4 h-4 ${color}`} />
        </div>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-semibold"
          style={{
            background: trendUp
              ? "linear-gradient(135deg, rgba(52,211,153,0.12) 0%, rgba(16,185,129,0.08) 100%)"
              : "linear-gradient(135deg, rgba(248,113,113,0.12) 0%, rgba(239,68,68,0.08) 100%)",
            padding: "0.2rem 0.6rem",
            borderRadius: "9999px",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: trendUp ? "#34d399" : "#f87171",
          }}
        >
          {trend}
        </span>
      </div>
      <p
        className={`text-2xl font-bold font-display counter-animate ${color}${done ? " count-highlight" : ""}`}
      >
        {val.toLocaleString()}
      </p>
      <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
        {label}
      </p>
    </div>
  );
}

export default function AdminDashboard() {
  const headerReveal = useScrollReveal<HTMLDivElement>();
  const activityReveal = useScrollReveal<HTMLDivElement>();
  const healthReveal = useScrollReveal<HTMLDivElement>();

  return (
    <div
      className="p-4 sm:p-6 space-y-6 animate-[fadeIn_0.4s_ease-out]"
      data-ocid="admin-dashboard-page"
    >
      <div
        ref={headerReveal.ref}
        className={`reveal-on-scroll${headerReveal.inView ? " in-view" : ""}`}
      >
        <h1
          className="font-display text-2xl font-bold text-foreground tracking-tight"
          style={{ lineHeight: "var(--font-heading-lh)" }}
        >
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Platform overview and activity
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {STATS.map((stat, idx) => (
          <StatCard key={stat.label} {...stat} idx={idx} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div
          ref={activityReveal.ref}
          className={`reveal-on-scroll slide-left reveal-delay-1 card-hover section-gradient bg-card border border-border rounded-2xl p-5 shadow-[var(--shadow-card)]${activityReveal.inView ? " in-view" : ""}`}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center">
              <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
            <h2
              className="text-sm font-semibold text-foreground tracking-tight"
              style={{ lineHeight: "var(--font-heading-lh)" }}
            >
              Recent Activity
            </h2>
          </div>
          <div className="space-y-0.5">
            {RECENT_ACTIVITY.map((item, idx) => {
              const delayClass = `reveal-delay-${(idx % 6) + 1}`;
              return (
                <ActivityRow
                  key={`${item.user}-${item.time}`}
                  item={item}
                  idx={idx}
                  delayClass={delayClass}
                  parentInView={activityReveal.inView}
                />
              );
            })}
          </div>
        </div>

        {/* Platform Health */}
        <div ref={healthReveal.ref} className="space-y-3">
          <div
            className={`reveal-on-scroll slide-right reveal-delay-2 card-hover section-gradient bg-card border border-border rounded-2xl p-5 shadow-[var(--shadow-card)]${healthReveal.inView ? " in-view" : ""}`}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              <h2
                className="text-sm font-semibold text-foreground tracking-tight"
                style={{ lineHeight: "var(--font-heading-lh)" }}
              >
                Platform Health
              </h2>
            </div>
            <div className="space-y-3">
              {HEALTH_METRICS.map(({ label, value, status }) => (
                <div key={label} className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      {value}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${status === "healthy" ? "bg-emerald-400" : "bg-amber-400"}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`reveal-on-scroll slide-right reveal-delay-3 card-hover bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4${healthReveal.inView ? " in-view" : ""}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <p className="text-sm font-semibold text-emerald-400 tracking-tight">
                  All Systems Operational
                </p>
                <p className="text-xs text-muted-foreground">
                  Last checked: just now
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Activity row with scroll reveal ─────────────────────────────────────────
function ActivityRow({
  item,
  idx,
  delayClass,
  parentInView,
}: {
  item: (typeof RECENT_ACTIVITY)[number];
  idx: number;
  delayClass: string;
  parentInView: boolean;
}) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>();
  const isVisible = inView || parentInView;

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll roll-in ${delayClass} flex items-start gap-3 p-2.5 rounded-xl hover:bg-muted/50 transition-colors duration-200${isVisible ? " in-view" : ""}`}
      style={{ "--reveal-delay": `${idx * 55}ms` } as React.CSSProperties}
      data-ocid={`activity-item-${idx + 1}`}
    >
      <Badge
        className={`shrink-0 text-xs mt-0.5 border ${TYPE_COLORS[item.type] ?? "bg-muted text-muted-foreground border-border"}`}
      >
        {item.type}
      </Badge>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-foreground">{item.user}</p>
        <p className="text-xs text-muted-foreground truncate">{item.action}</p>
      </div>
      <span className="text-xs text-muted-foreground/70 shrink-0 font-mono">
        {item.time}
      </span>
    </div>
  );
}
