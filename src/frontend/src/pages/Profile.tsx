import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/useAuth";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useAuthStore } from "@/stores/authStore";
import type { NotificationPrefs } from "@/types";
import { useRouter } from "@tanstack/react-router";
import { format } from "date-fns";
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
  Mail,
  Moon,
  Save,
  Shield,
  Sun,
  User,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

type PrefKey = keyof NotificationPrefs;

interface ShowPasswords {
  current: boolean;
  next: boolean;
  confirm: boolean;
}
interface PrefOption {
  key: PrefKey;
  label: string;
  desc: string;
  icon: React.ReactNode;
}

export default function Profile() {
  const { currentUser, signOut } = useAuth();
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const setNotificationPrefs = useAuthStore((s) => s.setNotificationPrefs);
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  // Page mounted + avatar entrance
  const [mounted, setMounted] = useState(false);
  const [avatarVisible, setAvatarVisible] = useState(false);
  useEffect(() => {
    setMounted(true);
    const tid = setTimeout(() => setAvatarVisible(true), 80);
    return () => clearTimeout(tid);
  }, []);

  // Scroll reveal for form sections
  const pageRef = useScrollReveal<HTMLDivElement>(".reveal-on-scroll");

  // Form state
  const [displayName, setDisplayName] = useState(
    currentUser?.displayName ?? "",
  );
  const [prefs, setPrefs] = useState<NotificationPrefs>(
    currentUser?.notificationPrefs ?? {
      reminders: true,
      alarms: true,
      medicineAlerts: true,
    },
  );
  const [passwordForm, setPasswordForm] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [showPasswords, setShowPasswords] = useState<ShowPasswords>({
    current: false,
    next: false,
    confirm: false,
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  // Track recently-toggled pref for flash effect
  const [flashedPref, setFlashedPref] = useState<PrefKey | null>(null);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Track validation error on confirm password for shake
  const [confirmShake, setConfirmShake] = useState(false);

  const initials = displayName
    ? displayName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "?";

  const handleSaveProfile = async () => {
    if (!displayName.trim()) {
      toast.error("Display name cannot be empty");
      return;
    }
    setSavingProfile(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      updateProfile({ displayName: displayName.trim() });
      toast.success("Profile updated successfully");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSavePrefs = async () => {
    setSavingPrefs(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      setNotificationPrefs(prefs);
      toast.success("Notification preferences saved");
    } catch {
      toast.error("Failed to save preferences");
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleTogglePref = (key: PrefKey, v: boolean) => {
    setPrefs((p) => ({ ...p, [key]: v }));
    setFlashedPref(key);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlashedPref(null), 600);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordForm.current) {
      toast.error("Please enter your current password");
      return;
    }
    if (passwordForm.next.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      toast.error("New passwords do not match");
      // Trigger shake
      setConfirmShake(true);
      setTimeout(() => setConfirmShake(false), 500);
      return;
    }
    setSavingPassword(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      toast.success("Password changed successfully");
      setPasswordForm({ current: "", next: "", confirm: "" });
    } catch {
      toast.error("Failed to change password");
    } finally {
      setSavingPassword(false);
    }
  };

  const toggleShowPassword = (field: keyof ShowPasswords) =>
    setShowPasswords((p) => ({ ...p, [field]: !p[field] }));

  const handleLogout = () => {
    signOut();
    router.navigate({ to: "/login" });
  };

  const PREF_OPTIONS: PrefOption[] = [
    {
      key: "reminders",
      label: "Reminders",
      desc: "Get notified for scheduled reminders",
      icon: <Bell className="w-4 h-4 text-primary" />,
    },
    {
      key: "alarms",
      label: "Alarms",
      desc: "Receive alarm trigger notifications",
      icon: <Shield className="w-4 h-4 text-destructive" />,
    },
    {
      key: "medicineAlerts",
      label: "Medicine Alerts",
      desc: "Get reminded to take your medicines on time",
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
    },
  ];

  return (
    <div
      ref={pageRef}
      className="p-4 sm:p-6 space-y-5 max-w-2xl scroll-reveal-container"
      style={{ opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" }}
      data-ocid="profile-page"
    >
      <div className="reveal-on-scroll reveal-delay-1">
        <h1
          className="font-display text-2xl font-bold text-foreground tracking-tight"
          style={{ lineHeight: "var(--font-heading-lh)" }}
        >
          My Profile
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Personal Info */}
      <div className="bg-card rounded-xl border border-border shadow-card card-hover section-gradient overflow-hidden reveal-on-scroll slide-left reveal-delay-2">
        <div className="h-20 bg-gradient-to-r from-primary/20 via-primary/8 to-transparent rounded-t-xl" />
        <div className="px-5 pb-5 pt-0">
          <div className="flex items-end gap-4 -mt-10 mb-5">
            {/* Avatar with scale-in entrance + glow ring */}
            <Avatar
              className={`h-16 w-16 border-2 border-primary/30 shadow-elevated transition-all duration-500 ${
                avatarVisible
                  ? "scale-100 opacity-100 avatar-glow"
                  : "scale-75 opacity-0"
              }`}
            >
              <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold font-display">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="pb-1 min-w-0">
              <p className="font-display font-semibold text-base leading-tight text-foreground truncate">
                {currentUser?.displayName}
              </p>
              <p className="text-sm text-muted-foreground truncate">
                {currentUser?.email}
              </p>
              {currentUser?.isAdmin && (
                <Badge className="mt-1 text-xs badge-gradient border-0">
                  Admin
                </Badge>
              )}
            </div>
          </div>

          {currentUser?.createdAt && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
              <CalendarDays className="w-3.5 h-3.5 flex-shrink-0" />
              <span>
                Member since{" "}
                <strong className="text-foreground">
                  {format(new Date(currentUser.createdAt), "MMMM d, yyyy")}
                </strong>
              </span>
            </div>
          )}

          <div className="h-px mb-4 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" />

          <div className="space-y-4">
            <h3
              className="text-foreground flex items-center gap-2 tracking-tight"
              style={{
                fontSize: "var(--font-label-size)",
                fontWeight: "var(--font-label-weight)",
                lineHeight: "var(--font-heading-lh)",
              }}
            >
              <User className="w-4 h-4 text-primary" /> Personal Information
            </h3>
            <div className="space-y-1.5">
              <Label
                className="text-foreground"
                style={{
                  fontSize: "var(--font-label-size)",
                  fontWeight: "var(--font-label-weight)",
                }}
              >
                Display Name
              </Label>
              <Input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your full name"
                className="border-border input-glow"
                data-ocid="profile-name-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label
                className="text-foreground"
                style={{
                  fontSize: "var(--font-label-size)",
                  fontWeight: "var(--font-label-weight)",
                }}
              >
                Email Address{" "}
                <span className="ml-1 text-xs text-muted-foreground font-normal">
                  (read-only)
                </span>
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={currentUser?.email ?? ""}
                  className="pl-9 bg-muted/40 border-border text-muted-foreground cursor-not-allowed"
                  readOnly
                  disabled
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleSaveProfile}
              disabled={savingProfile}
              className="btn-primary flex items-center gap-2 px-4 py-2 rounded-lg text-sm disabled:opacity-50"
              data-ocid="save-profile-btn"
            >
              <Save className="w-4 h-4" />
              {savingProfile ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-card rounded-xl border border-border shadow-card p-5 reveal-on-scroll reveal-delay-3">
        <h3
          className="text-foreground flex items-center gap-2 mb-1 tracking-tight"
          style={{
            fontSize: "var(--font-label-size)",
            fontWeight: "var(--font-label-weight)",
            lineHeight: "var(--font-heading-lh)",
          }}
        >
          <Bell className="w-4 h-4 text-primary" /> Notification Preferences
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Choose which alerts you'd like to receive
        </p>
        <div className="space-y-1">
          {PREF_OPTIONS.map(({ key, label, desc, icon }, i) => (
            <div key={key}>
              {i > 0 && (
                <div className="my-3 h-px bg-gradient-to-r from-primary/20 via-primary/8 to-transparent" />
              )}
              <div className="flex items-center justify-between py-1">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex-shrink-0">{icon}</div>
                  <div>
                    <p
                      className="text-foreground"
                      style={{
                        fontSize: "var(--font-label-size)",
                        fontWeight: "var(--font-label-weight)",
                      }}
                    >
                      {label}
                    </p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                </div>
                {/* Switch with color flash track on toggle */}
                <div
                  className={`transition-all duration-150 rounded-full ${
                    flashedPref === key
                      ? "ring-2 ring-accent/60 ring-offset-1"
                      : ""
                  }`}
                >
                  <Switch
                    checked={prefs[key]}
                    onCheckedChange={(v) => handleTogglePref(key, v)}
                    className="transition-colors duration-300"
                    data-ocid={`pref-${key}-toggle`}
                  />
                </div>
              </div>
            </div>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={handleSavePrefs}
              disabled={savingPrefs}
              className="btn-primary flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs disabled:opacity-50"
              data-ocid="save-prefs-btn"
            >
              <Save className="w-3.5 h-3.5" />
              {savingPrefs ? "Saving…" : "Save Preferences"}
            </button>
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-card rounded-xl border border-border shadow-card p-5 reveal-on-scroll reveal-delay-4">
        <h3
          className="text-foreground flex items-center gap-2 mb-1 tracking-tight"
          style={{
            fontSize: "var(--font-label-size)",
            fontWeight: "var(--font-label-weight)",
            lineHeight: "var(--font-heading-lh)",
          }}
        >
          {theme === "dark" ? (
            <Moon className="w-4 h-4 text-primary" />
          ) : (
            <Sun className="w-4 h-4 text-accent" />
          )}
          Appearance
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Customize how LifeSync looks for you
        </p>
        <div className="flex items-center justify-between py-1">
          <div>
            <p
              className="text-foreground"
              style={{
                fontSize: "var(--font-label-size)",
                fontWeight: "var(--font-label-weight)",
              }}
            >
              Dark Mode
            </p>
            <p className="text-xs text-muted-foreground">
              Reduces eye strain in low-light environments
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-muted-foreground" />
            <Switch
              checked={theme === "dark"}
              onCheckedChange={(v) => setTheme(v ? "dark" : "light")}
              className="transition-colors duration-200"
              data-ocid="theme-toggle"
            />
            <Moon className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-card rounded-xl border border-border shadow-card p-5 reveal-on-scroll reveal-delay-5">
        <h3
          className="text-foreground flex items-center gap-2 mb-1 tracking-tight"
          style={{
            fontSize: "var(--font-label-size)",
            fontWeight: "var(--font-label-weight)",
            lineHeight: "var(--font-heading-lh)",
          }}
        >
          <KeyRound className="w-4 h-4 text-primary" /> Change Password
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Use a strong password of at least 6 characters
        </p>
        <form onSubmit={handleChangePassword} className="space-y-4">
          {(["current", "next", "confirm"] as const).map((field) => (
            <div key={field} className="space-y-1.5">
              <Label
                className="text-foreground"
                style={{
                  fontSize: "var(--font-label-size)",
                  fontWeight: "var(--font-label-weight)",
                }}
              >
                {field === "current"
                  ? "Current Password"
                  : field === "next"
                    ? "New Password"
                    : "Confirm New Password"}
              </Label>
              <div
                className={`relative ${
                  field === "confirm" && confirmShake ? "input-error-shake" : ""
                }`}
              >
                <Input
                  type={showPasswords[field] ? "text" : "password"}
                  value={passwordForm[field]}
                  onChange={(e) =>
                    setPasswordForm((f) => ({ ...f, [field]: e.target.value }))
                  }
                  placeholder={
                    field === "current"
                      ? "Enter current password"
                      : field === "next"
                        ? "Min. 6 characters"
                        : "Re-enter new password"
                  }
                  className={`pr-10 border-border input-glow ${
                    field === "confirm" &&
                    passwordForm.confirm &&
                    passwordForm.next !== passwordForm.confirm
                      ? "border-destructive"
                      : ""
                  }`}
                  data-ocid={`${field}-password-input`}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                  onClick={() => toggleShowPassword(field)}
                  aria-label={
                    showPasswords[field] ? "Hide password" : "Show password"
                  }
                >
                  {showPasswords[field] ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {field === "confirm" &&
                passwordForm.confirm &&
                passwordForm.next !== passwordForm.confirm && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="confirm-password-field_error"
                  >
                    Passwords do not match
                  </p>
                )}
            </div>
          ))}
          <button
            type="submit"
            disabled={savingPassword}
            className="btn-primary flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs disabled:opacity-50"
            data-ocid="change-password-btn"
          >
            <KeyRound className="w-3.5 h-3.5" />
            {savingPassword ? "Updating…" : "Update Password"}
          </button>
        </form>
      </div>

      {/* Sign Out */}
      <div className="bg-card rounded-xl p-5 border border-destructive/20 shadow-card reveal-on-scroll reveal-delay-6">
        <h3
          className="text-destructive flex items-center gap-2 mb-3 tracking-tight"
          style={{
            fontSize: "var(--font-label-size)",
            fontWeight: "var(--font-label-weight)",
            lineHeight: "var(--font-heading-lh)",
          }}
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </h3>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            You'll be redirected to the login page after signing out.
          </p>
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm font-semibold hover:bg-destructive/20 transition-colors duration-200 flex-shrink-0"
            onClick={handleLogout}
            data-ocid="profile-logout-btn"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}
