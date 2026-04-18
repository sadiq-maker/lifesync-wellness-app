// ─── Auth / User ─────────────────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  displayName: string;
  isAdmin: boolean;
  createdAt: number; // timestamp ms
  lastLogin: number;
  isActive: boolean;
  notificationPrefs: NotificationPrefs;
}

export interface NotificationPrefs {
  reminders: boolean;
  alarms: boolean;
  medicineAlerts: boolean;
}

export interface AuthState {
  currentUser: User | null;
  isAuthenticated: boolean;
}

// ─── Task ─────────────────────────────────────────────────────────────────────
export type TaskPriority = "High" | "Medium" | "Low";
export type TaskCategory = "Work" | "Health" | "Personal" | "Study";
export type TaskStatus = "Pending" | "Completed";

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  dueTime: string; // HH:MM
  priority: TaskPriority;
  category: TaskCategory;
  status: TaskStatus;
  createdAt: number;
}

export interface CreateTaskInput {
  title: string;
  description: string;
  dueDate: string;
  dueTime: string;
  priority: TaskPriority;
  category: TaskCategory;
}

// ─── Reminder ─────────────────────────────────────────────────────────────────
export type Recurrence = "Once" | "Daily" | "Weekly";

export interface Reminder {
  id: string;
  userId: string;
  title: string;
  linkedTaskId?: string;
  reminderTime: string; // HH:MM
  recurrence: Recurrence;
  isActive: boolean;
  createdAt: number;
}

export interface CreateReminderInput {
  title: string;
  linkedTaskId?: string;
  reminderTime: string;
  recurrence: Recurrence;
}

// ─── Alarm ────────────────────────────────────────────────────────────────────
export interface Alarm {
  id: string;
  userId: string;
  title: string;
  alarmTime: string; // HH:MM
  soundEnabled: boolean;
  isActive: boolean;
  snoozedUntil?: string; // HH:MM
  createdAt: number;
}

export interface CreateAlarmInput {
  title: string;
  alarmTime: string;
  soundEnabled: boolean;
}

// ─── Notification ─────────────────────────────────────────────────────────────
// These values match the backend NotificationType enum exactly
export type NotificationType =
  | "TaskDue"
  | "ReminderTriggered"
  | "AlarmTriggered"
  | "MedicineTime"
  | "AppointmentSoon";

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: number;
}

// ─── Habit ────────────────────────────────────────────────────────────────────
export type HabitType = "water" | "sleep" | "exercise" | "meditation";

export interface HabitGoal {
  type: HabitType;
  label: string;
  unit: string;
  goal: number;
  icon: string;
}

export interface HabitLog {
  id: string;
  userId: string;
  habitType: HabitType;
  value: number;
  date: string; // YYYY-MM-DD
  loggedAt: number;
}

export interface DailyHabitSummary {
  habitType: HabitType;
  value: number;
  goal: number;
  date: string;
}

// ─── Medicine ─────────────────────────────────────────────────────────────────
export interface Medicine {
  id: string;
  userId: string;
  name: string;
  dosage: string;
  timesPerDay: number;
  times: string[]; // Array of HH:MM
  startDate: string;
  endDate: string;
  notes: string;
  createdAt: number;
}

export interface CreateMedicineInput {
  name: string;
  dosage: string;
  timesPerDay: number;
  times: string[];
  startDate: string;
  endDate: string;
  notes: string;
}

export interface DoseLog {
  id: string;
  userId: string;
  medicineId: string;
  medicineName: string;
  scheduledTime: string;
  status: "taken" | "missed" | "pending";
  loggedAt: number;
  date: string;
}

// ─── Appointment ──────────────────────────────────────────────────────────────
export interface Appointment {
  id: string;
  userId: string;
  title: string;
  contactName: string;
  location: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  notes: string;
  reminderSet: boolean;
  createdAt: number;
}

export interface CreateAppointmentInput {
  title: string;
  contactName: string;
  location: string;
  date: string;
  time: string;
  notes: string;
}

// ─── Alert ────────────────────────────────────────────────────────────────────
export type AlertType = "alarm" | "reminder" | "medicine" | "appointment";

export interface AlertItem {
  id: string;
  type: AlertType;
  title: string;
  message: string;
  triggeredAt: number;
}

// ─── Admin ────────────────────────────────────────────────────────────────────
export interface PlatformStats {
  totalUsers: number;
  totalTasks: number;
  habitsLoggedToday: number;
  totalAppointments: number;
  activeUsersToday: number;
}

export interface AdminUser extends User {
  taskCount: number;
  habitLogs: number;
  appointmentCount: number;
}

export interface SystemSettings {
  adminEmail: string;
  maintenanceMode: boolean;
  platformName: string;
  platformTagline: string;
  defaultWaterGoal: number;
  defaultSleepGoal: number;
  defaultExerciseGoal: number;
  defaultMeditationGoal: number;
}
