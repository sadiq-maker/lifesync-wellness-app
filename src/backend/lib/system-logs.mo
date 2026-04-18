import Common "../types/common";
import Types "../types/system-logs";
import List "mo:core/List";

module {
  func getNextId(logs : List.List<Types.SystemLog>) : Nat {
    logs.foldLeft(
      0 : Nat,
      func(acc : Nat, l : Types.SystemLog) : Nat { if (l.id >= acc) { l.id + 1 } else { acc } },
    )
  };

  public func addLog(
    logs : List.List<Types.SystemLog>,
    eventType : Text,
    performedBy : Text,
    resourceType : Text,
    resourceId : Text,
    action : Text,
    details : Text,
    now : Common.Timestamp,
  ) : Types.SystemLog {
    let id = getNextId(logs);
    let log : Types.SystemLog = {
      id;
      timestamp = now;
      eventType;
      performedBy;      resourceType;
      resourceId;
      action;
      details;
    };
    logs.add(log);
    log
  };

  public func getRecentLogs(
    logs : List.List<Types.SystemLog>,
    limit : Nat,
  ) : [Types.SystemLog] {
    let arr = logs.toArray();
    let size = arr.size();
    let startIdx : Int = if (size > limit) { size - limit } else { 0 };
    arr.sliceToArray(startIdx, size)
  };

  public func filterLogsByType(
    logs : List.List<Types.SystemLog>,
    eventType : Text,
  ) : [Types.SystemLog] {
    logs.filter(func(l : Types.SystemLog) : Bool { l.eventType == eventType }).toArray()
  };

  public func filterLogsByDateRange(
    logs : List.List<Types.SystemLog>,
    start : Common.Timestamp,
    end_ : Common.Timestamp,
  ) : [Types.SystemLog] {
    logs.filter(func(l : Types.SystemLog) : Bool {
      l.timestamp >= start and l.timestamp <= end_
    }).toArray()
  };
};
