import Common "../types/common";
import NotifTypes "../types/notifications";
import NotifLib "../lib/notifications";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  notifications : List.List<NotifTypes.Notification>,
) {
  public shared ({ caller }) func createNotification(
    notifType : Common.NotificationType,
    title : Text,
    message : Text,
  ) : async NotifTypes.NotificationPublic {
    let now = Time.now();
    NotifLib.create(notifications, 0, caller, notifType, title, message, now)
  };

  public shared query ({ caller }) func listMyNotifications() : async [NotifTypes.NotificationPublic] {
    NotifLib.listLast20ByUser(notifications, caller)
  };

  public shared ({ caller }) func markAllNotificationsRead() : async () {
    NotifLib.markAllRead(notifications, caller)
  };

  public shared query ({ caller }) func unreadNotificationCount() : async Nat {
    NotifLib.unreadCount(notifications, caller)
  };
};
