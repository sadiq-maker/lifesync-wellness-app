import Common "../types/common";
import TaskTypes "../types/tasks";
import TaskLib "../lib/tasks";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  tasks : List.List<TaskTypes.Task>,
) {
  public shared ({ caller }) func createTask(req : TaskTypes.CreateTaskRequest) : async TaskTypes.TaskPublic {
    let now = Time.now();
    TaskLib.create(tasks, 0, caller, req, now)
  };

  public shared query ({ caller }) func listMyTasks() : async [TaskTypes.TaskPublic] {
    TaskLib.listByUser(tasks, caller)
  };

  public shared ({ caller }) func completeTask(id : Common.ItemId) : async Bool {
    TaskLib.complete(tasks, caller, id)
  };

  public shared ({ caller }) func deleteTask(id : Common.ItemId) : async Bool {
    TaskLib.delete(tasks, caller, id)
  };
};
