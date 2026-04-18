import { e as createLucideIcon, u as useAuth, a as useAuthStore, k as useRouter, R as z, r as reactExports, j as jsxRuntimeExports, V as Avatar, W as AvatarFallback, U as User, l as Bell, Y as Moon, Z as Sun, _ as LogOut, q as ue } from "./index-P1Wew9P3.js";
import { B as Badge } from "./badge-_QFlLF7t.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { L as Label } from "./label-pWEZe_Iu.js";
import { S as Switch } from "./switch-CHxlQg8k.js";
import { u as useScrollReveal } from "./useScrollReveal-13h9Ax53.js";
import { f as format } from "./format-Bqde3-or.js";
import { S as Save } from "./save-Df15EfDr.js";
import { E as EyeOff } from "./eye-off-C0fi2Aw4.js";
import { E as Eye } from "./eye-BzzY2YDO.js";
import { S as Shield } from "./shield-BtdB2_jS.js";
import { C as CircleCheck } from "./circle-check-DBPucuwE.js";
import "./index-ChJC45W_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode);
function Profile() {
  const { currentUser, signOut } = useAuth();
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const setNotificationPrefs = useAuthStore((s) => s.setNotificationPrefs);
  const router = useRouter();
  const { theme, setTheme } = z();
  const [mounted, setMounted] = reactExports.useState(false);
  const [avatarVisible, setAvatarVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setMounted(true);
    const tid = setTimeout(() => setAvatarVisible(true), 80);
    return () => clearTimeout(tid);
  }, []);
  const pageRef = useScrollReveal(".reveal-on-scroll");
  const [displayName, setDisplayName] = reactExports.useState(
    (currentUser == null ? void 0 : currentUser.displayName) ?? ""
  );
  const [prefs, setPrefs] = reactExports.useState(
    (currentUser == null ? void 0 : currentUser.notificationPrefs) ?? {
      reminders: true,
      alarms: true,
      medicineAlerts: true
    }
  );
  const [passwordForm, setPasswordForm] = reactExports.useState({
    current: "",
    next: "",
    confirm: ""
  });
  const [showPasswords, setShowPasswords] = reactExports.useState({
    current: false,
    next: false,
    confirm: false
  });
  const [savingProfile, setSavingProfile] = reactExports.useState(false);
  const [savingPrefs, setSavingPrefs] = reactExports.useState(false);
  const [savingPassword, setSavingPassword] = reactExports.useState(false);
  const [flashedPref, setFlashedPref] = reactExports.useState(null);
  const flashTimer = reactExports.useRef(null);
  const [confirmShake, setConfirmShake] = reactExports.useState(false);
  const initials = displayName ? displayName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() : "?";
  const handleSaveProfile = async () => {
    if (!displayName.trim()) {
      ue.error("Display name cannot be empty");
      return;
    }
    setSavingProfile(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      updateProfile({ displayName: displayName.trim() });
      ue.success("Profile updated successfully");
    } catch {
      ue.error("Failed to update profile");
    } finally {
      setSavingProfile(false);
    }
  };
  const handleSavePrefs = async () => {
    setSavingPrefs(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      setNotificationPrefs(prefs);
      ue.success("Notification preferences saved");
    } catch {
      ue.error("Failed to save preferences");
    } finally {
      setSavingPrefs(false);
    }
  };
  const handleTogglePref = (key, v) => {
    setPrefs((p) => ({ ...p, [key]: v }));
    setFlashedPref(key);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlashedPref(null), 600);
  };
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!passwordForm.current) {
      ue.error("Please enter your current password");
      return;
    }
    if (passwordForm.next.length < 6) {
      ue.error("New password must be at least 6 characters");
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      ue.error("New passwords do not match");
      setConfirmShake(true);
      setTimeout(() => setConfirmShake(false), 500);
      return;
    }
    setSavingPassword(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      ue.success("Password changed successfully");
      setPasswordForm({ current: "", next: "", confirm: "" });
    } catch {
      ue.error("Failed to change password");
    } finally {
      setSavingPassword(false);
    }
  };
  const toggleShowPassword = (field) => setShowPasswords((p) => ({ ...p, [field]: !p[field] }));
  const handleLogout = () => {
    signOut();
    router.navigate({ to: "/login" });
  };
  const PREF_OPTIONS = [
    {
      key: "reminders",
      label: "Reminders",
      desc: "Get notified for scheduled reminders",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-primary" })
    },
    {
      key: "alarms",
      label: "Alarms",
      desc: "Receive alarm trigger notifications",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-destructive" })
    },
    {
      key: "medicineAlerts",
      label: "Medicine Alerts",
      desc: "Get reminded to take your medicines on time",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-emerald-500" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: pageRef,
      className: "p-4 sm:p-6 space-y-5 max-w-2xl scroll-reveal-container",
      style: { opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" },
      "data-ocid": "profile-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "reveal-on-scroll reveal-delay-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-2xl font-bold text-foreground tracking-tight",
              style: { lineHeight: "var(--font-heading-lh)" },
              children: "My Profile"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage your account settings and preferences" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-card card-hover section-gradient overflow-hidden reveal-on-scroll slide-left reveal-delay-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20 bg-gradient-to-r from-primary/20 via-primary/8 to-transparent rounded-t-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-5 pt-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-4 -mt-10 mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Avatar,
                {
                  className: `h-16 w-16 border-2 border-primary/30 shadow-elevated transition-all duration-500 ${avatarVisible ? "scale-100 opacity-100 avatar-glow" : "scale-75 opacity-0"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary text-primary-foreground text-xl font-bold font-display", children: initials })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-base leading-tight text-foreground truncate", children: currentUser == null ? void 0 : currentUser.displayName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: currentUser == null ? void 0 : currentUser.email }),
                (currentUser == null ? void 0 : currentUser.isAdmin) && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mt-1 text-xs badge-gradient border-0", children: "Admin" })
              ] })
            ] }),
            (currentUser == null ? void 0 : currentUser.createdAt) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3.5 h-3.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Member since",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: format(new Date(currentUser.createdAt), "MMMM d, yyyy") })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px mb-4 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "h3",
                {
                  className: "text-foreground flex items-center gap-2 tracking-tight",
                  style: {
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)",
                    lineHeight: "var(--font-heading-lh)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
                    " Personal Information"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    className: "text-foreground",
                    style: {
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)"
                    },
                    children: "Display Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: displayName,
                    onChange: (e) => setDisplayName(e.target.value),
                    placeholder: "Your full name",
                    className: "border-border input-glow",
                    "data-ocid": "profile-name-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    className: "text-foreground",
                    style: {
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)"
                    },
                    children: [
                      "Email Address",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-xs text-muted-foreground font-normal", children: "(read-only)" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: (currentUser == null ? void 0 : currentUser.email) ?? "",
                      className: "pl-9 bg-muted/40 border-border text-muted-foreground cursor-not-allowed",
                      readOnly: true,
                      disabled: true
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleSaveProfile,
                  disabled: savingProfile,
                  className: "btn-primary flex items-center gap-2 px-4 py-2 rounded-lg text-sm disabled:opacity-50",
                  "data-ocid": "save-profile-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
                    savingProfile ? "Saving…" : "Save Changes"
                  ]
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-card p-5 reveal-on-scroll reveal-delay-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h3",
            {
              className: "text-foreground flex items-center gap-2 mb-1 tracking-tight",
              style: {
                fontSize: "var(--font-label-size)",
                fontWeight: "var(--font-label-weight)",
                lineHeight: "var(--font-heading-lh)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-primary" }),
                " Notification Preferences"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Choose which alerts you'd like to receive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            PREF_OPTIONS.map(({ key, label, desc, icon }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-3 h-px bg-gradient-to-r from-primary/20 via-primary/8 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 flex-shrink-0", children: icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-foreground",
                        style: {
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)"
                        },
                        children: label
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: desc })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `transition-all duration-150 rounded-full ${flashedPref === key ? "ring-2 ring-accent/60 ring-offset-1" : ""}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Switch,
                      {
                        checked: prefs[key],
                        onCheckedChange: (v) => handleTogglePref(key, v),
                        className: "transition-colors duration-300",
                        "data-ocid": `pref-${key}-toggle`
                      }
                    )
                  }
                )
              ] })
            ] }, key)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: handleSavePrefs,
                disabled: savingPrefs,
                className: "btn-primary flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs disabled:opacity-50",
                "data-ocid": "save-prefs-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5" }),
                  savingPrefs ? "Saving…" : "Save Preferences"
                ]
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-card p-5 reveal-on-scroll reveal-delay-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h3",
            {
              className: "text-foreground flex items-center gap-2 mb-1 tracking-tight",
              style: {
                fontSize: "var(--font-label-size)",
                fontWeight: "var(--font-label-weight)",
                lineHeight: "var(--font-heading-lh)"
              },
              children: [
                theme === "dark" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-4 h-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "w-4 h-4 text-accent" }),
                "Appearance"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Customize how LifeSync looks for you" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-foreground",
                  style: {
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)"
                  },
                  children: "Dark Mode"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Reduces eye strain in low-light environments" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  checked: theme === "dark",
                  onCheckedChange: (v) => setTheme(v ? "dark" : "light"),
                  className: "transition-colors duration-200",
                  "data-ocid": "theme-toggle"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-4 h-4 text-muted-foreground" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-card p-5 reveal-on-scroll reveal-delay-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h3",
            {
              className: "text-foreground flex items-center gap-2 mb-1 tracking-tight",
              style: {
                fontSize: "var(--font-label-size)",
                fontWeight: "var(--font-label-weight)",
                lineHeight: "var(--font-heading-lh)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "w-4 h-4 text-primary" }),
                " Change Password"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Use a strong password of at least 6 characters" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleChangePassword, className: "space-y-4", children: [
            ["current", "next", "confirm"].map((field) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  className: "text-foreground",
                  style: {
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)"
                  },
                  children: field === "current" ? "Current Password" : field === "next" ? "New Password" : "Confirm New Password"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `relative ${field === "confirm" && confirmShake ? "input-error-shake" : ""}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: showPasswords[field] ? "text" : "password",
                        value: passwordForm[field],
                        onChange: (e) => setPasswordForm((f) => ({ ...f, [field]: e.target.value })),
                        placeholder: field === "current" ? "Enter current password" : field === "next" ? "Min. 6 characters" : "Re-enter new password",
                        className: `pr-10 border-border input-glow ${field === "confirm" && passwordForm.confirm && passwordForm.next !== passwordForm.confirm ? "border-destructive" : ""}`,
                        "data-ocid": `${field}-password-input`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200",
                        onClick: () => toggleShowPassword(field),
                        "aria-label": showPasswords[field] ? "Hide password" : "Show password",
                        children: showPasswords[field] ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                      }
                    )
                  ]
                }
              ),
              field === "confirm" && passwordForm.confirm && passwordForm.next !== passwordForm.confirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs text-destructive",
                  "data-ocid": "confirm-password-field_error",
                  children: "Passwords do not match"
                }
              )
            ] }, field)),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "submit",
                disabled: savingPassword,
                className: "btn-primary flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs disabled:opacity-50",
                "data-ocid": "change-password-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "w-3.5 h-3.5" }),
                  savingPassword ? "Updating…" : "Update Password"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl p-5 border border-destructive/20 shadow-card reveal-on-scroll reveal-delay-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h3",
            {
              className: "text-destructive flex items-center gap-2 mb-3 tracking-tight",
              style: {
                fontSize: "var(--font-label-size)",
                fontWeight: "var(--font-label-weight)",
                lineHeight: "var(--font-heading-lh)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
                " Sign Out"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "You'll be redirected to the login page after signing out." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "flex items-center gap-2 px-4 py-2 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm font-semibold hover:bg-destructive/20 transition-colors duration-200 flex-shrink-0",
                onClick: handleLogout,
                "data-ocid": "profile-logout-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
                  " Logout"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  Profile as default
};
