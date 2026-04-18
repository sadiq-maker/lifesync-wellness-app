import Common "../types/common";
import UserTypes "../types/users";
import TaskTypes "../types/tasks";
import HabitTypes "../types/habits";
import ApptTypes "../types/appointments";
import UserLib "../lib/users";
import TaskLib "../lib/tasks";
import HabitLib "../lib/habits";
import ApptLib "../lib/appointments";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

mixin (
  users : List.List<UserTypes.User>,
  tasks : List.List<TaskTypes.Task>,
  habitLogs : List.List<HabitTypes.HabitLog>,
  appointments : List.List<ApptTypes.Appointment>,
) {
  // Verify the provided userId belongs to the admin account.
  // Since the app uses anonymous caller identity, admin is verified by stored email.
  func requireAdmin(adminUserId : Common.UserId) {
    if (not UserLib.isAdminById(users, adminUserId)) {
      Runtime.trap("Unauthorized: not admin")
    }
  };

  public shared query func adminListUsers(adminUserId : Common.UserId) : async [UserTypes.UserPublic] {
    requireAdmin(adminUserId);
    UserLib.listAll(users)
  };

  public shared query func adminGetPlatformStats(adminUserId : Common.UserId, today : Text) : async UserTypes.PlatformStats {
    requireAdmin(adminUserId);
    let totalUsers = users.size();
    let totalTasks = TaskLib.countAll(tasks);
    let habitsLoggedToday = HabitLib.countTodayAll(habitLogs, today);
    let totalAppointments = ApptLib.countAll(appointments);
    let oneDayNs : Int = 86_400_000_000_000;
    let now = Time.now();
    let activeUsersToday = users.foldLeft(
      0 : Nat,
      func(acc : Nat, u : UserTypes.User) : Nat {
        if (now - u.lastLoginAt <= oneDayNs) { acc + 1 } else { acc }
      },
    );
    {
      totalUsers;
      totalTasks;
      habitsLoggedToday;
      activeUsersToday;
      totalAppointments;
    }
  };

  public shared func adminDeactivateUser(adminUserId : Common.UserId, userId : Common.UserId) : async Bool {
    requireAdmin(adminUserId);
    UserLib.setActive(users, userId, false)
  };

  public shared func adminReactivateUser(adminUserId : Common.UserId, userId : Common.UserId) : async Bool {
    requireAdmin(adminUserId);
    UserLib.setActive(users, userId, true)
  };
};
