import Common "common";

module {
  public type HabitLog = {
    id : Common.ItemId;
    userId : Common.UserId;
    habitType : Common.HabitType;
    value : Nat;
    date : Text;
    createdAt : Common.Timestamp;
  };
};
