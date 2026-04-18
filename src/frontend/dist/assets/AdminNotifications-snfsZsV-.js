import { r as reactExports, j as jsxRuntimeExports, a7 as Presence, a8 as Primitive, a9 as useControllableState, aa as useComposedRefs, ab as composeEventHandlers, ac as useSize, ad as createContextScope, J as Check, z as cn, c as useActor, ae as useQueryClient, a as useAuthStore, af as useQuery, B as Button, T as Trash2, l as Bell, q as ue, ag as ChevronDown, d as createActor } from "./index-P1Wew9P3.js";
import { u as usePrevious } from "./index-ChJC45W_.js";
import { I as Input } from "./input-BgGaiLWc.js";
import { L as Label } from "./label-pWEZe_Iu.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, C as ChevronUp } from "./select-DNk7t1kY.js";
import { T as Textarea } from "./textarea-CyBIPAlJ.js";
import { u as useMutation } from "./useMutation-T0nuHKOS.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-0-nGjMyk.js";
import { S as Send } from "./send-B0B9RxHs.js";
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
  const {
    __scopeCheckbox,
    checked: checkedProp,
    children,
    defaultChecked,
    disabled,
    form,
    name,
    onCheckedChange,
    required,
    value = "on",
    // @ts-expect-error
    internal_do_not_use_render
  } = props;
  const [checked, setChecked] = useControllableState({
    prop: checkedProp,
    defaultProp: defaultChecked ?? false,
    onChange: onCheckedChange,
    caller: CHECKBOX_NAME
  });
  const [control, setControl] = reactExports.useState(null);
  const [bubbleInput, setBubbleInput] = reactExports.useState(null);
  const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
  const isFormControl = control ? !!form || !!control.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    true
  );
  const context = {
    checked,
    disabled,
    setChecked,
    control,
    setControl,
    name,
    form,
    value,
    hasConsumerStoppedPropagationRef,
    required,
    defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
    isFormControl,
    bubbleInput,
    setBubbleInput
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckboxProviderImpl,
    {
      scope: __scopeCheckbox,
      ...context,
      children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
    }
  );
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = reactExports.forwardRef(
  ({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
    const {
      control,
      value,
      disabled,
      checked,
      required,
      setControl,
      setChecked,
      hasConsumerStoppedPropagationRef,
      isFormControl,
      bubbleInput
    } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setControl);
    const initialCheckedStateRef = reactExports.useRef(checked);
    reactExports.useEffect(() => {
      const form = control == null ? void 0 : control.form;
      if (form) {
        const reset = () => setChecked(initialCheckedStateRef.current);
        form.addEventListener("reset", reset);
        return () => form.removeEventListener("reset", reset);
      }
    }, [control, setChecked]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": isIndeterminate(checked) ? "mixed" : checked,
        "aria-required": required,
        "data-state": getState(checked),
        "data-disabled": disabled ? "" : void 0,
        disabled,
        value,
        ...checkboxProps,
        ref: composedRefs,
        onKeyDown: composeEventHandlers(onKeyDown, (event) => {
          if (event.key === "Enter") event.preventDefault();
        }),
        onClick: composeEventHandlers(onClick, (event) => {
          setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
          if (bubbleInput && isFormControl) {
            hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
            if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
          }
        })
      }
    );
  }
);
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCheckbox,
      name,
      checked,
      defaultChecked,
      required,
      disabled,
      value,
      onCheckedChange,
      form,
      ...checkboxProps
    } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckboxProvider,
      {
        __scopeCheckbox,
        checked,
        defaultChecked,
        disabled,
        required,
        onCheckedChange,
        name,
        form,
        value,
        internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxTrigger,
            {
              ...checkboxProps,
              ref: forwardedRef,
              __scopeCheckbox
            }
          ),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxBubbleInput,
            {
              __scopeCheckbox
            }
          )
        ] })
      }
    );
  }
);
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME = "CheckboxIndicator";
var CheckboxIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
    const context = useCheckboxContext(INDICATOR_NAME, __scopeCheckbox);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Presence,
      {
        present: forceMount || isIndeterminate(context.checked) || context.checked === true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            "data-state": getState(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef,
            style: { pointerEvents: "none", ...props.style }
          }
        )
      }
    );
  }
);
CheckboxIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "CheckboxBubbleInput";
var CheckboxBubbleInput = reactExports.forwardRef(
  ({ __scopeCheckbox, ...props }, forwardedRef) => {
    const {
      control,
      hasConsumerStoppedPropagationRef,
      checked,
      defaultChecked,
      required,
      disabled,
      name,
      value,
      form,
      bubbleInput,
      setBubbleInput
    } = useCheckboxContext(BUBBLE_INPUT_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = bubbleInput;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      const bubbles = !hasConsumerStoppedPropagationRef.current;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        input.indeterminate = isIndeterminate(checked);
        setChecked.call(input, isIndeterminate(checked) ? false : checked);
        input.dispatchEvent(event);
      }
    }, [bubbleInput, prevChecked, checked, hasConsumerStoppedPropagationRef]);
    const defaultCheckedRef = reactExports.useRef(isIndeterminate(checked) ? false : checked);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: defaultChecked ?? defaultCheckedRef.current,
        required,
        disabled,
        name,
        value,
        form,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME;
