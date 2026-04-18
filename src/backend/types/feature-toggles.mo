import Common "common";

module {
  public type FeatureToggle = {
    featureKey : Text;
    featureName : Text;
    description : Text;
    var isEnabled : Bool;
    var lastModifiedAt : Common.Timestamp;
    var lastModifiedBy : Text;
  };

  public type FeatureTogglePublic = {
    featureKey : Text;
    featureName : Text;
    description : Text;
    isEnabled : Bool;
    lastModifiedAt : Common.Timestamp;
    lastModifiedBy : Text;
  };
};
