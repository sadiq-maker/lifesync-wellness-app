import Common "../types/common";
import ApptTypes "../types/appointments";
import ApptLib "../lib/appointments";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  appointments : List.List<ApptTypes.Appointment>,
) {
  public shared ({ caller }) func createAppointment(req : ApptTypes.CreateAppointmentRequest) : async ApptTypes.AppointmentPublic {
    let now = Time.now();
    ApptLib.create(appointments, 0, caller, req, now)
  };

  public shared query ({ caller }) func listMyAppointments() : async [ApptTypes.AppointmentPublic] {
    ApptLib.listByUser(appointments, caller)
  };

  public shared query ({ caller }) func listUpcomingAppointments(today : Text) : async [ApptTypes.AppointmentPublic] {
    ApptLib.listUpcoming(appointments, caller, today)
  };

  public shared query ({ caller }) func listPastAppointments(today : Text) : async [ApptTypes.AppointmentPublic] {
    ApptLib.listPast(appointments, caller, today)
  };
};
