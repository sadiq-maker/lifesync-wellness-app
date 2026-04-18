import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MedicinePublic {
    id: ItemId;
    endDate: string;
    dosage: string;
    userId: UserId;
    name: string;
    createdAt: Timestamp;
    notes: string;
    timesPerDay: bigint;
    startDate: string;
}
export type Timestamp = bigint;
export interface UserPublic {
    id: UserId;
    displayName: string;
    lastLoginAt: Timestamp;
    createdAt: Timestamp;
    isActive: boolean;
    email: string;
    isAdmin: boolean;
    notificationPrefs: NotificationPrefs;
}
export interface DoseLogPublic {
    id: ItemId;
    status: Variant_Missed_Taken;
    userId: UserId;
    date: string;
    medicineId: ItemId;
    loggedAt: Timestamp;
}
export interface CreateMedicineRequest {
    endDate: string;
    dosage: string;
    name: string;
    notes: string;
    timesPerDay: bigint;
    startDate: string;
}
export interface SystemLog {
    id: ItemId;
    action: string;
    resourceId: string;
    resourceType: string;
    performedBy: string;
    timestamp: Timestamp;
    details: string;
    eventType: string;
}
export interface CreateAppointmentRequest {
    title: string;
    date: string;
    time: string;
    notes: string;
    doctorName: string;
    location: string;
}
export interface HabitLog {
    id: ItemId;
    value: bigint;
    userId: UserId;
    date: string;
    habitType: HabitType;
    createdAt: Timestamp;
}
export interface AppointmentPublic {
    id: ItemId;
    title: string;
    userId: UserId;
    date: string;
    createdAt: Timestamp;
    time: string;
    notes: string;
    doctorName: string;
    location: string;
}
export interface CreateTaskRequest {
    title: string;
    dueDate: string;
    description: string;
    dueTime: string;
    category: Category;
    priority: Priority;
}
export interface AlarmPublic {
    id: ItemId;
    title: string;
    userId: UserId;
    createdAt: Timestamp;
    alarmTime: string;
    soundEnabled: boolean;
    snoozedUntil?: string;
}
export type UserId = Principal;
export interface TaskPublic {
    id: ItemId;
    title: string;
    userId: UserId;
    createdAt: Timestamp;
    completed: boolean;
    dueDate: string;
    description: string;
    dueTime: string;
    category: Category;
    priority: Priority;
}
export type ItemId = bigint;
export interface ReminderPublic {
    id: ItemId;
    title: string;
    userId: UserId;
    createdAt: Timestamp;
    recurrence: Recurrence;
    reminderTime: string;
    linkedTaskId?: ItemId;
}
export interface FeatureTogglePublic {
    featureKey: string;
    description: string;
    isEnabled: boolean;
    lastModifiedAt: Timestamp;
    lastModifiedBy: string;
    featureName: string;
}
export interface ChatMessage {
    id: bigint;
    content: string;
    role: string;
    timestamp: bigint;
}
export interface CreateReminderRequest {
    title: string;
    recurrence: Recurrence;
    reminderTime: string;
    linkedTaskId?: ItemId;
}
export interface PlatformStats {
    totalTasks: bigint;
    habitsLoggedToday: bigint;
    activeUsersToday: bigint;
    totalUsers: bigint;
    totalAppointments: bigint;
}
export interface CreateAlarmRequest {
    title: string;
    alarmTime: string;
    soundEnabled: boolean;
}
export interface NotificationPublic {
    id: ItemId;
    title: string;
    notifType: NotificationType;
    userId: UserId;
    isRead: boolean;
    message: string;
    timestamp: Timestamp;
}
export interface NotificationPrefs {
    remindersEnabled: boolean;
    alarmsEnabled: boolean;
    medicineAlertsEnabled: boolean;
}
export enum Category {
    Study = "Study",
    Health = "Health",
    Work = "Work",
    Personal = "Personal"
}
export enum HabitType {
    Sleep = "Sleep",
    Exercise = "Exercise",
    Water = "Water",
    Meditation = "Meditation"
}
export enum NotificationType {
    ReminderTriggered = "ReminderTriggered",
    AlarmTriggered = "AlarmTriggered",
    MedicineTime = "MedicineTime",
    AppointmentSoon = "AppointmentSoon",
    TaskDue = "TaskDue"
}
export enum Priority {
    Low = "Low",
    High = "High",
    Medium = "Medium"
}
export enum Recurrence {
    Weekly = "Weekly",
    Once = "Once",
    Daily = "Daily"
}
export enum Variant_Missed_Taken {
    Missed = "Missed",
    Taken = "Taken"
}
export interface backendInterface {
    adminDeactivateUser(adminUserId: UserId, userId: UserId): Promise<boolean>;
    adminFilterLogs(adminEmail: string, eventType: string): Promise<Array<SystemLog>>;
    adminGetAllNotifications(adminEmail: string, limit: bigint): Promise<Array<NotificationPublic>>;
    adminGetAllUserReports(adminEmail: string): Promise<Array<{
        appointmentCount: bigint;
        habitLogCount: bigint;
        user: UserPublic;
        notificationCount: bigint;
        reminderCount: bigint;
        taskCount: bigint;
    }>>;
    adminGetFeatureToggles(adminEmail: string): Promise<Array<FeatureTogglePublic>>;
    adminGetPlatformStats(adminUserId: UserId, today: string): Promise<PlatformStats>;
    adminGetSystemLogs(adminEmail: string, limit: bigint): Promise<Array<SystemLog>>;
    adminGetUserReport(adminEmail: string, userId: string): Promise<{
        appointmentCount: bigint;
        habitLogCount: bigint;
        user: UserPublic;
        notificationCount: bigint;
        reminderCount: bigint;
        taskCount: bigint;
    }>;
    adminListUsers(adminUserId: UserId): Promise<Array<UserPublic>>;
    adminReactivateUser(adminUserId: UserId, userId: UserId): Promise<boolean>;
    adminSendNotification(adminEmail: string, targetUserId: string, notifType: string, title: string, message: string): Promise<boolean>;
    adminSetFeatureToggle(adminEmail: string, featureKey: string, enabled: boolean): Promise<boolean>;
    changePassword(oldHash: string, newHash: string): Promise<boolean>;
    clearChatSession(sessionId: string): Promise<boolean>;
    completeTask(id: ItemId): Promise<boolean>;
    createAlarm(req: CreateAlarmRequest): Promise<AlarmPublic>;
    createAppointment(req: CreateAppointmentRequest): Promise<AppointmentPublic>;
    createMedicine(req: CreateMedicineRequest): Promise<MedicinePublic>;
    createNotification(notifType: NotificationType, title: string, message: string): Promise<NotificationPublic>;
    createReminder(req: CreateReminderRequest): Promise<ReminderPublic>;
    createTask(req: CreateTaskRequest): Promise<TaskPublic>;
    deleteAlarm(id: ItemId): Promise<boolean>;
    deleteReminder(id: ItemId): Promise<boolean>;
    deleteTask(id: ItemId): Promise<boolean>;
    getChatHistory(sessionId: string): Promise<Array<ChatMessage>>;
    getMyProfile(): Promise<UserPublic | null>;
    getTodayHabitLogs(today: string): Promise<Array<HabitLog>>;
    getUserByEmail(email: string): Promise<UserPublic | null>;
    getWeeklyHabitLogs(dates: Array<string>): Promise<Array<HabitLog>>;
    isAdmin(userId: UserId): Promise<boolean>;
    listMyAlarms(): Promise<Array<AlarmPublic>>;
    listMyAppointments(): Promise<Array<AppointmentPublic>>;
    listMyDoseLogs(): Promise<Array<DoseLogPublic>>;
    listMyMedicines(): Promise<Array<MedicinePublic>>;
    listMyNotifications(): Promise<Array<NotificationPublic>>;
    listMyReminders(): Promise<Array<ReminderPublic>>;
    listMyTasks(): Promise<Array<TaskPublic>>;
    listPastAppointments(today: string): Promise<Array<AppointmentPublic>>;
    listUpcomingAppointments(today: string): Promise<Array<AppointmentPublic>>;
    logDose(medicineId: ItemId, status: Variant_Missed_Taken, date: string): Promise<DoseLogPublic>;
    logHabit(habitType: HabitType, value: bigint, date: string): Promise<HabitLog>;
    loginUser(email: string, passwordHash: string): Promise<UserPublic | null>;
    markAllNotificationsRead(): Promise<void>;
    missedDoseCount(): Promise<bigint>;
    register(email: string, passwordHash: string, displayName: string): Promise<boolean>;
    sendChatMessage(sessionId: string, userMessage: string): Promise<string>;
    snoozeAlarm(id: ItemId, newTime: string): Promise<boolean>;
    startChatSession(): Promise<string>;
    unreadNotificationCount(): Promise<bigint>;
    updateDisplayName(name: string): Promise<boolean>;
    updateNotificationPrefs(prefs: NotificationPrefs): Promise<boolean>;
}
