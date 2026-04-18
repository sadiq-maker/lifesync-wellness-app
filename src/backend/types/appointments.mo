import Common "common";

module {
  public type Appointment = {
    id : Common.ItemId;
    userId : Common.UserId;
    var title : Text;
    var doctorName : Text;
    var location : Text;
    var date : Text;
    var time : Text;
    var notes : Text;
    createdAt : Common.Timestamp;
  };

  public type AppointmentPublic = {
    id : Common.ItemId;
    userId : Common.UserId;
    title : Text;
    doctorName : Text;
    location : Text;
    date : Text;
    time : Text;
    notes : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateAppointmentRequest = {
    title : Text;
    doctorName : Text;
    location : Text;
    date : Text;
    time : Text;
    notes : Text;
  };
};
