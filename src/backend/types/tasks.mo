import Common "common";

module {
  public type Task = {
    id : Common.ItemId;
    userId : Common.UserId;
    var title : Text;
    var description : Text;
    var dueDate : Text;
    var dueTime : Text;
    var priority : Common.Priority;
    var category : Common.Category;
    var completed : Bool;
    createdAt : Common.Timestamp;
  };

  public type TaskPublic = {
    id : Common.ItemId;
    userId : Common.UserId;
    title : Text;
    description : Text;
    dueDate : Text;
    dueTime : Text;
    priority : Common.Priority;
    category : Common.Category;
    completed : Bool;
    createdAt : Common.Timestamp;
  };

  public type CreateTaskRequest = {
    title : Text;
    description : Text;
    dueDate : Text;
    dueTime : Text;
    priority : Common.Priority;
    category : Common.Category;
  };
};
