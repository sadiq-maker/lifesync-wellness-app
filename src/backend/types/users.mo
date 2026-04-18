import Common "common";

module {
  public type NotificationPrefs = {
    remindersEnabled : Bool;
    alarmsEnabled : Bool;
    medicineAlertsEnabled : Bool;
  };

  public type User = {
    id : Common.UserId;
    var email : Text;
    var passwordHash : Text;
    var displayName : Text;
    var isActive : Bool;
    var lastLoginAt : Common.Timestamp;
    createdAt : Common.Timestamp;
    var notificationPrefs : NotificationPrefs;
  };

  public type UserPublic = {
    id : Common.UserId;
    email : Text;
    displayName : Text;
    isActive : Bool;
    isAdmin : Bool;
    lastLoginAt : Common.Timestamp;
    createdAt : Common.Timestamp;
    notificationPrefs : NotificationPrefs;
  };

  public type PlatformStats = {
    totalUsers : Nat;
    totalTasks : Nat;
    habitsLoggedToday : Nat;
    activeUsersToday : Nat;
    totalAppointments : Nat;
  };
};
