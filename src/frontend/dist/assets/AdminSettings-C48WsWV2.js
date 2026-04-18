import { e as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, q as ue } from "./index-P1Wew9P3.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { L as Label } from "./label-pWEZe_Iu.js";
import { S as Switch } from "./switch-CHxlQg8k.js";
import { S as Save } from "./save-Df15EfDr.js";
import "./index-ChJC45W_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
const DEFAULT_SETTINGS = {
  adminEmail: "admin@lifesync.com",
  maintenanceMode: false,
  platformName: "LifeSync",
  platformTagline: "Smart Routine & Wellness Reminder",
  defaultWaterGoal: 8,
  defaultSleepGoal: 8,
  defaultExerciseGoal: 30,
  defaultMeditationGoal: 15
};
const THEMED_INPUT = "input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-0 transition-colors duration-200 rounded-xl";
function AdminSettings() {
  const [settings, setSettings] = reactExports.useState(DEFAULT_SETTINGS);
  const [saving, setSaving] = reactExports.useState(false);
  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    ue.success("Settings saved successfully!");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-6 max-w-2xl animate-[fadeIn_0.4s_ease-out]",
      "data-ocid": "admin-settings-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-2xl font-bold text-foreground tracking-tight",
              style: { lineHeight: "var(--font-heading-lh)" },
              children: "System Settings"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Configure platform-wide settings" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-hover section-gradient bg-card border border-border rounded-2xl p-5 space-y-5 shadow-[var(--shadow-card)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-sm font-semibold text-foreground tracking-tight",
              style: { lineHeight: "var(--font-heading-lh)" },
              children: "Platform Information"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-px w-full rounded-full",
              style: {
                background: "linear-gradient(90deg, rgba(99,102,241,0.4) 0%, rgba(99,102,241,0.1) 60%, transparent 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-sm font-medium", children: "Platform Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                className: THEMED_INPUT,
                value: settings.platformName,
                onChange: (e) => setSettings((s) => ({ ...s, platformName: e.target.value })),
                "data-ocid": "settings-platform-name"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-sm font-medium", children: "Tagline" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                className: THEMED_INPUT,
                value: settings.platformTagline,
                onChange: (e) => setSettings((s) => ({ ...s, platformTagline: e.target.value })),
                "data-ocid": "settings-tagline"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-sm font-medium", children: "Admin Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                className: THEMED_INPUT,
                value: settings.adminEmail,
                onChange: (e) => setSettings((s) => ({ ...s, adminEmail: e.target.value })),
                "data-ocid": "settings-admin-email"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70", children: "Only this email will have admin access" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `card-hover border rounded-2xl p-5 transition-colors duration-200 ${settings.maintenanceMode ? "bg-amber-500/10 border-amber-500/30" : "bg-card border-border"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TriangleAlert,
                  {
                    className: `w-5 h-5 mt-0.5 shrink-0 transition-colors duration-200 ${settings.maintenanceMode ? "text-amber-400" : "text-muted-foreground"}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: "Maintenance Mode" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-muted-foreground mt-0.5",
                      style: { lineHeight: 1.5 },
                      children: "When enabled, regular users will see a maintenance banner. Admin access remains unaffected."
                    }
                  ),
                  settings.maintenanceMode && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-400 mt-1.5 font-semibold", children: "⚠ Maintenance mode is currently active" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  checked: settings.maintenanceMode,
                  onCheckedChange: (v) => setSettings((s) => ({ ...s, maintenanceMode: v })),
                  className: "transition-colors duration-200",
                  "data-ocid": "settings-maintenance-toggle"
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-hover section-gradient bg-card border border-border rounded-2xl p-5 space-y-5 shadow-[var(--shadow-card)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-sm font-semibold text-foreground tracking-tight",
              style: { lineHeight: "var(--font-heading-lh)" },
              children: "Default Habit Goals"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-px w-full rounded-full",
              style: {
                background: "linear-gradient(90deg, rgba(99,102,241,0.4) 0%, rgba(99,102,241,0.1) 60%, transparent 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: [
            {
              key: "defaultWaterGoal",
              label: "Water Intake",
              unit: "glasses",
              icon: "💧"
            },
            {
              key: "defaultSleepGoal",
              label: "Sleep",
              unit: "hours",
              icon: "🌙"
            },
            {
              key: "defaultExerciseGoal",
              label: "Exercise",
              unit: "minutes",
              icon: "🏃"
            },
            {
              key: "defaultMeditationGoal",
              label: "Meditation",
              unit: "minutes",
              icon: "🧘"
            }
          ].map(({ key, label, unit, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-muted-foreground text-xs font-medium", children: [
              icon,
              " ",
              label,
              " (",
              unit,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                className: THEMED_INPUT,
                value: settings[key],
                onChange: (e) => setSettings((s) => ({ ...s, [key]: Number(e.target.value) })),
                min: 1,
                "data-ocid": `settings-${key}`
              }
            )
          ] }, key)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "btn-primary gap-2 w-full sm:w-auto rounded-xl px-6 shadow-md",
            onClick: handleSave,
            disabled: saving,
            "data-ocid": "settings-save-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
              saving ? "Saving…" : "Save Changes"
            ]
          }
        )
      ]
    }
  );
}
export {
  AdminSettings as default
};
