module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type ItemId = Nat;

  public type Priority = { #High; #Medium; #Low };
  public type Category = { #Work; #Health; #Personal; #Study };
  public type Recurrence = { #Once; #Daily; #Weekly };
  public type HabitType = { #Water; #Sleep; #Exercise; #Meditation };
  public type NotificationType = { #TaskDue; #ReminderTriggered; #AlarmTriggered; #MedicineTime; #AppointmentSoon };
};
