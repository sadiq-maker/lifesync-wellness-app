import Common "../types/common";
import Types "../types/tasks";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  func toPublic(t : Types.Task) : Types.TaskPublic {
    {
      id = t.id;
      userId = t.userId;
      title = t.title;
      description = t.description;
      dueDate = t.dueDate;
      dueTime = t.dueTime;
      priority = t.priority;
      category = t.category;
      completed = t.completed;
      createdAt = t.createdAt;
    };
  };

  func getNextId(tasks : List.List<Types.Task>) : Nat {
    tasks.foldLeft(
      0 : Nat,
      func(acc : Nat, t : Types.Task) : Nat { if (t.id >= acc) { t.id + 1 } else { acc } },
    )
  };

  public func create(
    tasks : List.List<Types.Task>,
    _nextId : Nat,
    userId : Common.UserId,
    req : Types.CreateTaskRequest,
    now : Common.Timestamp,
  ) : Types.TaskPublic {
    let id = getNextId(tasks);
    let task : Types.Task = {
      id;
      userId;
      var title = req.title;
      var description = req.description;
      var dueDate = req.dueDate;
      var dueTime = req.dueTime;
      var priority = req.priority;
      var category = req.category;
      var completed = false;
      createdAt = now;
    };
    tasks.add(task);
    toPublic(task);
  };

  public func listByUser(tasks : List.List<Types.Task>, userId : Common.UserId) : [Types.TaskPublic] {
    tasks.filter(func(t : Types.Task) : Bool { Principal.equal(t.userId, userId) })
      .map<Types.Task, Types.TaskPublic>(toPublic)
      .toArray()
  };

  public func complete(tasks : List.List<Types.Task>, userId : Common.UserId, id : Common.ItemId) : Bool {
    let found = tasks.find(func(t : Types.Task) : Bool {
      t.id == id and Principal.equal(t.userId, userId)
    });
    switch (found) {
      case null { false };
      case (?t) { t.completed := true; true };
    };
  };

  public func delete(tasks : List.List<Types.Task>, userId : Common.UserId, id : Common.ItemId) : Bool {
    let sizeBefore = tasks.size();
    let filtered = tasks.filter(func(t : Types.Task) : Bool {
      not (t.id == id and Principal.equal(t.userId, userId))
    });
    tasks.clear();
    tasks.append(filtered);
    tasks.size() < sizeBefore
  };

  public func countAll(tasks : List.List<Types.Task>) : Nat {
    tasks.size()
  };
};
