import Common "../types/common";
import Types "../types/users";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Nat8 "mo:core/Nat8";
import Nat32 "mo:core/Nat32";
import Blob "mo:core/Blob";

module {
  let ADMIN_EMAIL = "sadikbasha17@gmail.com";

  func toPublic(u : Types.User) : Types.UserPublic {
    {
      id = u.id;
      email = u.email;
      displayName = u.displayName;
      isActive = u.isActive;
      isAdmin = isAdminEmail(u.email);
      lastLoginAt = u.lastLoginAt;
      createdAt = u.createdAt;
      notificationPrefs = u.notificationPrefs;
    };
  };

  // djb2 hash of a text string, returns a Nat32.
  // Uses wrapping arithmetic to stay within Nat32 bounds.
  func hashText(s : Text) : Nat32 {
    var h : Nat32 = 5381;
    for (c in s.chars()) {
      let cp : Nat32 = Nat32.fromNat(c.toText().encodeUtf8().toArray()[0].toNat());
      h := ((h << 5) +% h) +% cp;
    };
    h
  };

  // Derive a deterministic unique Principal from an email string.
  // Produces a 29-byte blob: 28 bytes of hash data, last byte is 0x01 (opaque ID type tag).
  // Principal.fromBlob accepts any blob up to 29 bytes; the last byte is the IC type tag.
  public func principalFromEmail(email : Text) : Principal {
    let h1 = hashText(email);
    let h2 = hashText(email # "_v2");
    let h3 = hashText(email # "_v3");
    let h4 = hashText(email # "_v4");
    let h5 = hashText(email # "_v5");
    let h6 = hashText(email # "_v6");
    let h7 = hashText(email # "_v7");
    // 28 data bytes from 7 hash values (4 bytes each), then type tag 0x01 as the LAST byte
    let principalBytes : [Nat8] = [
      Nat8.fromNat32(h1 & 0xFF),
      Nat8.fromNat32((h1 >> 8) & 0xFF),
      Nat8.fromNat32((h1 >> 16) & 0xFF),
      Nat8.fromNat32((h1 >> 24) & 0xFF),
      Nat8.fromNat32(h2 & 0xFF),
      Nat8.fromNat32((h2 >> 8) & 0xFF),
      Nat8.fromNat32((h2 >> 16) & 0xFF),
      Nat8.fromNat32((h2 >> 24) & 0xFF),
      Nat8.fromNat32(h3 & 0xFF),
      Nat8.fromNat32((h3 >> 8) & 0xFF),
      Nat8.fromNat32((h3 >> 16) & 0xFF),
      Nat8.fromNat32((h3 >> 24) & 0xFF),
      Nat8.fromNat32(h4 & 0xFF),
      Nat8.fromNat32((h4 >> 8) & 0xFF),
      Nat8.fromNat32((h4 >> 16) & 0xFF),
      Nat8.fromNat32((h4 >> 24) & 0xFF),
      Nat8.fromNat32(h5 & 0xFF),
      Nat8.fromNat32((h5 >> 8) & 0xFF),
      Nat8.fromNat32((h5 >> 16) & 0xFF),
      Nat8.fromNat32((h5 >> 24) & 0xFF),
      Nat8.fromNat32(h6 & 0xFF),
      Nat8.fromNat32((h6 >> 8) & 0xFF),
      Nat8.fromNat32((h6 >> 16) & 0xFF),
      Nat8.fromNat32((h6 >> 24) & 0xFF),
      Nat8.fromNat32(h7 & 0xFF),
      Nat8.fromNat32((h7 >> 8) & 0xFF),
      Nat8.fromNat32((h7 >> 16) & 0xFF),
      Nat8.fromNat32((h7 >> 24) & 0xFF),
      0x01, // IC opaque ID type tag — MUST be the last byte (29th byte)
    ];
    Blob.fromArray(principalBytes).fromBlob()
  };

  public func register(
    users : List.List<Types.User>,
    email : Text,
    passwordHash : Text,
    displayName : Text,
    now : Common.Timestamp,
  ) : Bool {
    // Check if email already exists
    let exists = users.find(func(u : Types.User) : Bool { u.email == email });
    switch (exists) {
      case (?_) { false };
      case null {
        let id = principalFromEmail(email);
        let user : Types.User = {
          id;
          var email;
          var passwordHash;
          var displayName;
          var isActive = true;
          var lastLoginAt = now;
          createdAt = now;
          var notificationPrefs = {
            remindersEnabled = true;
            alarmsEnabled = true;
            medicineAlertsEnabled = true;
          };
        };
        users.add(user);
        true;
      };
    };
  };

  public func login(
    users : List.List<Types.User>,
    email : Text,
    passwordHash : Text,
    now : Common.Timestamp,
  ) : ?Types.UserPublic {
    let found = users.find(func(u : Types.User) : Bool {
      u.email == email and u.passwordHash == passwordHash and u.isActive
    });
    switch (found) {
      case null { null };
      case (?u) {
        u.lastLoginAt := now;
        ?toPublic(u);
      };
    };
  };

  public func getById(users : List.List<Types.User>, id : Common.UserId) : ?Types.UserPublic {
    let found = users.find(func(u : Types.User) : Bool {
      Principal.equal(u.id, id)
    });
    switch (found) {
      case null { null };
      case (?u) { ?toPublic(u) };
    };
  };

  public func updateDisplayName(users : List.List<Types.User>, id : Common.UserId, name : Text) : Bool {
    let found = users.find(func(u : Types.User) : Bool { Principal.equal(u.id, id) });
    switch (found) {
      case null { false };
      case (?u) { u.displayName := name; true };
    };
  };

  public func updateNotificationPrefs(
    users : List.List<Types.User>,
    id : Common.UserId,
    prefs : Types.NotificationPrefs,
  ) : Bool {
    let found = users.find(func(u : Types.User) : Bool { Principal.equal(u.id, id) });
    switch (found) {
      case null { false };
      case (?u) { u.notificationPrefs := prefs; true };
    };
  };

  public func changePassword(
    users : List.List<Types.User>,
    id : Common.UserId,
    oldHash : Text,
    newHash : Text,
  ) : Bool {
    let found = users.find(func(u : Types.User) : Bool {
      Principal.equal(u.id, id) and u.passwordHash == oldHash
    });
    switch (found) {
      case null { false };
      case (?u) { u.passwordHash := newHash; true };
    };
  };

  public func setActive(users : List.List<Types.User>, id : Common.UserId, active : Bool) : Bool {
    let found = users.find(func(u : Types.User) : Bool { Principal.equal(u.id, id) });
    switch (found) {
      case null { false };
      case (?u) { u.isActive := active; true };
    };
  };

  public func listAll(users : List.List<Types.User>) : [Types.UserPublic] {
    users.map<Types.User, Types.UserPublic>(toPublic).toArray()
  };

  public func isAdminEmail(email : Text) : Bool {
    email == ADMIN_EMAIL
  };

  public func getEmailById(users : List.List<Types.User>, id : Common.UserId) : ?Text {
    let found = users.find(func(u : Types.User) : Bool { Principal.equal(u.id, id) });
    switch (found) {
      case null { null };
      case (?u) { ?u.email };
    };
  };

  public func getByEmail(users : List.List<Types.User>, email : Text) : ?Types.UserPublic {
    let found = users.find(func(u : Types.User) : Bool { u.email == email });
    switch (found) {
      case null { null };
      case (?u) { ?toPublic(u) };
    };
  };

  public func isAdminById(users : List.List<Types.User>, id : Common.UserId) : Bool {
    switch (getEmailById(users, id)) {
      case null { false };
      case (?email) { isAdminEmail(email) };
    };
  };

};
