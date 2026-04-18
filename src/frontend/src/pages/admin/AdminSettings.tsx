import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { SystemSettings } from "@/types";
import { AlertTriangle, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const DEFAULT_SETTINGS: SystemSettings = {
  adminEmail: "admin@lifesync.com",
  maintenanceMode: false,
  platformName: "LifeSync",
  platformTagline: "Smart Routine & Wellness Reminder",
  defaultWaterGoal: 8,
  defaultSleepGoal: 8,
  defaultExerciseGoal: 30,
  defaultMeditationGoal: 15,
};

const THEMED_INPUT =
  "input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-0 transition-colors duration-200 rounded-xl";

export default function AdminSettings() {
  const [settings, setSettings] = useState<SystemSettings>(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    toast.success("Settings saved successfully!");
  };

  return (
    <div
      className="p-4 sm:p-6 space-y-6 max-w-2xl animate-[fadeIn_0.4s_ease-out]"
      data-ocid="admin-settings-page"
    >
      <div>
        <h1
          className="font-display text-2xl font-bold text-foreground tracking-tight"
          style={{ lineHeight: "var(--font-heading-lh)" }}
        >
          System Settings
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Configure platform-wide settings
        </p>
      </div>

      {/* Platform Info */}
      <div className="card-hover section-gradient bg-card border border-border rounded-2xl p-5 space-y-5 shadow-[var(--shadow-card)]">
        <h2
          className="text-sm font-semibold text-foreground tracking-tight"
          style={{ lineHeight: "var(--font-heading-lh)" }}
        >
          Platform Information
        </h2>
        {/* Gradient divider */}
        <div
          className="h-px w-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, rgba(99,102,241,0.4) 0%, rgba(99,102,241,0.1) 60%, transparent 100%)",
          }}
        />

        <div className="space-y-1.5">
          <Label className="text-muted-foreground text-sm font-medium">
            Platform Name
          </Label>
          <Input
            className={THEMED_INPUT}
            value={settings.platformName}
            onChange={(e) =>
              setSettings((s) => ({ ...s, platformName: e.target.value }))
            }
            data-ocid="settings-platform-name"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-muted-foreground text-sm font-medium">
            Tagline
          </Label>
          <Input
            className={THEMED_INPUT}
            value={settings.platformTagline}
            onChange={(e) =>
              setSettings((s) => ({ ...s, platformTagline: e.target.value }))
            }
            data-ocid="settings-tagline"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-muted-foreground text-sm font-medium">
            Admin Email
          </Label>
          <Input
            className={THEMED_INPUT}
            value={settings.adminEmail}
            onChange={(e) =>
              setSettings((s) => ({ ...s, adminEmail: e.target.value }))
            }
            data-ocid="settings-admin-email"
          />
          <p className="text-xs text-muted-foreground/70">
            Only this email will have admin access
          </p>
        </div>
      </div>

      {/* Maintenance Mode */}
      <div
        className={`card-hover border rounded-2xl p-5 transition-colors duration-200 ${
          settings.maintenanceMode
            ? "bg-amber-500/10 border-amber-500/30"
            : "bg-card border-border"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className={`w-5 h-5 mt-0.5 shrink-0 transition-colors duration-200 ${
                settings.maintenanceMode
                  ? "text-amber-400"
                  : "text-muted-foreground"
              }`}
            />
            <div>
              <p className="font-semibold text-sm text-foreground">
                Maintenance Mode
              </p>
              <p
                className="text-xs text-muted-foreground mt-0.5"
                style={{ lineHeight: 1.5 }}
              >
                When enabled, regular users will see a maintenance banner. Admin
                access remains unaffected.
              </p>
              {settings.maintenanceMode && (
                <p className="text-xs text-amber-400 mt-1.5 font-semibold">
                  ⚠ Maintenance mode is currently active
                </p>
              )}
            </div>
          </div>
          <Switch
            checked={settings.maintenanceMode}
            onCheckedChange={(v) =>
              setSettings((s) => ({ ...s, maintenanceMode: v }))
            }
            className="transition-colors duration-200"
            data-ocid="settings-maintenance-toggle"
          />
        </div>
      </div>

      {/* Default Habit Goals */}
      <div className="card-hover section-gradient bg-card border border-border rounded-2xl p-5 space-y-5 shadow-[var(--shadow-card)]">
        <h2
          className="text-sm font-semibold text-foreground tracking-tight"
          style={{ lineHeight: "var(--font-heading-lh)" }}
        >
          Default Habit Goals
        </h2>
        <div
          className="h-px w-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, rgba(99,102,241,0.4) 0%, rgba(99,102,241,0.1) 60%, transparent 100%)",
          }}
        />
        <div className="grid grid-cols-2 gap-4">
          {[
            {
              key: "defaultWaterGoal" as const,
              label: "Water Intake",
              unit: "glasses",
              icon: "💧",
            },
            {
              key: "defaultSleepGoal" as const,
              label: "Sleep",
              unit: "hours",
              icon: "🌙",
            },
            {
              key: "defaultExerciseGoal" as const,
              label: "Exercise",
              unit: "minutes",
              icon: "🏃",
            },
            {
              key: "defaultMeditationGoal" as const,
              label: "Meditation",
              unit: "minutes",
              icon: "🧘",
            },
          ].map(({ key, label, unit, icon }) => (
            <div key={key} className="space-y-1.5">
              <Label className="text-muted-foreground text-xs font-medium">
                {icon} {label} ({unit})
              </Label>
              <Input
                type="number"
                className={THEMED_INPUT}
                value={settings[key]}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, [key]: Number(e.target.value) }))
                }
                min={1}
                data-ocid={`settings-${key}`}
              />
            </div>
          ))}
        </div>
      </div>

      <Button
        className="btn-primary gap-2 w-full sm:w-auto rounded-xl px-6 shadow-md"
        onClick={handleSave}
        disabled={saving}
        data-ocid="settings-save-btn"
      >
        <Save className="w-4 h-4" />
        {saving ? "Saving…" : "Save Changes"}
      </Button>
    </div>
  );
}
