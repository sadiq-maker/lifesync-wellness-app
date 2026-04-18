import UserTypes "types/users";
import TaskTypes "types/tasks";
import ReminderTypes "types/reminders";
import NotifTypes "types/notifications";
import HabitTypes "types/habits";
import MedTypes "types/medicines";
import ApptTypes "types/appointments";
import SysLogTypes "types/system-logs";
import FeatToggleTypes "types/feature-toggles";

import UsersApi "mixins/users-api";
import TasksApi "mixins/tasks-api";
import RemindersApi "mixins/reminders-api";
import NotificationsApi "mixins/notifications-api";
import HabitsApi "mixins/habits-api";
import MedicinesApi "mixins/medicines-api";
import AppointmentsApi "mixins/appointments-api";
import AdminApi "mixins/admin-api";
import AdminExtendedApi "mixins/admin-extended-api";
import AiChatApi "mixins/ai-chat-api";
import AiChatLib "lib/ai-chat";
import FeatToggleLib "lib/feature-toggles";
import List "mo:core/List";
import Map "mo:core/Map";

actor {
  // --- Users ---
  let users = List.empty<UserTypes.User>();

  // --- Tasks ---
  let tasks = List.empty<TaskTypes.Task>();

  // --- Reminders & Alarms ---
  let reminders = List.empty<ReminderTypes.Reminder>();
  let alarms = List.empty<ReminderTypes.Alarm>();

  // --- Notifications ---
  let notifications = List.empty<NotifTypes.Notification>();

  // --- Habits ---
  let habitLogs = List.empty<HabitTypes.HabitLog>();

  // --- Medicines ---
  let medicines = List.empty<MedTypes.Medicine>();
  let doseLogs = List.empty<MedTypes.DoseLog>();

  // --- Appointments ---
  let appointments = List.empty<ApptTypes.Appointment>();

  // --- Admin: System Logs & Feature Toggles ---
  let systemLogs = List.empty<SysLogTypes.SystemLog>();
  let featureToggles = List.empty<FeatToggleTypes.FeatureToggle>();

  // --- AI Chat Sessions (in-memory, not persisted across upgrades by design) ---
  let sessions : AiChatLib.SessionStore = Map.empty<Text, AiChatLib.SessionEntry>();

  // Initialize feature toggle defaults on first run (timestamp 0 is fine for initial setup)
  FeatToggleLib.initDefaults(featureToggles, 0);

  // --- Mixin includes ---
  include UsersApi(users);
  include TasksApi(tasks);
  include RemindersApi(reminders, alarms);
  include NotificationsApi(notifications);
  include HabitsApi(habitLogs);
  include MedicinesApi(medicines, doseLogs);
  include AppointmentsApi(appointments);
  include AdminApi(users, tasks, habitLogs, appointments);
  include AdminExtendedApi(users, notifications, systemLogs, featureToggles, tasks, habitLogs, reminders, appointments);
  include AiChatApi(sessions, notifications);
};
