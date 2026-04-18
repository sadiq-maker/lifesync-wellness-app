import { e as createLucideIcon, a as useAuthStore, c as useActor, ae as useQueryClient, af as useQuery, j as jsxRuntimeExports, A as Activity, q as ue, r as reactExports, l as Bell, C as ChartNoAxesColumn, P as Pill, N as Bot, d as createActor } from "./index-P1Wew9P3.js";
import { S as Switch } from "./switch-CHxlQg8k.js";
import { u as useMutation } from "./useMutation-T0nuHKOS.js";
import "./index-ChJC45W_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
];
const CalendarCheck = createLucideIcon("calendar-check", __iconNode);
const FEATURE_ICONS = {
  ai_chatbot: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "w-5 h-5 text-sky-400" }),
  habits: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-5 h-5 text-emerald-400" }),
  medicines: /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { className: "w-5 h-5 text-violet-400" }),
  appointments: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-5 h-5 text-amber-400" }),
  analytics: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-5 h-5 text-blue-400" }),
  notifications: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5 text-rose-400" })
};
const FEATURE_ACCENTS = {
  ai_chatbot: "border-t-sky-500",
  habits: "border-t-emerald-500",
  medicines: "border-t-violet-500",
  appointments: "border-t-amber-500",
  analytics: "border-t-blue-500",
  notifications: "border-t-rose-500"
};
const FALLBACK_TOGGLES = [
  {
    featureKey: "ai_chatbot",
    featureName: "AI Chatbot",
    description: "Context-aware AI assistant for wellness guidance and routine support.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 864e5),
    lastModifiedBy: "sadikbasha17@gmail.com"
  },
  {
    featureKey: "habits",
    featureName: "Habits",
    description: "Daily habit tracking with streaks, goals, and weekly progress grids.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 1728e5),
    lastModifiedBy: "sadikbasha17@gmail.com"
  },
  {
    featureKey: "medicines",
    featureName: "Medicines",
    description: "Medicine reminders with dosage tracking and schedule management.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 2592e5),
    lastModifiedBy: "sadikbasha17@gmail.com"
  },
  {
    featureKey: "appointments",
    featureName: "Appointments",
    description: "Appointment scheduling with automatic reminders and calendar sync.",
    isEnabled: false,
    lastModifiedAt: BigInt(Date.now() - 3456e5),
    lastModifiedBy: "sadikbasha17@gmail.com"
  },
  {
    featureKey: "analytics",
    featureName: "Analytics",
    description: "Personal wellness analytics with charts, trends, and exportable reports.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 432e6),
    lastModifiedBy: "sadikbasha17@gmail.com"
  },
  {
    featureKey: "notifications",
    featureName: "Notifications",
    description: "In-app notification center for reminders, alerts, and system messages.",
    isEnabled: true,
    lastModifiedAt: BigInt(Date.now() - 5184e5),
    lastModifiedBy: "sadikbasha17@gmail.com"
  }
];
function formatDate(ts) {
  const ms = Number(ts);
  if (!ms) return "—";
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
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
function ToggleRow({
  toggle,
  idx,
  isPending,
  accentClass,
  parentInView,
  onToggle
}) {
  const { ref, inView } = useScrollReveal();
  const isVisible = inView || parentInView;
  const delayClass = `reveal-delay-${idx % 6 + 1}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      className: `reveal-on-scroll roll-in ${delayClass} stagger-item card-hover section-gradient bg-card border border-border border-t-2 ${accentClass} rounded-2xl flex items-center justify-between gap-4 p-5 shadow-[var(--shadow-card)]${isVisible ? " in-view" : ""}`,
      style: {
        "--stagger-delay": `${idx * 80}ms`,
        "--reveal-delay": `${idx * 70}ms`
      },
      "data-ocid": `feature-toggle-row-${toggle.featureKey}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center shrink-0", children: FEATURE_ICONS[toggle.featureKey] ?? /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-5 h-5 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-sm font-semibold text-foreground truncate tracking-tight",
                  style: { lineHeight: "var(--font-heading-lh)" },
                  children: toggle.featureName
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold",
                  style: {
                    background: toggle.isEnabled ? "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(16,185,129,0.1) 100%)" : "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)",
                    color: toggle.isEnabled ? "#34d399" : "#64748b"
                  },
                  children: toggle.isEnabled ? "Enabled" : "Disabled"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-muted-foreground mt-0.5 line-clamp-2",
                style: { lineHeight: 1.5 },
                children: toggle.description
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "font-mono mt-1.5 text-muted-foreground/50",
                style: { fontSize: "0.7rem" },
                children: [
                  "Last modified ",
                  formatDate(toggle.lastModifiedAt),
                  toggle.lastModifiedBy ? ` · ${toggle.lastModifiedBy}` : ""
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: toggle.isEnabled,
            disabled: isPending,
            onCheckedChange: onToggle,
            "aria-label": `Toggle ${toggle.featureName}`,
            "data-ocid": `feature-toggle-switch-${toggle.featureKey}`,
            className: "shrink-0 transition-colors duration-200 data-[state=checked]:bg-primary hover:scale-110"
          }
        )
      ]
    }
  );
}
function AdminFeatureToggles() {
  const { currentUser } = useAuthStore();
  const adminEmail = (currentUser == null ? void 0 : currentUser.email) ?? "sadikbasha17@gmail.com";
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const headerReveal = useScrollReveal();
  const listReveal = useScrollReveal();
  const { data: toggles = [], isLoading } = useQuery({
    queryKey: ["adminFeatureToggles"],
    queryFn: async () => {
      if (!actor) return FALLBACK_TOGGLES;
      try {
        const result = await actor.adminGetFeatureToggles(adminEmail);
        return result.length > 0 ? result : FALLBACK_TOGGLES;
      } catch {
        return FALLBACK_TOGGLES;
      }
    },
    enabled: !isFetching
  });
  const mutation = useMutation({
    mutationFn: async ({ featureKey, enabled }) => {
      if (!actor) throw new Error("Actor unavailable");
      return actor.adminSetFeatureToggle(adminEmail, featureKey, enabled);
    },
    onMutate: async ({ featureKey, enabled }) => {
      await queryClient.cancelQueries({ queryKey: ["adminFeatureToggles"] });
      const previous = queryClient.getQueryData([
        "adminFeatureToggles"
      ]);
      queryClient.setQueryData(
        ["adminFeatureToggles"],
        (old = []) => old.map(
          (t) => t.featureKey === featureKey ? {
            ...t,
            isEnabled: enabled,
            lastModifiedAt: BigInt(Date.now()),
            lastModifiedBy: adminEmail
          } : t
        )
      );
      return { previous };
    },
    onSuccess: (_data, { featureKey, enabled }) => {
      var _a;
      const name = ((_a = toggles.find((t) => t.featureKey === featureKey)) == null ? void 0 : _a.featureName) ?? featureKey;
      ue.success(
        `${name} ${enabled ? "enabled" : "disabled"} successfully.`
      );
    },
    onError: (_err, { featureKey }, context) => {
      var _a;
      const ctx = context;
      if (ctx == null ? void 0 : ctx.previous) {
        queryClient.setQueryData(["adminFeatureToggles"], ctx.previous);
      }
      const name = ((_a = toggles.find((t) => t.featureKey === featureKey)) == null ? void 0 : _a.featureName) ?? featureKey;
      ue.error(`Failed to update ${name}. Please try again.`);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-6 max-w-3xl animate-[fadeIn_0.4s_ease-out]",
      "data-ocid": "admin-feature-toggles-page",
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
                  children: "Feature Toggles"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Control which features are available to users" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: listReveal.ref, className: "space-y-3", children: isLoading ? ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((sk, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "card-hover bg-card border border-border rounded-2xl flex items-center justify-between p-5 gap-4",
            style: { opacity: 1 - i * 0.06 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton w-10 h-10 rounded-xl shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton skeleton-text-md" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton skeleton-text-lg" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton w-10 h-5 rounded-full shrink-0" })
            ]
          },
          sk
        )) : toggles.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "card-hover bg-card border border-border rounded-2xl flex flex-col items-center justify-center py-16 px-6 text-center gap-3",
            "data-ocid": "feature-toggles-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center float-idle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-6 h-6 text-muted-foreground/50" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-medium", children: "No feature toggles available" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground/60 text-sm", children: "Feature configuration will appear here once set up." })
            ]
          }
        ) : toggles.map((toggle, idx) => {
          var _a;
          const isPending = mutation.isPending && ((_a = mutation.variables) == null ? void 0 : _a.featureKey) === toggle.featureKey;
          const accentClass = FEATURE_ACCENTS[toggle.featureKey] ?? "border-t-border";
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            ToggleRow,
            {
              toggle,
              idx,
              isPending,
              accentClass,
              parentInView: listReveal.inView,
              onToggle: (enabled) => mutation.mutate({ featureKey: toggle.featureKey, enabled })
            },
            toggle.featureKey
          );
        }) }),
        !isLoading && toggles.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: `reveal-on-scroll text-right font-mono text-muted-foreground/50${listReveal.inView ? " in-view" : ""}`,
            style: { fontSize: "0.75rem" },
            children: [
              toggles.filter((t) => t.isEnabled).length,
              " of ",
              toggles.length,
              " ",
              "features enabled"
            ]
          }
        )
      ]
    }
  );
}
export {
  AdminFeatureToggles as default
};