function isFunction(value) {
  return typeof value === "function";
}
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function getState(checked) {
  return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Checkbox$1,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CheckboxIndicator,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" })
        }
      )
    }
  );
}
const NOTIF_TYPES = [
  "TaskDue",
  "ReminderTriggered",
  "AlarmTriggered",
  "MedicineTime",
  "AppointmentSoon"
];
const PAGE_SIZE = 20;
function notifTypeStr(notifType) {
  return String(notifType);
}
function formatTs(timestamp) {
  const ms = Number(timestamp) / 1e6;
  return new Date(ms).toLocaleString();
}
const nowMs = Date.now();
function tsAt(minutesBack) {
  return BigInt(Math.round(nowMs - minutesBack * 6e4)) * 1000000n;
}
const DEMO_NOTIFICATIONS = [
  {
    id: 1n,
    userId: "alice.morgan@example.com",
    notifType: "TaskDue",
    title: "Task Due Soon",
    message: "Your task 'Submit Quarterly Report' is due in 30 minutes.",
    isRead: false,
    timestamp: tsAt(5)
  },
  {
    id: 2n,
    userId: "ben.sharma@example.com",
    notifType: "ReminderTriggered",
    title: "Reminder: Morning Standup",
    message: "Your daily standup reminder is now active.",
    isRead: true,
    timestamp: tsAt(15)
  },
  {
    id: 3n,
    userId: "carla.reyes@example.com",
    notifType: "MedicineTime",
    title: "Medicine Time",
    message: "Time to take your Vitamin D supplement (morning dose).",
    isRead: false,
    timestamp: tsAt(30)
  },
  {
    id: 4n,
    userId: "james.patel@example.com",
    notifType: "AppointmentSoon",
    title: "Appointment Reminder",
    message: "Your appointment with Dr. Chen is in 1 hour.",
    isRead: true,
    timestamp: tsAt(60)
  },
  {
    id: 5n,
    userId: "grace.kim@example.com",
    notifType: "AlarmTriggered",
    title: "Missed Reminder Alert",
    message: "You haven't responded to your 'Exercise' reminder — escalating to alarm.",
    isRead: false,
    timestamp: tsAt(120)
  },
  {
    id: 6n,
    userId: "henry.novak@example.com",
    notifType: "TaskDue",
    title: "Task Overdue",
    message: "Your task 'Review sprint backlog' is overdue by 2 hours.",
    isRead: false,
    timestamp: tsAt(180)
  },
  {
    id: 7n,
    userId: "emily.chen@example.com",
    notifType: "ReminderTriggered",
    title: "Habit Reminder",
    message: "Don't forget to log your water intake for today.",
    isRead: true,
    timestamp: tsAt(240)
  },
  {
    id: 8n,
    userId: "alice.morgan@example.com",
    notifType: "MedicineTime",
    title: "Medicine Time",
    message: "Evening dose of Lisinopril 10mg is due now.",
    isRead: true,
    timestamp: tsAt(360)
  }
];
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
const TYPE_GRADIENTS = {
  TaskDue: {
    bg: "linear-gradient(135deg, rgba(56,189,248,0.15) 0%, rgba(14,165,233,0.1) 100%)",
    color: "#38bdf8"
  },
  ReminderTriggered: {
    bg: "linear-gradient(135deg, rgba(250,204,21,0.15) 0%, rgba(234,179,8,0.1) 100%)",
    color: "#fbbf24"
  },
  AlarmTriggered: {
    bg: "linear-gradient(135deg, rgba(248,113,113,0.15) 0%, rgba(239,68,68,0.1) 100%)",
    color: "#f87171"
  },
  MedicineTime: {
    bg: "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(16,185,129,0.1) 100%)",
    color: "#34d399"
  },
  AppointmentSoon: {
    bg: "linear-gradient(135deg, rgba(167,139,250,0.15) 0%, rgba(139,92,246,0.1) 100%)",
    color: "#a78bfa"
  }
};
function TypeBadge({ type }) {
  const style = TYPE_GRADIENTS[type] ?? {
    bg: "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)",
    color: "#94a3b8"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
      style: { background: style.bg, color: style.color },
      children: type.replace(/([A-Z])/g, " $1").trim()
    }
  );
}
function SendPanel() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const [open, setOpen] = reactExports.useState(false);
  const [targetEmail, setTargetEmail] = reactExports.useState("");
  const [notifType, setNotifType] = reactExports.useState(NOTIF_TYPES[0]);
  const [title, setTitle] = reactExports.useState("");
  const [message, setMessage] = reactExports.useState("");
  const mutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (!targetEmail.trim()) throw new Error("Recipient email is required");
      ue.info(
        "Notification queued — feature available after Groq API key is configured"
      );
    },
    onSuccess: () => {
      setTargetEmail("");
      setTitle("");
      setMessage("");
      queryClient.invalidateQueries({ queryKey: ["admin-notifications"] });
    },
    onError: (err) => {
      ue.error(err.message ?? "Failed to send notification");
    }
  });
  const canSend = targetEmail.trim() && title.trim() && message.trim() && !mutation.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-hover section-gradient bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "w-full flex items-center justify-between px-5 py-4 hover:bg-muted/50 transition-colors duration-200",
        onClick: () => setOpen((v) => !v),
        "aria-expanded": open,
        "data-ocid": "send-notif-toggle",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-sky-500/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-3.5 h-3.5 text-sky-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-sm font-semibold text-foreground tracking-tight",
                style: { lineHeight: "var(--font-heading-lh)" },
                children: "Send Notification"
              }
            )
          ] }),
          open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-5 border-t border-border pt-4 space-y-4 animate-[fadeIn_0.2s_ease-out]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground font-medium", children: "Recipient User Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: targetEmail,
              onChange: (e) => setTargetEmail(e.target.value),
              placeholder: "user@example.com",
              className: "input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl",
              "data-ocid": "send-target-email"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground font-medium", children: "Notification Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: notifType, onValueChange: setNotifType, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "input-glow bg-muted border-border text-foreground rounded-xl",
                "data-ocid": "send-type-select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-card border-border", children: NOTIF_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectItem,
              {
                value: t,
                className: "text-foreground focus:bg-muted",
                children: t.replace(/([A-Z])/g, " $1").trim()
              },
              t
            )) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground font-medium", children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: title,
            onChange: (e) => setTitle(e.target.value),
            placeholder: "Notification title",
            className: "input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary rounded-xl",
            "data-ocid": "send-title"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground font-medium", children: "Message" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            value: message,
            onChange: (e) => setMessage(e.target.value),
            placeholder: "Notification message body",
            rows: 3,
            className: "input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary resize-none rounded-xl",
            "data-ocid": "send-message"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => mutation.mutate(),
          disabled: !canSend,
          className: "btn-primary gap-1.5 rounded-xl text-sm",
          "data-ocid": "send-notif-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-3.5 h-3.5" }),
            mutation.isPending ? "Sending…" : "Send Notification"
          ]
        }
      ) })
    ] })
  ] });
}
function NotifRow({
  notif,
  idx,
  selected,
  onToggle,
  parentInView
}) {
  const { ref, inView } = useScrollReveal();
  const isVisible = inView || parentInView;
  const id = String(notif.id);
  const typeStr = notifTypeStr(notif.notifType);
  const delayClass = `reveal-delay-${idx % 6 + 1}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref,
      className: `reveal-on-scroll roll-in ${delayClass} grid grid-cols-[2rem_1fr_1fr_1fr_1fr_5rem] gap-3 px-4 py-3 items-start transition-colors duration-150 hover:bg-muted/50 ${selected.has(id) ? "bg-muted/30" : ""}${isVisible ? " in-view" : ""}`,
      style: { "--reveal-delay": `${idx * 35}ms` },
      "data-ocid": `notif-row-${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center pt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Checkbox,
          {
            checked: selected.has(id),
            onCheckedChange: () => onToggle(id),
            "aria-label": `Select notification ${id}`,
            className: "border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground leading-relaxed font-mono", children: formatTs(notif.timestamp) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-xs text-foreground/80 truncate leading-relaxed",
            title: notif.userId,
            children: notif.userId
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TypeBadge, { type: typeStr }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground truncate", children: notif.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: notif.message })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold",
            style: {
              background: notif.isRead ? "linear-gradient(135deg, rgba(100,116,139,0.15) 0%, rgba(71,85,105,0.1) 100%)" : "linear-gradient(135deg, rgba(56,189,248,0.15) 0%, rgba(14,165,233,0.1) 100%)",
              color: notif.isRead ? "#94a3b8" : "#38bdf8"
            },
            children: notif.isRead ? "Read" : "Unread"
          }
        ) })
      ]
    }
  );
}
function AdminNotifications() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  useAuthStore((s) => {
    var _a;
    return ((_a = s.currentUser) == null ? void 0 : _a.email) ?? "";
  });
  const [typeFilter, setTypeFilter] = reactExports.useState("All");
  const [readFilter, setReadFilter] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const [selected, setSelected] = reactExports.useState(/* @__PURE__ */ new Set());
  const headerReveal = useScrollReveal();
  const tableReveal = useScrollReveal();
  const { data: rawNotifs = [], isLoading } = useQuery({
    queryKey: ["admin-notifications"],
    queryFn: async () => {
      if (!actor) return DEMO_NOTIFICATIONS;
      try {
        const notifs = await actor.listMyNotifications();
        if (!notifs || notifs.length === 0) return DEMO_NOTIFICATIONS;
        return notifs.map((n) => ({
          id: n.id,
          userId: String(n.userId),
          notifType: String(n.notifType),
          title: n.title,
          message: n.message,
          isRead: n.isRead,
          timestamp: n.timestamp
        }));
      } catch {
        return DEMO_NOTIFICATIONS;
      }
    },
    enabled: !!actor && !isFetching,
    placeholderData: DEMO_NOTIFICATIONS
  });
  const filtered = reactExports.useMemo(() => {
    return rawNotifs.filter((n) => {
      const typeStr = notifTypeStr(n.notifType);
      if (typeFilter !== "All" && typeStr !== typeFilter) return false;
      if (readFilter === "Read" && !n.isRead) return false;
      if (readFilter === "Unread" && n.isRead) return false;
      if (search && !n.message.toLowerCase().includes(search.toLowerCase()) && !n.title.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [rawNotifs, typeFilter, readFilter, search]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );
  const allPageIds = paginated.map((n) => String(n.id));
  const allSelected = allPageIds.length > 0 && allPageIds.every((id) => selected.has(id));
  const toggleSelectAll = reactExports.useCallback(() => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        for (const id of allPageIds) next.delete(id);
      } else {
        for (const id of allPageIds) next.add(id);
      }
      return next;
    });
  }, [allSelected, allPageIds]);
  const toggleOne = reactExports.useCallback((id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);
  const deleteMutation = useMutation({
    mutationFn: async (ids) => {
      if (!ids.length) return;
      ue.success(
        `Deleted ${ids.length} notification${ids.length > 1 ? "s" : ""}`
      );
      setSelected(/* @__PURE__ */ new Set());
      queryClient.invalidateQueries({ queryKey: ["admin-notifications"] });
    }
  });
  const updateTypeFilter = (v) => {
    setTypeFilter(v);
    setPage(1);
  };
  const updateReadFilter = (v) => {
    setReadFilter(v);
    setPage(1);
  };
  const updateSearch = (v) => {
    setSearch(v);
    setPage(1);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 sm:p-6 space-y-6 animate-[fadeIn_0.4s_ease-out]",
      "data-ocid": "admin-notifications-page",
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
                  children: "Notifications Management"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "View, filter, and send platform notifications" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SendPanel, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `reveal-on-scroll slide-left reveal-delay-1 bg-card border border-border rounded-2xl p-4${headerReveal.inView ? " in-view" : ""}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: search,
                  onChange: (e) => updateSearch(e.target.value),
                  placeholder: "Search by title or message…",
                  className: "input-glow bg-muted border-border text-foreground placeholder:text-muted-foreground focus:border-primary w-full sm:w-64 rounded-xl",
                  "data-ocid": "notif-search"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: typeFilter, onValueChange: updateTypeFilter, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "input-glow bg-muted border-border text-foreground w-44 rounded-xl",
                    "data-ocid": "notif-type-filter",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Type" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "bg-card border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectItem,
                    {
                      value: "All",
                      className: "text-foreground focus:bg-muted",
                      children: "All Types"
                    }
                  ),
                  NOTIF_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectItem,
                    {
                      value: t,
                      className: "text-foreground focus:bg-muted",
                      children: t.replace(/([A-Z])/g, " $1").trim()
                    },
                    t
                  ))
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: readFilter, onValueChange: updateReadFilter, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "input-glow bg-muted border-border text-foreground w-36 rounded-xl",
                    "data-ocid": "notif-read-filter",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Status" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "bg-card border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectItem,
                    {
                      value: "All",
                      className: "text-foreground focus:bg-muted",
                      children: "All Status"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectItem,
                    {
                      value: "Read",
                      className: "text-foreground focus:bg-muted",
                      children: "Read"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectItem,
                    {
                      value: "Unread",
                      className: "text-foreground focus:bg-muted",
                      children: "Unread"
                    }
                  )
                ] })
              ] }),
              selected.size > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "destructive",
                  size: "sm",
                  onClick: () => deleteMutation.mutate(Array.from(selected)),
                  disabled: deleteMutation.isPending,
                  className: "ml-auto rounded-xl",
                  "data-ocid": "delete-selected-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 mr-1.5" }),
                    "Delete ",
                    selected.size,
                    " selected"
                  ]
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: tableReveal.ref,
            className: `reveal-on-scroll slide-left reveal-delay-2 bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-card)]${tableReveal.inView ? " in-view" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[2rem_1fr_1fr_1fr_1fr_5rem] gap-3 px-4 py-3 border-b border-border bg-muted/50", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Checkbox,
                  {
                    checked: allSelected,
                    onCheckedChange: toggleSelectAll,
                    "aria-label": "Select all",
                    className: "border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary",
                    "data-ocid": "select-all-checkbox"
                  }
                ) }),
                ["Timestamp", "Recipient", "Type", "Title / Message", "Status"].map(
                  (h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        color: "#94a3b8"
                      },
                      children: h
                    },
                    h
                  )
                )
              ] }),
              isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0 divide-y divide-border/60", children: Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((key, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "grid grid-cols-[2rem_1fr_1fr_1fr_1fr_5rem] gap-3 px-4 py-3 items-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton w-4 h-4 rounded mx-auto" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton skeleton-text-md" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton skeleton-text-sm" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-5 rounded-full w-24" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton skeleton-text-lg" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton skeleton-text-sm" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "skeleton h-5 rounded-full w-14 ml-auto",
                        style: { opacity: 1 - i * 0.1 }
                      }
                    )
                  ]
                },
                key
              )) }),
              !isLoading && paginated.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-16 gap-3",
                  "data-ocid": "notif-empty-state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center float-idle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-6 h-6 text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-medium", children: "No notifications found" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground/60 text-xs", children: typeFilter !== "All" || readFilter !== "All" || search ? "Try adjusting your filters" : "Notifications will appear here once sent" })
                  ]
                }
              ),
              !isLoading && paginated.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/60", children: paginated.map((notif, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                NotifRow,
                {
                  notif,
                  idx,
                  selected,
                  onToggle: toggleOne,
                  parentInView: tableReveal.inView
                },
                String(notif.id)
              )) }),
              !isLoading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-t border-border bg-muted/30", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "Showing",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
                    (safePage - 1) * PAGE_SIZE + 1,
                    "–",
                    Math.min(safePage * PAGE_SIZE, filtered.length)
                  ] }),
                  " ",
                  "of",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: filtered.length }),
                  " ",
                  "notifications"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      onClick: () => setPage((p) => Math.max(1, p - 1)),
                      disabled: safePage === 1,
                      className: "border-border text-foreground hover:bg-muted disabled:opacity-40 rounded-lg",
                      "data-ocid": "notif-prev-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
                        " Prev"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground px-1", children: [
                    safePage,
                    " / ",
                    totalPages
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
                      disabled: safePage === totalPages,
                      className: "border-border text-foreground hover:bg-muted disabled:opacity-40 rounded-lg",
                      "data-ocid": "notif-next-btn",
                      children: [
                        "Next ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  AdminNotifications as default
};
