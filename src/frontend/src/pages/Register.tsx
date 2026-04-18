import { createActor } from "@/backend";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { hashPassword } from "@/hooks/useAuth";
import { seedTasksForEmail } from "@/hooks/useTasks";
import { useAuthStore } from "@/stores/authStore";
import type { User } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function Register() {
  const { isAuthenticated, currentUser, login } = useAuthStore();
  const { actor } = useActor(createActor);
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isAuthenticated && currentUser) {
      navigate({ to: currentUser.isAdmin ? "/admin" : "/dashboard" });
    }
  }, [isAuthenticated, currentUser, navigate]);

  const validate = (): string | null => {
    if (!displayName.trim()) return "Please enter your display name.";
    if (!email.trim()) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return "Please enter a valid email address.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    if (password !== confirmPassword) return "Passwords do not match.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    if (!actor) {
      setError("Backend not ready — please try again in a moment.");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const hash = await hashPassword(password);
      const normalizedEmail = email.trim().toLowerCase();

      let registered: boolean;
      try {
        registered = await actor.register(
          normalizedEmail,
          hash,
          displayName.trim(),
        );
      } catch (regErr) {
        console.error("register() canister error:", regErr);
        setError(
          "Registration failed — could not reach the server. Please try again.",
        );
        return;
      }

      if (!registered) {
        setError("Registration failed. This email may already be in use.");
        return;
      }

      let profile: Awaited<ReturnType<typeof actor.loginUser>> | undefined;
      try {
        profile = await actor.loginUser(normalizedEmail, hash);
      } catch (loginErr) {
        console.error("post-register loginUser error:", loginErr);
        // Registration succeeded but auto-login failed — redirect to login page
        setSuccess(true);
        setTimeout(() => navigate({ to: "/login" }), 2000);
        return;
      }
      if (profile) {
        const notifPrefs = profile.notificationPrefs ?? {
          remindersEnabled: true,
          alarmsEnabled: true,
          medicineAlertsEnabled: true,
        };
        const user: User = {
          id:
            typeof profile.id?.toText === "function"
              ? profile.id.toText()
              : String(profile.id),
          email: profile.email || normalizedEmail,
          displayName: profile.displayName || displayName.trim(),
          isAdmin: Boolean(profile.isAdmin),
          createdAt: profile.createdAt
            ? Number(profile.createdAt) / 1_000_000
            : Date.now(),
          lastLogin: profile.lastLoginAt
            ? Number(profile.lastLoginAt) / 1_000_000
            : Date.now(),
          isActive: profile.isActive !== false,
          notificationPrefs: {
            reminders: Boolean(notifPrefs.remindersEnabled),
            alarms: Boolean(notifPrefs.alarmsEnabled),
            medicineAlerts: Boolean(notifPrefs.medicineAlertsEnabled),
          },
        };
        login(user);
        // Seed tasks for the new user right after registration
        seedTasksForEmail(normalizedEmail);
        navigate({ to: "/dashboard" });
      } else {
        setSuccess(true);
        setTimeout(() => navigate({ to: "/login" }), 2000);
      }
    } catch (err) {
      console.error("Register error:", err);
      setError("Registration failed. Please check your connection and retry.");
    } finally {
      setIsLoading(false);
    }
  };

  const strengthLevel =
    password.length === 0
      ? 0
      : password.length < 6
        ? 1
        : password.length < 9
          ? 2
          : password.length < 12
            ? 3
            : 4;

  const strengthColors = [
    "",
    "bg-red-400",
    "bg-amber-400",
    "bg-indigo-400",
    "bg-emerald-400",
  ];
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthTextColors = [
    "",
    "text-red-500",
    "text-amber-500",
    "text-indigo-500",
    "text-emerald-500",
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-[#0F0E17] dark:via-[#0F0E17] dark:to-[#16152A]">
      <div
        className="w-full max-w-sm"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.4s ease-out, transform 0.4s ease-out",
        }}
      >
        {/* Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 bg-indigo-100 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700/40 shadow-sm">
            <Logo size={30} showText={false} />
          </div>
          <h1 className="text-2xl font-display font-bold text-[#1A1A2E] dark:text-[#E8E6F0] tracking-tight">
            LifeSync
          </h1>
          <p className="text-[#1A1A2E]/40 dark:text-[#E8E6F0]/40 mt-1 text-xs font-body tracking-widest uppercase">
            Smart Wellness Companion
          </p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-[#1E1C2E] rounded-2xl shadow-elevated border border-indigo-100 dark:border-indigo-900/30 overflow-hidden">
          {/* Card header */}
          <div className="px-7 pt-6 pb-5 border-b border-indigo-50 dark:border-indigo-900/20">
            <h2 className="text-base font-display font-semibold text-[#1A1A2E] dark:text-[#E8E6F0]">
              Create account
            </h2>
            <p className="text-[#1A1A2E]/50 dark:text-[#E8E6F0]/40 text-xs mt-0.5">
              Start your wellness journey today
            </p>
          </div>

          {/* Form */}
          <div className="px-7 py-6">
            {error && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-100 dark:border-red-900/40 bg-red-50 dark:bg-red-900/20 px-3.5 py-3 text-xs text-red-600 dark:text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-100 dark:border-emerald-900/40 bg-emerald-50 dark:bg-emerald-900/20 px-3.5 py-3 text-xs text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>Account created! Redirecting to sign in…</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Display name */}
              <div>
                <Label
                  htmlFor="reg-name"
                  className="text-xs font-medium text-[#1A1A2E]/60 dark:text-[#E8E6F0]/50 mb-1.5 block"
                >
                  Display name
                </Label>
                <Input
                  id="reg-name"
                  type="text"
                  placeholder="Your full name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  disabled={isLoading}
                  autoComplete="name"
                  className="h-10 text-sm bg-white dark:bg-[#16152A] border-indigo-200 dark:border-indigo-800/60 text-[#1A1A2E] dark:text-[#E8E6F0] placeholder:text-[#1A1A2E]/25 dark:placeholder:text-[#E8E6F0]/20 focus:border-indigo-400 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-800/40 transition-colors duration-200"
                  data-ocid="register-name-input"
                />
              </div>

              {/* Email */}
              <div>
                <Label
                  htmlFor="reg-email"
                  className="text-xs font-medium text-[#1A1A2E]/60 dark:text-[#E8E6F0]/50 mb-1.5 block"
                >
                  Email address
                </Label>
                <Input
                  id="reg-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  autoComplete="email"
                  className="h-10 text-sm bg-white dark:bg-[#16152A] border-indigo-200 dark:border-indigo-800/60 text-[#1A1A2E] dark:text-[#E8E6F0] placeholder:text-[#1A1A2E]/25 dark:placeholder:text-[#E8E6F0]/20 focus:border-indigo-400 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-800/40 transition-colors duration-200"
                  data-ocid="register-email-input"
                />
              </div>

              {/* Password */}
              <div>
                <Label
                  htmlFor="reg-password"
                  className="text-xs font-medium text-[#1A1A2E]/60 dark:text-[#E8E6F0]/50 mb-1.5 block"
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="reg-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    autoComplete="new-password"
                    className="h-10 text-sm bg-white dark:bg-[#16152A] border-indigo-200 dark:border-indigo-800/60 text-[#1A1A2E] dark:text-[#E8E6F0] placeholder:text-[#1A1A2E]/25 dark:placeholder:text-[#E8E6F0]/20 focus:border-indigo-400 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-800/40 transition-colors duration-200 pr-10"
                    data-ocid="register-password-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A1A2E]/40 hover:text-indigo-500 dark:text-[#E8E6F0]/30 dark:hover:text-indigo-400 transition-colors duration-200"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    data-ocid="register-password-toggle"
                  >
                    {showPassword ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm password */}
              <div>
                <Label
                  htmlFor="reg-confirm"
                  className="text-xs font-medium text-[#1A1A2E]/60 dark:text-[#E8E6F0]/50 mb-1.5 block"
                >
                  Confirm password
                </Label>
                <div className="relative">
                  <Input
                    id="reg-confirm"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Repeat your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={isLoading}
                    autoComplete="new-password"
                    className="h-10 text-sm bg-white dark:bg-[#16152A] border-indigo-200 dark:border-indigo-800/60 text-[#1A1A2E] dark:text-[#E8E6F0] placeholder:text-[#1A1A2E]/25 dark:placeholder:text-[#E8E6F0]/20 focus:border-indigo-400 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-800/40 transition-colors duration-200 pr-10"
                    data-ocid="register-confirm-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A1A2E]/40 hover:text-indigo-500 dark:text-[#E8E6F0]/30 dark:hover:text-indigo-400 transition-colors duration-200"
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                    data-ocid="register-confirm-toggle"
                  >
                    {showConfirm ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Password strength */}
              {password.length > 0 && (
                <div className="flex items-center gap-1.5 pt-0.5">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        strengthLevel >= level
                          ? strengthColors[strengthLevel]
                          : "bg-indigo-100 dark:bg-indigo-900/40"
                      }`}
                    />
                  ))}
                  <span
                    className={`text-xs ml-1 shrink-0 font-medium ${strengthTextColors[strengthLevel]}`}
                  >
                    {strengthLabels[strengthLevel]}
                  </span>
                </div>
              )}

              <div className="pt-1.5">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-10 text-sm font-semibold bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#818CF8] dark:hover:bg-[#6366F1] text-white dark:text-[#0F0E17] border-0 shadow-sm transition-colors duration-200"
                  data-ocid="register-submit-btn"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Creating account…
                    </span>
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </div>
            </form>
          </div>

          {/* Card footer */}
          <div className="px-7 pb-6 pt-4 border-t border-indigo-50 dark:border-indigo-900/20 text-center">
            <p className="text-xs text-[#1A1A2E]/40 dark:text-[#E8E6F0]/40">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#4F46E5] hover:text-[#4338CA] dark:text-[#818CF8] dark:hover:text-[#A5B4FC] font-medium transition-colors duration-200"
                data-ocid="register-login-link"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
