import Common "../types/common";
import ReminderTypes "../types/reminders";
import ReminderLib "../lib/reminders";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  reminders : List.List<ReminderTypes.Reminder>,
  alarms : List.List<ReminderTypes.Alarm>,
) {
  public shared ({ caller }) func createReminder(req : ReminderTypes.CreateReminderRequest) : async ReminderTypes.ReminderPublic {
    let now = Time.now();
    ReminderLib.createReminder(reminders, 0, caller, req, now)
  };

  public shared query ({ caller }) func listMyReminders() : async [ReminderTypes.ReminderPublic] {
    ReminderLib.listRemindersByUser(reminders, caller)
  };

  public shared ({ caller }) func deleteReminder(id : Common.ItemId) : async Bool {
    ReminderLib.deleteReminder(reminders, caller, id)
  };

  public shared ({ caller }) func createAlarm(req : ReminderTypes.CreateAlarmRequest) : async ReminderTypes.AlarmPublic {
    let now = Time.now();
    ReminderLib.createAlarm(alarms, 0, caller, req, now)
  };

  public shared query ({ caller }) func listMyAlarms() : async [ReminderTypes.AlarmPublic] {
    ReminderLib.listAlarmsByUser(alarms, caller)
  };

  public shared ({ caller }) func deleteAlarm(id : Common.ItemId) : async Bool {
    ReminderLib.deleteAlarm(alarms, caller, id)
  };

  public shared ({ caller }) func snoozeAlarm(id : Common.ItemId, newTime : Text) : async Bool {
    ReminderLib.snoozeAlarm(alarms, caller, id, newTime)
  };
};
