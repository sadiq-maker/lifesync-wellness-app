import Common "common";

module {
  public type Reminder = {
    id : Common.ItemId;
    userId : Common.UserId;
    var title : Text;
    var linkedTaskId : ?Common.ItemId;
    var reminderTime : Text;
    var recurrence : Common.Recurrence;
    createdAt : Common.Timestamp;
  };

  public type ReminderPublic = {
    id : Common.ItemId;
    userId : Common.UserId;
    title : Text;
    linkedTaskId : ?Common.ItemId;
    reminderTime : Text;
    recurrence : Common.Recurrence;
    createdAt : Common.Timestamp;
  };

  public type Alarm = {
    id : Common.ItemId;
    userId : Common.UserId;
    var title : Text;
    var alarmTime : Text;
    var soundEnabled : Bool;
    var snoozedUntil : ?Text;
    createdAt : Common.Timestamp;
  };

  public type AlarmPublic = {
    id : Common.ItemId;
    userId : Common.UserId;
    title : Text;
    alarmTime : Text;
    soundEnabled : Bool;
    snoozedUntil : ?Text;
    createdAt : Common.Timestamp;
  };

  public type CreateReminderRequest = {
    title : Text;
    linkedTaskId : ?Common.ItemId;
    reminderTime : Text;
    recurrence : Common.Recurrence;
  };

  public type CreateAlarmRequest = {
    title : Text;
    alarmTime : Text;
    soundEnabled : Bool;
  };
};
