import Types "../types/ai-chat";
import Map "mo:core/Map";
import List "mo:core/List";

module {
  // --- Session Storage ---
  // sessions : Map<sessionId, { userId, messages, startedAt, lastActivityAt }>
  // We store messages as a mutable List for efficient appending.
  public type SessionStore = Map.Map<Text, SessionEntry>;
  public type SessionEntry = {
    userId : Text;
    messages : List.List<Types.ChatMessage>;
    startedAt : Int;
    var lastActivityAt : Int;
  };

  func buildSessionId(userId : Text, now : Int) : Text {
    userId # "_" # debug_show(now)
  };

  func getNextMsgId(messages : List.List<Types.ChatMessage>) : Nat {
    messages.foldLeft(
      0 : Nat,
      func(acc : Nat, m : Types.ChatMessage) : Nat { if (m.id >= acc) { m.id + 1 } else { acc } },
    )
  };

  // -----------------------------------------------------------------------
  // initSession — creates a new session for the given userId, returns its id
  // -----------------------------------------------------------------------
  public func initSession(store : SessionStore, userId : Text, now : Int) : Text {
    let sessionId = buildSessionId(userId, now);
    let entry : SessionEntry = {
      userId;
      messages = List.empty<Types.ChatMessage>();
      startedAt = now;
      var lastActivityAt = now;
    };
    store.add(sessionId, entry);
    sessionId
  };

  // -----------------------------------------------------------------------
  // addMessage — appends a message to the session, returns the new ChatMessage
  // -----------------------------------------------------------------------
  public func addMessage(
    store : SessionStore,
    sessionId : Text,
    role : Text,
    content : Text,
    now : Int,
  ) : ?Types.ChatMessage {
    let entry = store.get(sessionId);
    switch (entry) {
      case null { null };
      case (?e) {
        let id = getNextMsgId(e.messages);
        let msg : Types.ChatMessage = { id; role; content; timestamp = now };
        e.messages.add(msg);
        e.lastActivityAt := now;
        ?msg
      };
    }
  };

  // -----------------------------------------------------------------------
  // getSession — returns a snapshot of the session (immutable public type)
  // -----------------------------------------------------------------------
  public func getSession(store : SessionStore, sessionId : Text) : ?Types.ChatSession {
    let entry = store.get(sessionId);
    switch (entry) {
      case null { null };
      case (?e) {
        ?{
          id = sessionId;
          userId = e.userId;
          messages = e.messages.toArray();
          startedAt = e.startedAt;
          lastActivityAt = e.lastActivityAt;
        }
      };
    }
  };

  // -----------------------------------------------------------------------
  // clearSession — removes the session entirely, returns true if found
  // -----------------------------------------------------------------------
  public func clearSession(store : SessionStore, sessionId : Text) : Bool {
    switch (store.get(sessionId)) {
      case null { false };
      case (?_) { store.remove(sessionId); true };
    }
  };

  // -----------------------------------------------------------------------
  // getConversationHistory — returns all messages in order
  // -----------------------------------------------------------------------
  public func getConversationHistory(store : SessionStore, sessionId : Text) : [Types.ChatMessage] {
    let entry = store.get(sessionId);
    switch (entry) {
      case null { [] };
      case (?e) { e.messages.toArray() };
    }
  };
};
