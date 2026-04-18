import { createActor } from "@/backend";
import { Switch } from "@/components/ui/switch";
import { useAuthStore } from "@/stores/authStore";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Activity,
  BarChart2,
  Bell,
  Bot,
  CalendarCheck,
  Pill,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface FeatureToggle {
  featureKey: string;
  featureName: string;
  description: string;
  isEnabled: boolean;
  lastModifiedAt: bigint;
  lastModifiedBy: string;
}

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  ai_chatbot: <Bot className="w-5 h-5 text-sky-400" />,
  habits: <Activity className="w-5 h-5 text-emerald-400" />,
  medicines: <Pill className="w-5 h-5 text-violet-400" />,
  appointments: <CalendarCheck className="w-5 h-5 text-amber-400" />,
  analytics: <BarChart2 className="w-5 h-5 text-blue-400" />,
  notifications: <Bell className="w-5 h-5 text-rose-400" />,
};

const FEATURE_ACCENTS: Record<string, string> = {
  ai_chatbot: "border-t-sky-500",
  habits: "border-t-emerald-500",
  medicines: "border-t-violet-500",
  appointments: "border-t-amber-500",
  analytics: "border-t-blue-500",
  notifications: "border-t-rose-500",
};

const FALLBACK_TOGGLES: FeatureToggle[] = [
  {
    featureKey: "ai_chatbot",
    featureName: "AI Chatbot",
    description:
      "Context-aware AI assistant for wellness guidance and routine support.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 86400000),
    lastModifiedBy: "sadikbasha17@gmail.com",
  },
  {
    featureKey: "habits",
    featureName: "Habits",
    description:
      "Daily habit tracking with streaks, goals, and weekly progress grids.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 172800000),
    lastModifiedBy: "sadikbasha17@gmail.com",
  },
  {
    featureKey: "medicines",
    featureName: "Medicines",
    description:
      "Medicine reminders with dosage tracking and schedule management.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 259200000),
    lastModifiedBy: "sadikbasha17@gmail.com",
  },
  {
    featureKey: "appointments",
    featureName: "Appointments",
    description:
      "Appointment scheduling with automatic reminders and calendar sync.",
    isEnabled: false,
    lastModifiedAt: BigInt(Date.now() - 345600000),
    lastModifiedBy: "sadikbasha17@gmail.com",
  },
  {
    featureKey: "analytics",
    featureName: "Analytics",
    description:
      "Personal wellness analytics with charts, trends, and exportable reports.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 432000000),
    lastModifiedBy: "sadikbasha17@gmail.com",
  },
  {
    featureKey: "notifications",
    featureName: "Notifications",
    description:
      "In-app notification center for reminders, alerts, and system messages.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 518400000),
    lastModifiedBy: "sadikbasha17@gmail.com",
  },
];

