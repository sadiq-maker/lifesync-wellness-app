import type { AlertItem, AlertType, NotificationType } from "@/types";

type AlertCallback = (alert: AlertItem) => void;
type NotifyCallback = (
  type: NotificationType,
  title: string,
  message: string,
) => void;

// ─── Constants ────────────────────────────────────────────────────────────────

const ESCALATION_DELAY_MS = 5 * 60 * 1000; // 5 minutes

// ─── State ────────────────────────────────────────────────────────────────────

let pollingInterval: ReturnType<typeof setInterval> | null = null;
const alertCallbacks: AlertCallback[] = [];
const notifyCallbacks: NotifyCallback[] = [];

// Track fired alerts by key to avoid duplicate triggers within the same minute
const firedAlerts = new Set<string>();

// Track pending escalations: key → timestamp when gentle notification was fired
const pendingEscalations = new Map<string, number>();

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getCurrentHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function checkDue(scheduledTime: string, snoozedUntil?: string): boolean {
  const now = getCurrentHHMM();
  if (snoozedUntil && now < snoozedUntil) return false;
  return now === scheduledTime;
}

function addMinutes(hhmm: string, mins: number): string {
  const [h, m] = hhmm.split(":").map(Number);
  const total = h * 60 + m + mins;
  const newH = Math.floor(total / 60) % 24;
  const newM = total % 60;
  return `${String(newH).padStart(2, "0")}:${String(newM).padStart(2, "0")}`;
}

// ─── Public API ───────────────────────────────────────────────────────────────

export function onAlert(cb: AlertCallback) {
  alertCallbacks.push(cb);
}

export function onNotify(cb: NotifyCallback) {
  notifyCallbacks.push(cb);
}

/**
 * Call this when the user dismisses or snoozes a reminder or medicine alert.
 * Removes the item from the pending-escalation map so no alarm is fired.
 */
export function acknowledgeAlert(itemKey: string) {
  pendingEscalations.delete(itemKey);
}

// ─── Internal fire ────────────────────────────────────────────────────────────

function fireAlert(
  id: string,
  alertType: AlertType,
  notifType: NotificationType,
  title: string,
  message: string,
) {
  if (firedAlerts.has(id)) return;
  firedAlerts.add(id);

  const alert: AlertItem = {
    id,
    type: alertType,
    title,
    message,
    triggeredAt: Date.now(),
  };

  for (const cb of alertCallbacks) cb(alert);
  for (const cb of notifyCallbacks) cb(notifType, title, message);
}

/**
 * Fire a gentle notification and register it for escalation tracking.
 * If the user does not acknowledge within ESCALATION_DELAY_MS, the next
 * poll tick will fire an alarm-style alert.
 */
function fireGentleWithEscalation(
  alertId: string,
  itemKey: string,
  alertType: AlertType,
  notifType: NotificationType,
  title: string,
  message: string,
) {
  fireAlert(alertId, alertType, notifType, title, message);
  // Only register for escalation the first time (gentle notification fired)
  if (!pendingEscalations.has(itemKey)) {
    pendingEscalations.set(itemKey, Date.now());
  }
}

/**
 * On every tick, check if any pending escalations have exceeded 5 minutes.
 * If so, fire an alarm-style alert and remove from the map.
 */
function checkEscalations() {
  const now = Date.now();
  for (const [key, firedAt] of pendingEscalations.entries()) {
    if (now - firedAt >= ESCALATION_DELAY_MS) {
      pendingEscalations.delete(key);

      // Derive a unique alarm alert id from the escalation key
      const alarmAlertId = `esc-${key}`;
      if (firedAlerts.has(alarmAlertId)) continue;
      firedAlerts.add(alarmAlertId);

      // Parse original title from the key (format: "reminder-<id>-<HH:MM>" or "medicine-<id>-<HH:MM>")
      const parts = key.split("-");
      const kind = parts[0]; // "reminder" or "medicine"
      const time = parts[parts.length - 1];
      const rawTitle =
        kind === "medicine" ? `Medicine at ${time}` : `Reminder at ${time}`;

      const alarmTitle = `⏰ Alarm: ${rawTitle}`;
      const alarmMessage = `You missed the ${kind} scheduled at ${time}. Please attend to it now!`;

      const alarmAlert: AlertItem = {
        id: alarmAlertId,
        type: "alarm",
        title: alarmTitle,
        message: alarmMessage,
        triggeredAt: Date.now(),
      };

      for (const cb of alertCallbacks) cb(alarmAlert);
      for (const cb of notifyCallbacks)
        cb("AlarmTriggered", alarmTitle, alarmMessage);
    }
  }
}

