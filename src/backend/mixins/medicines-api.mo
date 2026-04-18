import Common "../types/common";
import MedTypes "../types/medicines";
import MedLib "../lib/medicines";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  medicines : List.List<MedTypes.Medicine>,
  doseLogs : List.List<MedTypes.DoseLog>,
) {
  public shared ({ caller }) func createMedicine(req : MedTypes.CreateMedicineRequest) : async MedTypes.MedicinePublic {
    let now = Time.now();
    MedLib.create(medicines, 0, caller, req, now)
  };

  public shared query ({ caller }) func listMyMedicines() : async [MedTypes.MedicinePublic] {
    MedLib.listByUser(medicines, caller)
  };

  public shared ({ caller }) func logDose(
    medicineId : Common.ItemId,
    status : { #Taken; #Missed },
    date : Text,
  ) : async MedTypes.DoseLogPublic {
    let now = Time.now();
    MedLib.logDose(doseLogs, 0, caller, medicineId, status, date, now)
  };

  public shared query ({ caller }) func listMyDoseLogs() : async [MedTypes.DoseLogPublic] {
    MedLib.getDoseLogs(doseLogs, caller)
  };

  public shared query ({ caller }) func missedDoseCount() : async Nat {
    MedLib.missedCount(doseLogs, caller)
  };
};