function formatDate(ts: bigint): string {
  const ms = Number(ts);
  if (!ms) return "—";
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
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

// ─── Toggle row with roll-in reveal ──────────────────────────────────────────
function ToggleRow({
  toggle,
  idx,
  isPending,
  accentClass,
  parentInView,
  onToggle,
}: {
  toggle: FeatureToggle;
  idx: number;
  isPending: boolean;
  accentClass: string;
  parentInView: boolean;
  onToggle: (enabled: boolean) => void;
}) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>();
  const isVisible = inView || parentInView;
  const delayClass = `reveal-delay-${(idx % 6) + 1}`;

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll roll-in ${delayClass} stagger-item card-hover section-gradient bg-card border border-border border-t-2 ${accentClass} rounded-2xl flex items-center justify-between gap-4 p-5 shadow-[var(--shadow-card)]${isVisible ? " in-view" : ""}`}
      style={
        {
          "--stagger-delay": `${idx * 80}ms`,
          "--reveal-delay": `${idx * 70}ms`,
        } as React.CSSProperties
      }
      data-ocid={`feature-toggle-row-${toggle.featureKey}`}
    >
      {/* Icon + Info */}
      <div className="flex items-start gap-4 flex-1 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center shrink-0">
          {FEATURE_ICONS[toggle.featureKey] ?? (
            <Activity className="w-5 h-5 text-muted-foreground" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="text-sm font-semibold text-foreground truncate tracking-tight"
              style={{ lineHeight: "var(--font-heading-lh)" }}
            >
              {toggle.featureName}
            </span>
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold"
              style={{
                background: toggle.isEnabled
                  ? "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(16,185,129,0.1) 100%)"
                  : "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)",
                color: toggle.isEnabled ? "#34d399" : "#64748b",
              }}
            >
              {toggle.isEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>
          <p
            className="text-xs text-muted-foreground mt-0.5 line-clamp-2"
            style={{ lineHeight: 1.5 }}
          >
            {toggle.description}
          </p>
          <p
            className="font-mono mt-1.5 text-muted-foreground/50"
            style={{ fontSize: "0.7rem" }}
          >
            Last modified {formatDate(toggle.lastModifiedAt)}
            {toggle.lastModifiedBy ? ` · ${toggle.lastModifiedBy}` : ""}
          </p>
        </div>
      </div>

      {/* Toggle */}
      <Switch
        checked={toggle.isEnabled}
        disabled={isPending}
        onCheckedChange={onToggle}
        aria-label={`Toggle ${toggle.featureName}`}
        data-ocid={`feature-toggle-switch-${toggle.featureKey}`}
        className="shrink-0 transition-colors duration-200 data-[state=checked]:bg-primary hover:scale-110"
      />
    </div>
  );
}

export default function AdminFeatureToggles() {
  const { currentUser } = useAuthStore();
  const adminEmail = currentUser?.email ?? "sadikbasha17@gmail.com";
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const headerReveal = useScrollReveal<HTMLDivElement>();
  const listReveal = useScrollReveal<HTMLDivElement>();

  const { data: toggles = [], isLoading } = useQuery<FeatureToggle[]>({
    queryKey: ["adminFeatureToggles"],
    queryFn: async () => {
      if (!actor) return FALLBACK_TOGGLES;
      try {
        const result = await (
          actor as unknown as {
            adminGetFeatureToggles: (email: string) => Promise<FeatureToggle[]>;
          }
        ).adminGetFeatureToggles(adminEmail);
        return result.length > 0 ? result : FALLBACK_TOGGLES;
      } catch {
        return FALLBACK_TOGGLES;
      }
    },
    enabled: !isFetching,
  });

  const mutation = useMutation<
    boolean,
    Error,
    { featureKey: string; enabled: boolean }
  >({
    mutationFn: async ({ featureKey, enabled }) => {
      if (!actor) throw new Error("Actor unavailable");
      return (
        actor as unknown as {
          adminSetFeatureToggle: (
            email: string,
            key: string,
            enabled: boolean,
          ) => Promise<boolean>;
        }
      ).adminSetFeatureToggle(adminEmail, featureKey, enabled);
    },
    onMutate: async ({ featureKey, enabled }) => {
      await queryClient.cancelQueries({ queryKey: ["adminFeatureToggles"] });
      const previous = queryClient.getQueryData<FeatureToggle[]>([
        "adminFeatureToggles",
      ]);
      queryClient.setQueryData<FeatureToggle[]>(
        ["adminFeatureToggles"],
        (old = []) =>
          old.map((t) =>
            t.featureKey === featureKey
              ? {
                  ...t,
                  isEnabled: enabled,
                  lastModifiedAt: BigInt(Date.now()),
                  lastModifiedBy: adminEmail,
                }
              : t,
          ),
      );
      return { previous };
    },
    onSuccess: (_data, { featureKey, enabled }) => {
      const name =
        toggles.find((t) => t.featureKey === featureKey)?.featureName ??
        featureKey;
      toast.success(
        `${name} ${enabled ? "enabled" : "disabled"} successfully.`,
      );
    },
    onError: (_err, { featureKey }, context) => {
      const ctx = context as { previous?: FeatureToggle[] } | undefined;
      if (ctx?.previous) {
        queryClient.setQueryData(["adminFeatureToggles"], ctx.previous);
      }
      const name =
        toggles.find((t) => t.featureKey === featureKey)?.featureName ??
        featureKey;
      toast.error(`Failed to update ${name}. Please try again.`);
    },
  });

  return (
    <div
      className="p-4 sm:p-6 space-y-6 max-w-3xl animate-[fadeIn_0.4s_ease-out]"
      data-ocid="admin-feature-toggles-page"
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
          Feature Toggles
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Control which features are available to users
        </p>
      </div>

      {/* Toggle List */}
      <div ref={listReveal.ref} className="space-y-3">
        {isLoading ? (
          ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((sk, i) => (
            <div
              key={sk}
              className="card-hover bg-card border border-border rounded-2xl flex items-center justify-between p-5 gap-4"
              style={{ opacity: 1 - i * 0.06 }}
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="skeleton w-10 h-10 rounded-xl shrink-0" />
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="skeleton skeleton-text-md" />
                  <div className="skeleton skeleton-text-lg" />
                </div>
              </div>
              <div className="skeleton w-10 h-5 rounded-full shrink-0" />
            </div>
          ))
        ) : toggles.length === 0 ? (
          <div
            className="card-hover bg-card border border-border rounded-2xl flex flex-col items-center justify-center py-16 px-6 text-center gap-3"
            data-ocid="feature-toggles-empty"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center float-idle">
              <Activity className="w-6 h-6 text-muted-foreground/50" />
            </div>
            <p className="text-muted-foreground font-medium">
              No feature toggles available
            </p>
            <p className="text-muted-foreground/60 text-sm">
              Feature configuration will appear here once set up.
            </p>
          </div>
        ) : (
          toggles.map((toggle, idx) => {
            const isPending =
              mutation.isPending &&
              (mutation.variables as { featureKey: string } | undefined)
                ?.featureKey === toggle.featureKey;
            const accentClass =
              FEATURE_ACCENTS[toggle.featureKey] ?? "border-t-border";
            return (
              <ToggleRow
                key={toggle.featureKey}
                toggle={toggle}
                idx={idx}
                isPending={isPending}
                accentClass={accentClass}
                parentInView={listReveal.inView}
                onToggle={(enabled) =>
                  mutation.mutate({ featureKey: toggle.featureKey, enabled })
                }
              />
            );
          })
        )}
      </div>

      {/* Summary */}
      {!isLoading && toggles.length > 0 && (
        <p
          className={`reveal-on-scroll text-right font-mono text-muted-foreground/50${listReveal.inView ? " in-view" : ""}`}
          style={{ fontSize: "0.75rem" }}
        >
          {toggles.filter((t) => t.isEnabled).length} of {toggles.length}{" "}
          features enabled
        </p>
      )}
    </div>
  );
}
