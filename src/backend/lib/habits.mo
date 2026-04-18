import Common "../types/common";
import Types "../types/habits";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  func getNextId(habitLogs : List.List<Types.HabitLog>) : Nat {
    habitLogs.foldLeft(
      0 : Nat,
      func(acc : Nat, h : Types.HabitLog) : Nat { if (h.id >= acc) { h.id + 1 } else { acc } },
    )
  };

  public func logHabit(
    habitLogs : List.List<Types.HabitLog>,
    _nextId : Nat,
    userId : Common.UserId,
    habitType : Common.HabitType,
    value : Nat,
    date : Text,
    now : Common.Timestamp,
  ) : Types.HabitLog {
    let id = getNextId(habitLogs);
    let log : Types.HabitLog = {
      id;
      userId;
      habitType;
      value;
      date;
      createdAt = now;
    };
    habitLogs.add(log);
    log
  };

  public func getTodayLogs(habitLogs : List.List<Types.HabitLog>, userId : Common.UserId, today : Text) : [Types.HabitLog] {
    habitLogs.filter(func(h : Types.HabitLog) : Bool {
      Principal.equal(h.userId, userId) and h.date == today
    }).toArray()
  };

  public func getWeeklyLogs(habitLogs : List.List<Types.HabitLog>, userId : Common.UserId, dates : [Text]) : [Types.HabitLog] {
    habitLogs.filter(func(h : Types.HabitLog) : Bool {
      Principal.equal(h.userId, userId) and
        dates.find(func(d : Text) : Bool { d == h.date }) != null
    }).toArray()
  };

  public func countTodayAll(habitLogs : List.List<Types.HabitLog>, today : Text) : Nat {
    habitLogs.foldLeft(
      0 : Nat,
      func(acc : Nat, h : Types.HabitLog) : Nat { if (h.date == today) { acc + 1 } else { acc } },
    )
  };
};
