import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

const CHART_COLORS = ["#38bdf8", "#34d399", "#f59e0b", "#f87171", "#a78bfa"];
const PIE_COLORS = ["#38bdf8", "#34d399", "#f87171"];

const TOOLTIP_STYLE = {
  contentStyle: {
    backgroundColor: "oklch(var(--card))",
    border: "1px solid oklch(var(--border))",
    color: "oklch(var(--card-foreground))",
    borderRadius: "10px",
    fontSize: 12,
  },
};

// 12 months: May through April (growing from ~20 to ~247 users)
const MONTHS_12 = [
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
];

const userGrowthData = [
  { month: "May", Registrations: 8 },
  { month: "Jun", Registrations: 11 },
  { month: "Jul", Registrations: 14 },
  { month: "Aug", Registrations: 18 },
  { month: "Sep", Registrations: 22 },
  { month: "Oct", Registrations: 28 },
  { month: "Nov", Registrations: 31 },
  { month: "Dec", Registrations: 27 },
  { month: "Jan", Registrations: 33 },
  { month: "Feb", Registrations: 24 },
  { month: "Mar", Registrations: 19 },
  { month: "Apr", Registrations: 12 },
];

// Completion ~72%, pending ~18%, overdue ~10%
const totalTasks = 1842;
const taskCompletionData = [
  { name: "Completed", value: Math.round(totalTasks * 0.72) },
  { name: "Pending", value: Math.round(totalTasks * 0.18) },
  { name: "Overdue", value: Math.round(totalTasks * 0.1) },
];

// Feature usage: Tasks 89%, Reminders 76%, Habits 54%, Medicines 41%, Appointments 33%, AI Chat 67%
const totalUsers = 247;
const featureUsageData = [
  { feature: "Tasks", visits: Math.round(totalUsers * 0.89) },
  { feature: "AI Chat", visits: Math.round(totalUsers * 0.67) },
  { feature: "Reminders", visits: Math.round(totalUsers * 0.76) },
  { feature: "Habits", visits: Math.round(totalUsers * 0.54) },
  { feature: "Medicines", visits: Math.round(totalUsers * 0.41) },
  { feature: "Appointments", visits: Math.round(totalUsers * 0.33) },
];

const habitEngagementData = [
  { habit: "Water", logs: 4230 },
  { habit: "Sleep", logs: 3920 },
  { habit: "Exercise", logs: 3180 },
  { habit: "Meditation", logs: 2640 },
];

const reminderUsageData = [
  { month: "Oct", Reminders: 320, Alarms: 140, Medicine: 260 },
  { month: "Nov", Reminders: 380, Alarms: 170, Medicine: 290 },
  { month: "Dec", Reminders: 410, Alarms: 200, Medicine: 310 },
  { month: "Jan", Reminders: 445, Alarms: 185, Medicine: 340 },
  { month: "Feb", Reminders: 490, Alarms: 220, Medicine: 370 },
  { month: "Mar", Reminders: 530, Alarms: 245, Medicine: 400 },
  { month: "Apr", Reminders: 575, Alarms: 260, Medicine: 430 },
];

// WAU growing from ~20 to ~180 over 12 months
const wauData = MONTHS_12.map((month, i) => ({
  month,
  WAU: Math.round(20 + i * 13 + (i > 6 ? (i - 6) * 4 : 0)),
}));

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

