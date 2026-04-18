import Common "../types/common";
import UserTypes "../types/users";
import UserLib "../lib/users";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  users : List.List<UserTypes.User>,
) {
  // Register a new user. User ID is derived deterministically from the email,
  // so registration works regardless of the caller's principal identity.
  public shared func register(email : Text, passwordHash : Text, displayName : Text) : async Bool {
    let now = Time.now();
    UserLib.register(users, email, passwordHash, displayName, now)
  };

  // Login with email + passwordHash. Returns full UserPublic (including isAdmin) on success.
  // Frontend stores this in localStorage — no per-caller principal required.
  public shared func loginUser(email : Text, passwordHash : Text) : async ?UserTypes.UserPublic {
    let now = Time.now();
    UserLib.login(users, email, passwordHash, now)
  };

  // Look up a user by email — used by frontend after login to refresh profile data.
  public shared query func getUserByEmail(email : Text) : async ?UserTypes.UserPublic {
    UserLib.getByEmail(users, email)
  };

  // Caller-based profile lookup — works only when caller matches the registered principal.
  public shared query ({ caller }) func getMyProfile() : async ?UserTypes.UserPublic {
    UserLib.getById(users, caller)
  };

  // Check if a given userId (principal returned from register/login) belongs to admin.
  public shared query func isAdmin(userId : Common.UserId) : async Bool {
    UserLib.isAdminById(users, userId)
  };

  public shared ({ caller }) func updateDisplayName(name : Text) : async Bool {
    UserLib.updateDisplayName(users, caller, name)
  };

  public shared ({ caller }) func updateNotificationPrefs(prefs : UserTypes.NotificationPrefs) : async Bool {
    UserLib.updateNotificationPrefs(users, caller, prefs)
  };

  public shared ({ caller }) func changePassword(oldHash : Text, newHash : Text) : async Bool {
    UserLib.changePassword(users, caller, oldHash, newHash)
  };
};
