module {
  public type ChatMessage = {
    id : Nat;
    role : Text; // "user" or "assistant"
    content : Text;
    timestamp : Int;
  };

  public type ChatSession = {
    id : Text;
    userId : Text;
    messages : [ChatMessage];
    startedAt : Int;
    lastActivityAt : Int;
  };
};
