import type {
  Alarm,
  CreateAlarmInput,
  CreateReminderInput,
  Reminder,
} from "@/types";
import { useCallback, useState } from "react";

const INITIAL_REMINDERS: Reminder[] = [
  {
    id: "rem-1",
    userId: "user-001",
    title: "Morning Meditation",
    reminderTime: "07:30",
    recurrence: "Daily",
    isActive: true,
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
  {
    id: "rem-2",
    userId: "user-001",
    title: "Drink Water",
    reminderTime: "10:00",
    recurrence: "Daily",
    isActive: true,
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
  },
  {
    id: "rem-3",
    userId: "user-001",
    title: "Weekly Review",
    reminderTime: "18:00",
    recurrence: "Weekly",
    isActive: true,
    createdAt: Date.now() - 14 * 24 * 60 * 60 * 1000,
  },
];

const INITIAL_ALARMS: Alarm[] = [
  {
    id: "alm-1",
    userId: "user-001",
    title: "Wake Up",
    alarmTime: "06:30",
    soundEnabled: true,
    isActive: true,
    createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
  },
  {
    id: "alm-2",
    userId: "user-001",
    title: "Lunch Break",
    alarmTime: "12:30",
    soundEnabled: false,
    isActive: true,
    createdAt: Date.now() - 10 * 24 * 60 * 60 * 1000,
  },
];

let reminderStore: Reminder[] = [...INITIAL_REMINDERS];
let alarmStore: Alarm[] = [...INITIAL_ALARMS];

export const getRemindersSnapshot = () => reminderStore;
export const getAlarmsSnapshot = () => alarmStore;

export function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>(reminderStore);
  const [alarms, setAlarms] = useState<Alarm[]>(alarmStore);

  const createReminder = useCallback((input: CreateReminderInput) => {
    const reminder: Reminder = {
      id: `rem-${Date.now()}`,
      userId: "user-001",
      ...input,
      isActive: true,
      createdAt: Date.now(),
    };
    reminderStore = [reminder, ...reminderStore];
    setReminders([...reminderStore]);
    return reminder;
  }, []);

  const deleteReminder = useCallback((id: string) => {
    reminderStore = reminderStore.filter((r) => r.id !== id);
    setReminders([...reminderStore]);
  }, []);

  const createAlarm = useCallback((input: CreateAlarmInput) => {
    const alarm: Alarm = {
      id: `alm-${Date.now()}`,
      userId: "user-001",
      ...input,
      isActive: true,
      createdAt: Date.now(),
    };
    alarmStore = [alarm, ...alarmStore];
    setAlarms([...alarmStore]);
    return alarm;
  }, []);

  const deleteAlarm = useCallback((id: string) => {
    alarmStore = alarmStore.filter((a) => a.id !== id);
    setAlarms([...alarmStore]);
  }, []);

  const snoozeAlarm = useCallback((id: string, minutes = 5) => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + minutes);
    const snoozedTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    alarmStore = alarmStore.map((a) =>
      a.id === id ? { ...a, snoozedUntil: snoozedTime } : a,
    );
    setAlarms([...alarmStore]);
  }, []);

  return {
    reminders,
    alarms,
    createReminder,
    deleteReminder,
    createAlarm,
    deleteAlarm,
    snoozeAlarm,
  };
}
