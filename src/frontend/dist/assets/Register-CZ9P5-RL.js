import { a as useAuthStore, c as useActor, b as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link, h as hashPassword, s as seedTasksForEmail, d as createActor } from "./index-P1Wew9P3.js";
import { L as Logo, C as CircleAlert } from "./Logo-zwbRr8vz.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { L as Label } from "./label-pWEZe_Iu.js";
import { C as CircleCheck } from "./circle-check-DBPucuwE.js";
import { E as EyeOff } from "./eye-off-C0fi2Aw4.js";
import { E as Eye } from "./eye-BzzY2YDO.js";
import { L as LoaderCircle } from "./loader-circle-zqB0O0NW.js";
function Register() {
  const { isAuthenticated, currentUser, login } = useAuthStore();
  const { actor } = useActor(createActor);
  const navigate = useNavigate();
  const [displayName, setDisplayName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [confirmPassword, setConfirmPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [success, setSuccess] = reactExports.useState(false);
  const [mounted, setMounted] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setMounted(true);
  }, []);
  reactExports.useEffect(() => {
    if (isAuthenticated && currentUser) {
      navigate({ to: currentUser.isAdmin ? "/admin" : "/dashboard" });
    }
  }, [isAuthenticated, currentUser, navigate]);
  const validate = () => {
    if (!displayName.trim()) return "Please enter your display name.";
    if (!email.trim()) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return "Please enter a valid email address.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    if (password !== confirmPassword) return "Passwords do not match.";
    return null;
  };
  const handleSubmit = async (e) => {
    var _a;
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
      let registered;
      try {
        registered = await actor.register(
          normalizedEmail,
          hash,
          displayName.trim()
        );
      } catch (regErr) {
        console.error("register() canister error:", regErr);
        setError(
          "Registration failed — could not reach the server. Please try again."
        );
        return;
      }
      if (!registered) {
        setError("Registration failed. This email may already be in use.");
        return;
      }
      let profile;
      try {
        profile = await actor.loginUser(normalizedEmail, hash);
      } catch (loginErr) {
        console.error("post-register loginUser error:", loginErr);
        setSuccess(true);
        setTimeout(() => navigate({ to: "/login" }), 2e3);
        return;
      }
      if (profile) {
        const notifPrefs = profile.notificationPrefs ?? {
          remindersEnabled: true,
          alarmsEnabled: true,
          medicineAlertsEnabled: true
        };
        const user = {
          id: typeof ((_a = profile.id) == null ? void 0 : _a.toText) === "function" ? profile.id.toText() : String(profile.id),
          email: profile.email || normalizedEmail,
          displayName: profile.displayName || displayName.trim(),
          isAdmin: Boolean(profile.isAdmin),
          createdAt: profile.createdAt ? Number(profile.createdAt) / 1e6 : Date.now(),
          lastLogin: profile.lastLoginAt ? Number(profile.lastLoginAt) / 1e6 : Date.now(),
          isActive: profile.isActive !== false,
          notificationPrefs: {
            reminders: Boolean(notifPrefs.remindersEnabled),
            alarms: Boolean(notifPrefs.alarmsEnabled),
            medicineAlerts: Boolean(notifPrefs.medicineAlertsEnabled)
          }
        };
        login(user);
        seedTasksForEmail(normalizedEmail);
        navigate({ to: "/dashboard" });
      } else {
        setSuccess(true);
        setTimeout(() => navigate({ to: "/login" }), 2e3);
      }
    } catch (err) {
      console.error("Register error:", err);
      setError("Registration failed. Please check your connection and retry.");
    } finally {
      setIsLoading(false);
    }
  };
  const strengthLevel = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 9 ? 2 : password.length < 12 ? 3 : 4;
  const strengthColors = [
    "",
    "bg-red-400",
    "bg-amber-400",
    "bg-indigo-400",
    "bg-emerald-400"
  ];
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthTextColors = [
    "",
    "text-red-500",
    "text-amber-500",
    "text-indigo-500",
    "text-emerald-500"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-[#0F0E17] dark:via-[#0F0E17] dark:to-[#16152A]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "w-full max-w-sm",
      style: {
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.4s ease-out, transform 0.4s ease-out"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 bg-indigo-100 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700/40 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Logo, { size: 30, showText: false }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-[#1A1A2E] dark:text-[#E8E6F0] tracking-tight", children: "LifeSync" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#1A1A2E]/40 dark:text-[#E8E6F0]/40 mt-1 text-xs font-body tracking-widest uppercase", children: "Smart Wellness Companion" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white dark:bg-[#1E1C2E] rounded-2xl shadow-elevated border border-indigo-100 dark:border-indigo-900/30 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-7 pt-6 pb-5 border-b border-indigo-50 dark:border-indigo-900/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-display font-semibold text-[#1A1A2E] dark:text-[#E8E6F0]", children: "Create account" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#1A1A2E]/50 dark:text-[#E8E6F0]/40 text-xs mt-0.5", children: "Start your wellness journey today" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-7 py-6", children: [
            error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-start gap-2.5 rounded-xl border border-red-100 dark:border-red-900/40 bg-red-50 dark:bg-red-900/20 px-3.5 py-3 text-xs text-red-600 dark:text-red-400", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5 shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: error })
            ] }),
            success && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-100 dark:border-emerald-900/40 bg-emerald-50 dark:bg-emerald-900/20 px-3.5 py-3 text-xs text-emerald-600 dark:text-emerald-400", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Account created! Redirecting to sign in…" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "reg-name",
                    className: "text-xs font-medium text-[#1A1A2E]/60 dark:text-[#E8E6F0]/50 mb-1.5 block",
                    children: "Display name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "reg-name",
                    type: "text",
                    placeholder: "Your full name",
                    value: displayName,
                    onChange: (e) => setDisplayName(e.target.value),
                    disabled: isLoading,
                    autoComplete: "name",
                    className: "h-10 text-sm bg-white dark:bg-[#16152A] border-indigo-200 dark:border-indigo-800/60 text-[#1A1A2E] dark:text-[#E8E6F0] placeholder:text-[#1A1A2E]/25 dark:placeholder:text-[#E8E6F0]/20 focus:border-indigo-400 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-800/40 transition-colors duration-200",
                    "data-ocid": "register-name-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "reg-email",
                    className: "text-xs font-medium text-[#1A1A2E]/60 dark:text-[#E8E6F0]/50 mb-1.5 block",
                    children: "Email address"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "reg-email",
                    type: "email",
                    placeholder: "you@example.com",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    disabled: isLoading,
                    autoComplete: "email",
                    className: "h-10 text-sm bg-white dark:bg-[#16152A] border-indigo-200 dark:border-indigo-800/60 text-[#1A1A2E] dark:text-[#E8E6F0] placeholder:text-[#1A1A2E]/25 dark:placeholder:text-[#E8E6F0]/20 focus:border-indigo-400 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-800/40 transition-colors duration-200",
                    "data-ocid": "register-email-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "reg-password",
                    className: "text-xs font-medium text-[#1A1A2E]/60 dark:text-[#E8E6F0]/50 mb-1.5 block",
                    children: "Password"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "reg-password",
                      type: showPassword ? "text" : "password",
                      placeholder: "At least 6 characters",
                      value: password,
                      onChange: (e) => setPassword(e.target.value),
                      disabled: isLoading,
                      autoComplete: "new-password",
                      className: "h-10 text-sm bg-white dark:bg-[#16152A] border-indigo-200 dark:border-indigo-800/60 text-[#1A1A2E] dark:text-[#E8E6F0] placeholder:text-[#1A1A2E]/25 dark:placeholder:text-[#E8E6F0]/20 focus:border-indigo-400 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-800/40 transition-colors duration-200 pr-10",
                      "data-ocid": "register-password-input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setShowPassword((v) => !v),
                      className: "absolute right-3 top-1/2 -translate-y-1/2 text-[#1A1A2E]/40 hover:text-indigo-500 dark:text-[#E8E6F0]/30 dark:hover:text-indigo-400 transition-colors duration-200",
                      "aria-label": showPassword ? "Hide password" : "Show password",
                      "data-ocid": "register-password-toggle",
                      children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "reg-confirm",
                    className: "text-xs font-medium text-[#1A1A2E]/60 dark:text-[#E8E6F0]/50 mb-1.5 block",
                    children: "Confirm password"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "reg-confirm",
                      type: showConfirm ? "text" : "password",
                      placeholder: "Repeat your password",
                      value: confirmPassword,
                      onChange: (e) => setConfirmPassword(e.target.value),
                      disabled: isLoading,
                      autoComplete: "new-password",
                      className: "h-10 text-sm bg-white dark:bg-[#16152A] border-indigo-200 dark:border-indigo-800/60 text-[#1A1A2E] dark:text-[#E8E6F0] placeholder:text-[#1A1A2E]/25 dark:placeholder:text-[#E8E6F0]/20 focus:border-indigo-400 focus-visible:ring-indigo-200 dark:focus-visible:ring-indigo-800/40 transition-colors duration-200 pr-10",
                      "data-ocid": "register-confirm-input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setShowConfirm((v) => !v),
                      className: "absolute right-3 top-1/2 -translate-y-1/2 text-[#1A1A2E]/40 hover:text-indigo-500 dark:text-[#E8E6F0]/30 dark:hover:text-indigo-400 transition-colors duration-200",
                      "aria-label": showConfirm ? "Hide password" : "Show password",
                      "data-ocid": "register-confirm-toggle",
                      children: showConfirm ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] })
              ] }),
              password.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 pt-0.5", children: [
                [1, 2, 3, 4].map((level) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `h-1 flex-1 rounded-full transition-all duration-300 ${strengthLevel >= level ? strengthColors[strengthLevel] : "bg-indigo-100 dark:bg-indigo-900/40"}`
                  },
                  level
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-xs ml-1 shrink-0 font-medium ${strengthTextColors[strengthLevel]}`,
                    children: strengthLabels[strengthLevel]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  disabled: isLoading,
                  className: "w-full h-10 text-sm font-semibold bg-[#4F46E5] hover:bg-[#4338CA] dark:bg-[#818CF8] dark:hover:bg-[#6366F1] text-white dark:text-[#0F0E17] border-0 shadow-sm transition-colors duration-200",
                  "data-ocid": "register-submit-btn",
                  children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                    "Creating account…"
                  ] }) : "Create Account"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-7 pb-6 pt-4 border-t border-indigo-50 dark:border-indigo-900/20 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#1A1A2E]/40 dark:text-[#E8E6F0]/40", children: [
            "Already have an account?",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/login",
                className: "text-[#4F46E5] hover:text-[#4338CA] dark:text-[#818CF8] dark:hover:text-[#A5B4FC] font-medium transition-colors duration-200",
                "data-ocid": "register-login-link",
                children: "Sign in"
              }
            )
          ] }) })
        ] })
      ]
    }
  ) });
}
export {
  Register as default
};
