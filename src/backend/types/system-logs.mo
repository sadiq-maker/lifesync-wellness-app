import Common "common";

module {
  public type SystemLog = {
    id : Common.ItemId;
    timestamp : Common.Timestamp;
    eventType : Text;
    performedBy : Text;
    resourceType : Text;
    resourceId : Text;
    action : Text;
    details : Text;
  };
};