// ─── Animated chart card ─────────────────────────────────────────────────────
function ChartCard({
  title,
  children,
  revealClass = "",
  delayClass = "",
  inView = false,
  cardRef,
}: {
  title: string;
  children: React.ReactNode;
  revealClass?: string;
  delayClass?: string;
  inView?: boolean;
  cardRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={cardRef}
      className={`reveal-on-scroll ${revealClass} ${delayClass} card-hover section-gradient bg-card border border-border rounded-2xl p-5 shadow-[var(--shadow-card)]${inView ? " in-view" : ""}`}
    >
      <h3
        className="text-sm font-semibold text-foreground mb-4 tracking-tight"
        style={{ lineHeight: "var(--font-heading-lh)" }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function AdminAnalytics() {
  const headerReveal = useScrollReveal<HTMLDivElement>();
  const c1 = useScrollReveal<HTMLDivElement>();
  const c2 = useScrollReveal<HTMLDivElement>();
  const c3 = useScrollReveal<HTMLDivElement>();
  const c4 = useScrollReveal<HTMLDivElement>();
  const c5 = useScrollReveal<HTMLDivElement>();
  const c6 = useScrollReveal<HTMLDivElement>();

  const exportReport = () => {
    const lines = [
      "LifeSync Platform Analytics Report",
      `Generated: ${new Date().toLocaleString()}`,
      "",
      "USER GROWTH (registrations by month)",
      ...userGrowthData.map((d) => `  ${d.month}: ${d.Registrations}`),
      "",
      "TASK COMPLETION",
      ...taskCompletionData.map(
        (d) => `  ${d.name}: ${d.value.toLocaleString()}`,
      ),
      "",
      "MOST USED FEATURES (by % of users)",
      ...featureUsageData.map((d) => `  ${d.feature}: ${d.visits} users`),
      "",
      "HABIT ENGAGEMENT",
      ...habitEngagementData.map((d) => `  ${d.habit}: ${d.logs} logs`),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lifesync-analytics.txt";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Analytics report exported!");
  };

  const chartGridColor = "oklch(var(--border))";
  const chartTickColor = "oklch(var(--muted-foreground))";

  return (
    <div
      className="p-4 sm:p-6 space-y-6 animate-[fadeIn_0.4s_ease-out]"
      data-ocid="admin-analytics-page"
    >
      <div
        ref={headerReveal.ref}
        className={`reveal-on-scroll flex items-center justify-between gap-4 flex-wrap${headerReveal.inView ? " in-view" : ""}`}
      >
        <div>
          <h1
            className="font-display text-2xl font-bold text-foreground tracking-tight"
            style={{ lineHeight: "var(--font-heading-lh)" }}
          >
            Analytics &amp; Reports
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Platform-wide usage statistics · {totalUsers} total users
          </p>
        </div>
        <Button
          className="btn-primary gap-1.5 text-sm rounded-xl"
          onClick={exportReport}
          data-ocid="admin-export-btn"
        >
          <Download className="w-4 h-4" /> Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="User Growth — Monthly Registrations (12 Months)"
          revealClass="scale-reveal"
          delayClass="reveal-delay-1"
          inView={c1.inView}
          cardRef={c1.ref}
        >
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: chartTickColor }}
              />
              <YAxis tick={{ fontSize: 11, fill: chartTickColor }} />
              <Tooltip {...TOOLTIP_STYLE} />
              <Bar
                dataKey="Registrations"
                fill="#38bdf8"
                radius={[4, 4, 0, 0]}
                isAnimationActive={true}
                animationBegin={c1.inView ? 300 : 9999}
                animationDuration={1200}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Task Completion Rate (72% completed · 18% pending · 10% overdue)"
          revealClass="scale-reveal"
          delayClass="reveal-delay-2"
          inView={c2.inView}
          cardRef={c2.ref}
        >
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={taskCompletionData}
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={76}
                dataKey="value"
                paddingAngle={3}
                label={({ name, percent }) =>
                  `${name} ${Math.round(percent * 100)}%`
                }
                labelLine={false}
                isAnimationActive={true}
                animationBegin={c2.inView ? 300 : 9999}
                animationDuration={1200}
              >
                {taskCompletionData.map((entry, i) => (
                  <Cell
                    key={entry.name}
                    fill={PIE_COLORS[i % PIE_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                {...TOOLTIP_STYLE}
                formatter={(value: number) => [value.toLocaleString(), "Tasks"]}
              />
              <Legend
                wrapperStyle={{ fontSize: 12 }}
                formatter={(value) => (
                  <span style={{ color: chartTickColor }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Feature Adoption (% of active users)"
          revealClass="slide-left"
          delayClass="reveal-delay-1"
          inView={c3.inView}
          cardRef={c3.ref}
        >
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={featureUsageData}
              layout="vertical"
              margin={{ left: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={chartGridColor}
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: chartTickColor }}
              />
              <YAxis
                type="category"
                dataKey="feature"
                tick={{ fontSize: 11, fill: chartTickColor }}
                width={90}
              />
              <Tooltip
                {...TOOLTIP_STYLE}
                formatter={(value: number) => [
                  `${value} users`,
                  "Active Users",
                ]}
              />
              <Bar
                dataKey="visits"
                radius={[0, 4, 4, 0]}
                isAnimationActive={true}
                animationBegin={c3.inView ? 300 : 9999}
                animationDuration={1200}
              >
                {featureUsageData.map((entry, i) => (
                  <Cell
                    key={entry.feature}
                    fill={CHART_COLORS[i % CHART_COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Habit Tracking Engagement"
          revealClass="slide-right"
          delayClass="reveal-delay-2"
          inView={c4.inView}
          cardRef={c4.ref}
        >
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={habitEngagementData} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={chartGridColor}
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: chartTickColor }}
              />
              <YAxis
                type="category"
                dataKey="habit"
                tick={{ fontSize: 11, fill: chartTickColor }}
                width={70}
              />
              <Tooltip
                {...TOOLTIP_STYLE}
                formatter={(value: number) => [value.toLocaleString(), "Logs"]}
              />
              <Bar
                dataKey="logs"
                fill="#34d399"
                radius={[0, 4, 4, 0]}
                isAnimationActive={true}
                animationBegin={c4.inView ? 300 : 9999}
                animationDuration={1200}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Reminder Usage Statistics"
          revealClass="scale-reveal"
          delayClass="reveal-delay-1"
          inView={c5.inView}
          cardRef={c5.ref}
        >
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={reminderUsageData}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: chartTickColor }}
              />
              <YAxis tick={{ fontSize: 11, fill: chartTickColor }} />
              <Tooltip {...TOOLTIP_STYLE} />
              <Legend
                wrapperStyle={{ fontSize: 11 }}
                formatter={(value) => (
                  <span style={{ color: chartTickColor }}>{value}</span>
                )}
              />
              <Bar
                dataKey="Reminders"
                fill="#f59e0b"
                radius={[4, 4, 0, 0]}
                stackId="a"
                isAnimationActive={true}
                animationBegin={c5.inView ? 300 : 9999}
                animationDuration={1200}
              />
              <Bar
                dataKey="Alarms"
                fill="#f87171"
                stackId="a"
                isAnimationActive={true}
                animationBegin={c5.inView ? 400 : 9999}
                animationDuration={1200}
              />
              <Bar
                dataKey="Medicine"
                fill="#a78bfa"
                radius={[4, 4, 0, 0]}
                stackId="a"
                isAnimationActive={true}
                animationBegin={c5.inView ? 500 : 9999}
                animationDuration={1200}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Weekly Active Users Trend (12 Months)"
          revealClass="scale-reveal"
          delayClass="reveal-delay-2"
          inView={c6.inView}
          cardRef={c6.ref}
        >
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={wauData}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: chartTickColor }}
              />
              <YAxis tick={{ fontSize: 11, fill: chartTickColor }} />
              <Tooltip {...TOOLTIP_STYLE} />
              <Line
                type="monotone"
                dataKey="WAU"
                stroke="#38bdf8"
                strokeWidth={2}
                dot={{ fill: "#38bdf8", r: 3 }}
                activeDot={{ r: 5 }}
                isAnimationActive={true}
                animationBegin={c6.inView ? 300 : 9999}
                animationDuration={1200}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
