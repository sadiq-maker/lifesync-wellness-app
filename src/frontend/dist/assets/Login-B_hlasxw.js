import { u as useAuth, a as useAuthStore, b as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link, s as seedTasksForEmail } from "./index-P1Wew9P3.js";
import { L as Logo, C as CircleAlert } from "./Logo-zwbRr8vz.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { L as Label } from "./label-pWEZe_Iu.js";
import { E as EyeOff } from "./eye-off-C0fi2Aw4.js";
import { E as Eye } from "./eye-BzzY2YDO.js";
import { L as LoaderCircle } from "./loader-circle-zqB0O0NW.js";
const _AE = "sadikbasha17@gmail.com";
const _AP = "sadik@lifesync";
function Login() {
  const { signIn } = useAuth();
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [mounted, setMounted] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setError(null);
    setIsLoading(true);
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
          medicineAlerts: true
        }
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
        seedTasksForEmail(email.trim());
        navigate({ to: result.isAdmin ? "/admin" : "/dashboard" });
      }
    } finally {
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-50 via-background to-purple-50 dark:from-[#0F0E17] dark:via-[#0F0E17] dark:to-[#16152A]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "w-full max-w-sm modal-scale-in",
      style: {
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.4s ease-out, transform 0.4s ease-out"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 bg-primary/10 dark:bg-primary/20 border border-primary/20 dark:border-primary/30 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Logo, { size: 30, showText: false }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-2xl font-display font-bold text-foreground tracking-tight",
              style: { lineHeight: "var(--font-heading-lh)" },
              children: "LifeSync"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 text-xs font-body tracking-widest uppercase", children: "Smart Wellness Companion" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-2xl overflow-hidden border border-border card-hover",
            style: { boxShadow: "var(--shadow-elevated)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-gradient px-7 pt-6 pb-5 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    className: "text-base font-display font-semibold text-foreground tracking-tight",
                    style: { lineHeight: "var(--font-heading-lh)" },
                    children: "Welcome back"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: "Sign in to continue your wellness journey" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-7 py-6", children: [
                error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-start gap-2.5 rounded-xl border border-destructive/20 dark:border-destructive/30 bg-destructive/5 dark:bg-destructive/10 px-3.5 py-3 text-xs text-destructive dark:text-red-400", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5 shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: error })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "login-email",
                        className: "block mb-1.5",
                        style: {
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)",
                          color: "oklch(var(--muted-foreground))"
                        },
                        children: "Email address"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "login-email",
                        type: "email",
                        placeholder: "you@example.com",
                        value: email,
                        onChange: (e) => setEmail(e.target.value),
                        disabled: isLoading,
                        autoComplete: "email",
                        className: "h-10 text-sm bg-background border-input text-foreground placeholder:text-muted-foreground/50 input-glow transition-colors duration-200",
                        "data-ocid": "login-email-input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "login-password",
                        className: "block mb-1.5",
                        style: {
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)",
                          color: "oklch(var(--muted-foreground))"
                        },
                        children: "Password"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "login-password",
                          type: showPassword ? "text" : "password",
                          placeholder: "Enter your password",
                          value: password,
                          onChange: (e) => setPassword(e.target.value),
                          disabled: isLoading,
                          autoComplete: "current-password",
                          className: "h-10 text-sm bg-background border-input text-foreground placeholder:text-muted-foreground/50 input-glow transition-colors duration-200 pr-10",
                          "data-ocid": "login-password-input"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setShowPassword((v) => !v),
                          className: "btn-ghost absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors duration-200 p-0 border-none",
                          "aria-label": showPassword ? "Hide password" : "Show password",
                          "data-ocid": "login-password-toggle",
                          children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      disabled: isLoading,
                      className: "w-full h-10 btn-primary border-0",
                      "data-ocid": "login-submit-btn",
                      children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                        "Signing in…"
                      ] }) : "Sign In"
                    }
                  ) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-7 pb-6 pt-4 border-t border-border text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "New to LifeSync?",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/register",
                    className: "btn-ghost text-primary font-medium transition-colors duration-200",
                    "data-ocid": "login-register-link",
                    children: "Create a free account"
                  }
                )
              ] }) })
            ]
          }
        )
      ]
    }
  ) });
}
export {
  Login as default
};
