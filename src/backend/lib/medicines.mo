import Common "../types/common";
import Types "../types/medicines";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  func medToPublic(m : Types.Medicine) : Types.MedicinePublic {
    {
      id = m.id;
      userId = m.userId;
      name = m.name;
      dosage = m.dosage;
      timesPerDay = m.timesPerDay;
      startDate = m.startDate;
      endDate = m.endDate;
      notes = m.notes;
      createdAt = m.createdAt;
    };
  };

  func doseToPublic(d : Types.DoseLog) : Types.DoseLogPublic {
    {
      id = d.id;
      medicineId = d.medicineId;
      userId = d.userId;
      status = d.status;
      date = d.date;
      loggedAt = d.loggedAt;
    };
  };

  func getNextMedId(medicines : List.List<Types.Medicine>) : Nat {
    medicines.foldLeft(
      0 : Nat,
      func(acc : Nat, m : Types.Medicine) : Nat { if (m.id >= acc) { m.id + 1 } else { acc } },
    )
  };

  func getNextDoseId(doseLogs : List.List<Types.DoseLog>) : Nat {
    doseLogs.foldLeft(
      0 : Nat,
      func(acc : Nat, d : Types.DoseLog) : Nat { if (d.id >= acc) { d.id + 1 } else { acc } },
    )
  };

  public func create(
    medicines : List.List<Types.Medicine>,
    _nextId : Nat,
    userId : Common.UserId,
    req : Types.CreateMedicineRequest,
    now : Common.Timestamp,
  ) : Types.MedicinePublic {
    let id = getNextMedId(medicines);
    let med : Types.Medicine = {
      id;
      userId;
      var name = req.name;
      var dosage = req.dosage;
      var timesPerDay = req.timesPerDay;
      var startDate = req.startDate;
      var endDate = req.endDate;
      var notes = req.notes;
      createdAt = now;
    };
    medicines.add(med);
    medToPublic(med);
  };

  public func listByUser(medicines : List.List<Types.Medicine>, userId : Common.UserId) : [Types.MedicinePublic] {
    medicines.filter(func(m : Types.Medicine) : Bool { Principal.equal(m.userId, userId) })
      .map<Types.Medicine, Types.MedicinePublic>(medToPublic)
      .toArray()
  };

  public func logDose(
    doseLogs : List.List<Types.DoseLog>,
    _nextId : Nat,
    userId : Common.UserId,
    medicineId : Common.ItemId,
    status : { #Taken; #Missed },
    date : Text,
    now : Common.Timestamp,
  ) : Types.DoseLogPublic {
    let id = getNextDoseId(doseLogs);
    let doseLog : Types.DoseLog = {
      id;
      medicineId;
      userId;
      var status;
      date;
      loggedAt = now;
    };
    doseLogs.add(doseLog);
    doseToPublic(doseLog);
  };

  public func getDoseLogs(doseLogs : List.List<Types.DoseLog>, userId : Common.UserId) : [Types.DoseLogPublic] {
    doseLogs.filter(func(d : Types.DoseLog) : Bool { Principal.equal(d.userId, userId) })
      .map<Types.DoseLog, Types.DoseLogPublic>(doseToPublic)
      .toArray()
  };

  public func missedCount(doseLogs : List.List<Types.DoseLog>, userId : Common.UserId) : Nat {
    doseLogs.foldLeft(
      0 : Nat,
      func(acc : Nat, d : Types.DoseLog) : Nat {
        if (Principal.equal(d.userId, userId)) {
          switch (d.status) {
            case (#Missed) { acc + 1 };
            case (_) { acc };
          }
        } else { acc }
      },
    )
  };
};