// ─── Poll data shape ──────────────────────────────────────────────────────────

export interface PollData {
  reminders: Array<{
    id: string;
    title: string;
    reminderTime: string;
    isActive: boolean;
  }>;
  alarms: Array<{
    id: string;
    title: string;
    alarmTime: string;
    isActive: boolean;
    snoozedUntil?: string;
  }>;
  medicines: Array<{ id: string; name: string; times: string[] }>;
  appointments: Array<{
    id: string;
    title: string;
    date: string;
    time: string;
  }>;
  tasks: Array<{
    id: string;
    title: string;
    dueDate: string;
    dueTime: string;
    status: string;
  }>;
}

// ─── Core poll logic ──────────────────────────────────────────────────────────

export function poll(data: PollData) {
  const now = getCurrentHHMM();
  const todayDate = new Date().toISOString().split("T")[0];

  // Check escalations first on every tick
  checkEscalations();

  // Reminders — gentle notification + escalation tracking
  for (const r of data.reminders) {
    if (!r.isActive) continue;
    const alertId = `rem-${r.id}-${todayDate}-${r.reminderTime}`;
    const itemKey = `reminder-${r.id}-${r.reminderTime}`;
    if (checkDue(r.reminderTime)) {
      fireGentleWithEscalation(
        alertId,
        itemKey,
        "reminder",
        "ReminderTriggered",
        r.title,
        `Reminder: ${r.title} at ${r.reminderTime}`,
      );
    }
  }

  // Alarms (standalone alarms are already escalated; fire as-is)
  for (const a of data.alarms) {
    if (!a.isActive) continue;
    const alertId = `alm-${a.id}-${todayDate}-${a.alarmTime}`;
    if (checkDue(a.alarmTime, a.snoozedUntil)) {
      fireAlert(
        alertId,
        "alarm",
        "AlarmTriggered",
        a.title,
        `Alarm: ${a.title} — Time to act!`,
      );
    }
  }

  // Medicines — gentle notification + escalation tracking
  for (const m of data.medicines) {
    for (const t of m.times) {
      const alertId = `med-${m.id}-${todayDate}-${t}`;
      const itemKey = `medicine-${m.id}-${t}`;
      if (checkDue(t)) {
        fireGentleWithEscalation(
          alertId,
          itemKey,
          "medicine",
          "MedicineTime",
          `Medicine: ${m.name}`,
          `Take ${m.name} now (${t})`,
        );
      }
    }
  }

  // Appointments — warn 30 minutes before
  for (const apt of data.appointments) {
    if (apt.date !== todayDate) continue;
    const warnTime = addMinutes(apt.time, -30);
    const alertId = `apt-${apt.id}-${todayDate}-warn`;
    if (checkDue(warnTime)) {
      fireAlert(
        alertId,
        "appointment",
        "AppointmentSoon",
        apt.title,
        `Appointment in 30 minutes: ${apt.title}`,
      );
    }
  }

  // Tasks due within the next hour (or up to 1 minute past due to catch polling jitter)
  const [nowH, nowM] = now.split(":").map(Number);
  const nowMinutes = nowH * 60 + nowM;

  for (const t of data.tasks) {
    if (t.status === "Completed" || t.dueDate !== todayDate) continue;
    // Guard: skip tasks with missing or malformed dueTime
    if (!t.dueTime || !/^\d{2}:\d{2}$/.test(t.dueTime)) continue;
    const [th, tm] = t.dueTime.split(":").map(Number);
    const taskMinutes = th * 60 + tm;
    const diff = taskMinutes - nowMinutes;
    // diff >= -1 catches exact due time (diff=0) and 1 minute past due (diff=-1)
    if (diff >= -1 && diff <= 60) {
      const alertId = `task-${t.id}-${todayDate}-due`;
      fireAlert(
        alertId,
        "reminder",
        "TaskDue",
        "Task Due Soon",
        `"${t.title}" is due at ${t.dueTime}`,
      );
    }
  }
}

// ─── Polling lifecycle ────────────────────────────────────────────────────────

export function startPolling(getData: () => PollData, intervalMs = 60_000) {
  if (pollingInterval) return;
  poll(getData()); // immediate first check
  pollingInterval = setInterval(() => poll(getData()), intervalMs);
}

export function stopPolling() {
  if (pollingInterval) {
    clearInterval(pollingInterval);
    pollingInterval = null;
  }
}
