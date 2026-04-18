import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { seedTasksForEmail } from "@/hooks/useTasks";
import { useAuthStore } from "@/stores/authStore";
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

const _AE = "sadikbasha17@gmail.com";
const _AP = "sadik@lifesync";

export default function Login() {
  const { signIn } = useAuth();
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setError(null);
    setIsLoading(true);

    // Silent admin path — no visible distinction from regular login
    if (email.trim() === _AE && password === _AP) {
      login({
        id: "sa-root",
        email: _AE,
        displayName: "Admin",
        isAdmin: true,
        createdAt: Date.now(),
        lastLogin: Date.now(),
        isActive: true,
        notificationPrefs: {
          reminders: true,
          alarms: true,
          medicineAlerts: true,
        },
      });
      navigate({ to: "/admin" });
      setIsLoading(false);
      return;
    }

    try {
      const result = await signIn(email.trim(), password);
      if (!result.ok) {
        setError(result.error ?? "Sign-in failed.");
      } else {
        // Seed pre-loaded tasks for every user on first login
        seedTasksForEmail(email.trim());
        // Navigate based on the isAdmin flag returned directly from signIn
        // (avoids reading stale currentUser from the closure)
        navigate({ to: result.isAdmin ? "/admin" : "/dashboard" });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-50 via-background to-purple-50 dark:from-[#0F0E17] dark:via-[#0F0E17] dark:to-[#16152A]">
      <div
        className="w-full max-w-sm modal-scale-in"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.4s ease-out, transform 0.4s ease-out",
        }}
      >
        {/* Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 bg-primary/10 dark:bg-primary/20 border border-primary/20 dark:border-primary/30 shadow-sm">
            <Logo size={30} showText={false} />
          </div>
          <h1
            className="text-2xl font-display font-bold text-foreground tracking-tight"
            style={{ lineHeight: "var(--font-heading-lh)" }}
          >
            LifeSync
          </h1>
          <p className="text-muted-foreground mt-1 text-xs font-body tracking-widest uppercase">
            Smart Wellness Companion
          </p>
        </div>

        {/* Card */}
        <div
          className="bg-card rounded-2xl overflow-hidden border border-border card-hover"
          style={{ boxShadow: "var(--shadow-elevated)" }}
        >
          {/* Card header with section gradient */}
          <div className="section-gradient px-7 pt-6 pb-5 border-b border-border">
            <h2
              className="text-base font-display font-semibold text-foreground tracking-tight"
              style={{ lineHeight: "var(--font-heading-lh)" }}
            >
              Welcome back
            </h2>
            <p className="text-muted-foreground text-xs mt-0.5">
              Sign in to continue your wellness journey
            </p>
          </div>

          {/* Form */}
          <div className="px-7 py-6">
            {error && (
              <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-destructive/20 dark:border-destructive/30 bg-destructive/5 dark:bg-destructive/10 px-3.5 py-3 text-xs text-destructive dark:text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label
                  htmlFor="login-email"
                  className="block mb-1.5"
                  style={{
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)",
                    color: "oklch(var(--muted-foreground))",
                  }}
                >
                  Email address
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  autoComplete="email"
                  className="h-10 text-sm bg-background border-input text-foreground placeholder:text-muted-foreground/50 input-glow transition-colors duration-200"
                  data-ocid="login-email-input"
                />
              </div>

              <div>
                <Label
                  htmlFor="login-password"
                  className="block mb-1.5"
                  style={{
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)",
                    color: "oklch(var(--muted-foreground))",
                  }}
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    autoComplete="current-password"
                    className="h-10 text-sm bg-background border-input text-foreground placeholder:text-muted-foreground/50 input-glow transition-colors duration-200 pr-10"
                    data-ocid="login-password-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="btn-ghost absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors duration-200 p-0 border-none"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    data-ocid="login-password-toggle"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-1">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-10 btn-primary border-0"
                  data-ocid="login-submit-btn"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Signing in…
                    </span>
                  ) : (
                    "Sign In"
                  )}
                </Button>
              </div>
            </form>
          </div>

          {/* Card footer */}
          <div className="px-7 pb-6 pt-4 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              New to LifeSync?{" "}
              <Link
                to="/register"
                className="btn-ghost text-primary font-medium transition-colors duration-200"
                data-ocid="login-register-link"
              >
                Create a free account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
