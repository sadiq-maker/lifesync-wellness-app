import Common "../types/common";
import Types "../types/reminders";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  func reminderToPublic(r : Types.Reminder) : Types.ReminderPublic {
    {
      id = r.id;
      userId = r.userId;
      title = r.title;
      linkedTaskId = r.linkedTaskId;
      reminderTime = r.reminderTime;
      recurrence = r.recurrence;
      createdAt = r.createdAt;
    };
  };

  func alarmToPublic(a : Types.Alarm) : Types.AlarmPublic {
    {
      id = a.id;
      userId = a.userId;
      title = a.title;
      alarmTime = a.alarmTime;
      soundEnabled = a.soundEnabled;
      snoozedUntil = a.snoozedUntil;
      createdAt = a.createdAt;
    };
  };

  func getNextReminderId(reminders : List.List<Types.Reminder>) : Nat {
    reminders.foldLeft(
      0 : Nat,
      func(acc : Nat, r : Types.Reminder) : Nat { if (r.id >= acc) { r.id + 1 } else { acc } },
    )
  };

  func getNextAlarmId(alarms : List.List<Types.Alarm>) : Nat {
    alarms.foldLeft(
      0 : Nat,
      func(acc : Nat, a : Types.Alarm) : Nat { if (a.id >= acc) { a.id + 1 } else { acc } },
    )
  };

  public func createReminder(
    reminders : List.List<Types.Reminder>,
    _nextId : Nat,
    userId : Common.UserId,
    req : Types.CreateReminderRequest,
    now : Common.Timestamp,
  ) : Types.ReminderPublic {
    let id = getNextReminderId(reminders);
    let reminder : Types.Reminder = {
      id;
      userId;
      var title = req.title;
      var linkedTaskId = req.linkedTaskId;
      var reminderTime = req.reminderTime;
      var recurrence = req.recurrence;
      createdAt = now;
    };
    reminders.add(reminder);
    reminderToPublic(reminder);
  };

  public func listRemindersByUser(reminders : List.List<Types.Reminder>, userId : Common.UserId) : [Types.ReminderPublic] {
    reminders.filter(func(r : Types.Reminder) : Bool { Principal.equal(r.userId, userId) })
      .map<Types.Reminder, Types.ReminderPublic>(reminderToPublic)
      .toArray()
  };

  public func deleteReminder(reminders : List.List<Types.Reminder>, userId : Common.UserId, id : Common.ItemId) : Bool {
    let sizeBefore = reminders.size();
    let filtered = reminders.filter(func(r : Types.Reminder) : Bool {
      not (r.id == id and Principal.equal(r.userId, userId))
    });
    reminders.clear();
    reminders.append(filtered);
    reminders.size() < sizeBefore
  };

  public func createAlarm(
    alarms : List.List<Types.Alarm>,
    _nextId : Nat,
    userId : Common.UserId,
    req : Types.CreateAlarmRequest,
    now : Common.Timestamp,
  ) : Types.AlarmPublic {
    let id = getNextAlarmId(alarms);
    let alarm : Types.Alarm = {
      id;
      userId;
      var title = req.title;
      var alarmTime = req.alarmTime;
      var soundEnabled = req.soundEnabled;
      var snoozedUntil = null;
      createdAt = now;
    };
    alarms.add(alarm);
    alarmToPublic(alarm);
  };

  public func listAlarmsByUser(alarms : List.List<Types.Alarm>, userId : Common.UserId) : [Types.AlarmPublic] {
    alarms.filter(func(a : Types.Alarm) : Bool { Principal.equal(a.userId, userId) })
      .map<Types.Alarm, Types.AlarmPublic>(alarmToPublic)
      .toArray()
  };

  public func deleteAlarm(alarms : List.List<Types.Alarm>, userId : Common.UserId, id : Common.ItemId) : Bool {
    let sizeBefore = alarms.size();
    let filtered = alarms.filter(func(a : Types.Alarm) : Bool {
      not (a.id == id and Principal.equal(a.userId, userId))
    });
    alarms.clear();
    alarms.append(filtered);
    alarms.size() < sizeBefore
  };

  public func snoozeAlarm(alarms : List.List<Types.Alarm>, userId : Common.UserId, id : Common.ItemId, newTime : Text) : Bool {
    let found = alarms.find(func(a : Types.Alarm) : Bool {
      a.id == id and Principal.equal(a.userId, userId)
    });
    switch (found) {
      case null { false };
      case (?a) { a.snoozedUntil := ?newTime; true };
    };
  };
};
