import Common "../types/common";
import HabitTypes "../types/habits";
import HabitLib "../lib/habits";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  habitLogs : List.List<HabitTypes.HabitLog>,
) {
  public shared ({ caller }) func logHabit(
    habitType : Common.HabitType,
    value : Nat,
    date : Text,
  ) : async HabitTypes.HabitLog {
    let now = Time.now();
    HabitLib.logHabit(habitLogs, 0, caller, habitType, value, date, now)
  };

  public shared query ({ caller }) func getTodayHabitLogs(today : Text) : async [HabitTypes.HabitLog] {
    HabitLib.getTodayLogs(habitLogs, caller, today)
  };

  public shared query ({ caller }) func getWeeklyHabitLogs(dates : [Text]) : async [HabitTypes.HabitLog] {
    HabitLib.getWeeklyLogs(habitLogs, caller, dates)
  };
};
