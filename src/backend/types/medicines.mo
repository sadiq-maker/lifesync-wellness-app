import Common "common";

module {
  public type Medicine = {
    id : Common.ItemId;
    userId : Common.UserId;
    var name : Text;
    var dosage : Text;
    var timesPerDay : Nat;
    var startDate : Text;
    var endDate : Text;
    var notes : Text;
    createdAt : Common.Timestamp;
  };

  public type MedicinePublic = {
    id : Common.ItemId;
    userId : Common.UserId;
    name : Text;
    dosage : Text;
    timesPerDay : Nat;
    startDate : Text;
    endDate : Text;
    notes : Text;
    createdAt : Common.Timestamp;
  };

  public type DoseLog = {
    id : Common.ItemId;
    medicineId : Common.ItemId;
    userId : Common.UserId;
    var status : { #Taken; #Missed };
    date : Text;
    loggedAt : Common.Timestamp;
  };

  public type DoseLogPublic = {
    id : Common.ItemId;
    medicineId : Common.ItemId;
    userId : Common.UserId;
    status : { #Taken; #Missed };
    date : Text;
    loggedAt : Common.Timestamp;
  };

  public type CreateMedicineRequest = {
    name : Text;
    dosage : Text;
    timesPerDay : Nat;
    startDate : Text;
    endDate : Text;
    notes : Text;
  };
};
