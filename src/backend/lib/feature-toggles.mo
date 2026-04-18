import Common "../types/common";
import Types "../types/feature-toggles";
import List "mo:core/List";

module {
  // Default feature set for the platform
  let DEFAULT_FEATURES : [(Text, Text, Text)] = [
    ("ai_chat", "AI Chat Assistant", "Enable or disable the AI chat assistant"),
    ("habit_tracker", "Habit Tracker", "Enable or disable habit tracking"),
    ("medicine_reminders", "Medicine Reminders", "Enable or disable medicine reminders"),
    ("appointments", "Appointments", "Enable or disable appointment management"),
    ("analytics", "Analytics Dashboard", "Enable or disable analytics for users"),
  ];

  func toPublic(t : Types.FeatureToggle) : Types.FeatureTogglePublic {
    {
      featureKey = t.featureKey;
      featureName = t.featureName;
      description = t.description;
      isEnabled = t.isEnabled;
      lastModifiedAt = t.lastModifiedAt;
      lastModifiedBy = t.lastModifiedBy;
    }
  };

  public func initDefaults(
    toggles : List.List<Types.FeatureToggle>,
    now : Common.Timestamp,
  ) {
    // Only add defaults if toggles list is empty
    if (not toggles.isEmpty()) { return () };
    for ((key, name, desc) in DEFAULT_FEATURES.values()) {
      let toggle : Types.FeatureToggle = {
        featureKey = key;
        featureName = name;
        description = desc;
        var isEnabled = true;
        var lastModifiedAt = now;
        var lastModifiedBy = "system";
      };
      toggles.add(toggle);
    };
  };

  public func toggleFeature(
    toggles : List.List<Types.FeatureToggle>,
    key : Text,
    enabled : Bool,
    adminEmail : Text,
    now : Common.Timestamp,
  ) : Bool {
    let found = toggles.find(func(t : Types.FeatureToggle) : Bool { t.featureKey == key });
    switch (found) {
      case null { false };
      case (?t) {
        t.isEnabled := enabled;
        t.lastModifiedAt := now;
        t.lastModifiedBy := adminEmail;
        true
      };
    }
  };

  public func getToggle(
    toggles : List.List<Types.FeatureToggle>,
    key : Text,
  ) : ?Types.FeatureTogglePublic {
    let found = toggles.find(func(t : Types.FeatureToggle) : Bool { t.featureKey == key });
    switch (found) {
      case null { null };
      case (?t) { ?toPublic(t) };
    }
  };

  public func getAllToggles(
    toggles : List.List<Types.FeatureToggle>,
  ) : [Types.FeatureTogglePublic] {
    toggles.map<Types.FeatureToggle, Types.FeatureTogglePublic>(toPublic).toArray()
  };
};
