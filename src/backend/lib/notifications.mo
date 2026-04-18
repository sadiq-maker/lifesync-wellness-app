import Common "../types/common";
import Types "../types/notifications";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  func toPublic(n : Types.Notification) : Types.NotificationPublic {
    {
      id = n.id;
      userId = n.userId;
      notifType = n.notifType;
      title = n.title;
      message = n.message;
      isRead = n.isRead;
      timestamp = n.timestamp;
    };
  };

  func getNextId(notifications : List.List<Types.Notification>) : Nat {
    notifications.foldLeft(
      0 : Nat,
      func(acc : Nat, n : Types.Notification) : Nat { if (n.id >= acc) { n.id + 1 } else { acc } },
    )
  };

  public func create(
    notifications : List.List<Types.Notification>,
    _nextId : Nat,
    userId : Common.UserId,
    notifType : Common.NotificationType,
    title : Text,
    message : Text,
    now : Common.Timestamp,
  ) : Types.NotificationPublic {
    let id = getNextId(notifications);
    let notif : Types.Notification = {
      id;
      userId;
      notifType;
      title;
      message;
      var isRead = false;
      timestamp = now;
    };
    notifications.add(notif);
    toPublic(notif);
  };

  public func listLast20ByUser(notifications : List.List<Types.Notification>, userId : Common.UserId) : [Types.NotificationPublic] {
    let userNotifs = notifications.filter(func(n : Types.Notification) : Bool {
      Principal.equal(n.userId, userId)
    });
    let arr = userNotifs.toArray();
    let size = arr.size();
    // Take the last 20 (most recent are added last)
    let startIdx : Int = if (size > 20) { size - 20 } else { 0 };
    arr.sliceToArray(startIdx, size).map<Types.Notification, Types.NotificationPublic>(toPublic)
  };

  public func markAllRead(notifications : List.List<Types.Notification>, userId : Common.UserId) {
    notifications.mapInPlace(func(n : Types.Notification) : Types.Notification {
      if (Principal.equal(n.userId, userId) and not n.isRead) {
        n.isRead := true;
      };
      n
    });
  };

  public func unreadCount(notifications : List.List<Types.Notification>, userId : Common.UserId) : Nat {
    notifications.foldLeft(
      0 : Nat,
      func(acc : Nat, n : Types.Notification) : Nat {
        if (Principal.equal(n.userId, userId) and not n.isRead) { acc + 1 } else { acc }
      },
    )
  };
};
