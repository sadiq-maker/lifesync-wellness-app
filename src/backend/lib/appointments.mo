import Common "../types/common";
import Types "../types/appointments";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  func toPublic(a : Types.Appointment) : Types.AppointmentPublic {
    {
      id = a.id;
      userId = a.userId;
      title = a.title;
      doctorName = a.doctorName;
      location = a.location;
      date = a.date;
      time = a.time;
      notes = a.notes;
      createdAt = a.createdAt;
    };
  };

  func getNextId(appointments : List.List<Types.Appointment>) : Nat {
    appointments.foldLeft(
      0 : Nat,
      func(acc : Nat, a : Types.Appointment) : Nat { if (a.id >= acc) { a.id + 1 } else { acc } },
    )
  };

  public func create(
    appointments : List.List<Types.Appointment>,
    _nextId : Nat,
    userId : Common.UserId,
    req : Types.CreateAppointmentRequest,
    now : Common.Timestamp,
  ) : Types.AppointmentPublic {
    let id = getNextId(appointments);
    let appt : Types.Appointment = {
      id;
      userId;
      var title = req.title;
      var doctorName = req.doctorName;
      var location = req.location;
      var date = req.date;
      var time = req.time;
      var notes = req.notes;
      createdAt = now;
    };
    appointments.add(appt);
    toPublic(appt);
  };

  public func listByUser(appointments : List.List<Types.Appointment>, userId : Common.UserId) : [Types.AppointmentPublic] {
    appointments.filter(func(a : Types.Appointment) : Bool { Principal.equal(a.userId, userId) })
      .map<Types.Appointment, Types.AppointmentPublic>(toPublic)
      .toArray()
  };

  public func listUpcoming(appointments : List.List<Types.Appointment>, userId : Common.UserId, today : Text) : [Types.AppointmentPublic] {
    appointments.filter(func(a : Types.Appointment) : Bool {
      Principal.equal(a.userId, userId) and a.date >= today
    }).map<Types.Appointment, Types.AppointmentPublic>(toPublic).toArray()
  };

  public func listPast(appointments : List.List<Types.Appointment>, userId : Common.UserId, today : Text) : [Types.AppointmentPublic] {
    appointments.filter(func(a : Types.Appointment) : Bool {
      Principal.equal(a.userId, userId) and a.date < today
    }).map<Types.Appointment, Types.AppointmentPublic>(toPublic).toArray()
  };

  public func countAll(appointments : List.List<Types.Appointment>) : Nat {
    appointments.size()
  };
};
