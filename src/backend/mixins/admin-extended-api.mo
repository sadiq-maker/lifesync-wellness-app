import Common "../types/common";
import UserTypes "../types/users";
import NotifTypes "../types/notifications";
import SysLogTypes "../types/system-logs";
import FeatToggleTypes "../types/feature-toggles";
import TaskTypes "../types/tasks";
import HabitTypes "../types/habits";
import ReminderTypes "../types/reminders";
import ApptTypes "../types/appointments";
import UserLib "../lib/users";
import SysLogLib "../lib/system-logs";
import FeatToggleLib "../lib/feature-toggles";
import NotifLib "../lib/notifications";
import TaskLib "../lib/tasks";
import HabitLib "../lib/habits";
import ApptLib "../lib/appointments";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

mixin (
  users : List.List<UserTypes.User>,
  notifications : List.List<NotifTypes.Notification>,
  systemLogs : List.List<SysLogTypes.SystemLog>,
  featureToggles : List.List<FeatToggleTypes.FeatureToggle>,
  tasks : List.List<TaskTypes.Task>,
  habitLogs : List.List<HabitTypes.HabitLog>,
  reminders : List.List<ReminderTypes.Reminder>,
  appointments : List.List<ApptTypes.Appointment>,
) {
  func requireAdminEmail(adminEmail : Text) {
    if (not UserLib.isAdminEmail(adminEmail)) {
      Runtime.trap("Unauthorized: not admin")
    }
  };

  public shared query func adminGetSystemLogs(adminEmail : Text, limit : Nat) : async [SysLogTypes.SystemLog] {
    requireAdminEmail(adminEmail);
    SysLogLib.getRecentLogs(systemLogs, limit)
  };

  public shared query func adminFilterLogs(adminEmail : Text, eventType : Text) : async [SysLogTypes.SystemLog] {
    requireAdminEmail(adminEmail);
    SysLogLib.filterLogsByType(systemLogs, eventType)
  };

  public shared query func adminGetUserReport(adminEmail : Text, userId : Text) : async {
    user : UserTypes.UserPublic;
    taskCount : Nat;
    reminderCount : Nat;
    habitLogCount : Nat;
    appointmentCount : Nat;
    notificationCount : Nat;
  } {
    requireAdminEmail(adminEmail);
    let targetId = Principal.fromText(userId);
    let user = switch (UserLib.getById(users, targetId)) {
      case (?u) { u };
      case null { Runtime.trap("User not found") };
    };
    let taskCount = tasks.foldLeft(0 : Nat, func(acc : Nat, t : TaskTypes.Task) : Nat {
      if (Principal.equal(t.userId, targetId)) { acc + 1 } else { acc }
    });
    let reminderCount = reminders.foldLeft(0 : Nat, func(acc : Nat, r : ReminderTypes.Reminder) : Nat {
      if (Principal.equal(r.userId, targetId)) { acc + 1 } else { acc }
    });
    let habitLogCount = habitLogs.foldLeft(0 : Nat, func(acc : Nat, h : HabitTypes.HabitLog) : Nat {
      if (Principal.equal(h.userId, targetId)) { acc + 1 } else { acc }
    });
    let appointmentCount = appointments.foldLeft(0 : Nat, func(acc : Nat, a : ApptTypes.Appointment) : Nat {
      if (Principal.equal(a.userId, targetId)) { acc + 1 } else { acc }
    });
    let notificationCount = notifications.foldLeft(0 : Nat, func(acc : Nat, n : NotifTypes.Notification) : Nat {
      if (Principal.equal(n.userId, targetId)) { acc + 1 } else { acc }
    });
    { user; taskCount; reminderCount; habitLogCount; appointmentCount; notificationCount }
  };

  public shared query func adminGetAllUserReports(adminEmail : Text) : async [{
    user : UserTypes.UserPublic;
    taskCount : Nat;
    reminderCount : Nat;
    habitLogCount : Nat;
    appointmentCount : Nat;
    notificationCount : Nat;
  }] {
    requireAdminEmail(adminEmail);
    let allUsers = UserLib.listAll(users);
    allUsers.map<UserTypes.UserPublic, {
      user : UserTypes.UserPublic;
      taskCount : Nat;
      reminderCount : Nat;
      habitLogCount : Nat;
      appointmentCount : Nat;
      notificationCount : Nat;
    }>(func(u : UserTypes.UserPublic) {
      let uid = u.id;
      let taskCount = tasks.foldLeft(0 : Nat, func(acc : Nat, t : TaskTypes.Task) : Nat {
        if (Principal.equal(t.userId, uid)) { acc + 1 } else { acc }
      });
      let reminderCount = reminders.foldLeft(0 : Nat, func(acc : Nat, r : ReminderTypes.Reminder) : Nat {
        if (Principal.equal(r.userId, uid)) { acc + 1 } else { acc }
      });
      let habitLogCount = habitLogs.foldLeft(0 : Nat, func(acc : Nat, h : HabitTypes.HabitLog) : Nat {
        if (Principal.equal(h.userId, uid)) { acc + 1 } else { acc }
      });
      let appointmentCount = appointments.foldLeft(0 : Nat, func(acc : Nat, a : ApptTypes.Appointment) : Nat {
        if (Principal.equal(a.userId, uid)) { acc + 1 } else { acc }
      });
      let notificationCount = notifications.foldLeft(0 : Nat, func(acc : Nat, n : NotifTypes.Notification) : Nat {
        if (Principal.equal(n.userId, uid)) { acc + 1 } else { acc }
      });
      { user = u; taskCount; reminderCount; habitLogCount; appointmentCount; notificationCount }
    })
  };

  public shared query func adminGetFeatureToggles(adminEmail : Text) : async [FeatToggleTypes.FeatureTogglePublic] {
    requireAdminEmail(adminEmail);
    FeatToggleLib.getAllToggles(featureToggles)
  };

  public shared func adminSetFeatureToggle(adminEmail : Text, featureKey : Text, enabled : Bool) : async Bool {
    requireAdminEmail(adminEmail);
    let now = Time.now();
    FeatToggleLib.toggleFeature(featureToggles, featureKey, enabled, adminEmail, now)
  };

  public shared func adminSendNotification(adminEmail : Text, targetUserId : Text, notifType : Text, title : Text, message : Text) : async Bool {
    requireAdminEmail(adminEmail);
    let targetId = Principal.fromText(targetUserId);
    let now = Time.now();
    let nType : Common.NotificationType = switch (notifType) {
      case ("TaskDue") { #TaskDue };
      case ("ReminderTriggered") { #ReminderTriggered };
      case ("AlarmTriggered") { #AlarmTriggered };
      case ("MedicineTime") { #MedicineTime };
      case ("AppointmentSoon") { #AppointmentSoon };
      case (_) { #TaskDue };
    };
    ignore NotifLib.create(notifications, 0, targetId, nType, title, message, now);
    true
  };

  public shared query func adminGetAllNotifications(adminEmail : Text, limit : Nat) : async [NotifTypes.NotificationPublic] {
    requireAdminEmail(adminEmail);
    let arr = notifications.toArray();
    let size = arr.size();
    let startIdx : Int = if (size > limit) { size - limit } else { 0 };
    arr.sliceToArray(startIdx, size).map<NotifTypes.Notification, NotifTypes.NotificationPublic>(
      func(n : NotifTypes.Notification) : NotifTypes.NotificationPublic {
        {
          id = n.id;
          userId = n.userId;
          notifType = n.notifType;
          title = n.title;
          message = n.message;
          isRead = n.isRead;
          timestamp = n.timestamp;
        }
      }
    )
  };
};
