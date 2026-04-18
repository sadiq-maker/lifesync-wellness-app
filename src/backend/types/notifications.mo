import Common "common";

module {
  public type Notification = {
    id : Common.ItemId;
    userId : Common.UserId;
    notifType : Common.NotificationType;
    title : Text;
    message : Text;
    var isRead : Bool;
    timestamp : Common.Timestamp;
  };

  public type NotificationPublic = {
    id : Common.ItemId;
    userId : Common.UserId;
    notifType : Common.NotificationType;
    title : Text;
    message : Text;
    isRead : Bool;
    timestamp : Common.Timestamp;
  };
};
