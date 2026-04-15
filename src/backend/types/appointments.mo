import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type BookingId = Nat;
  public type Timestamp = Int;

  public type Booking = {
    id : BookingId;
    studentName : Text;
    handwritingImage : Storage.ExternalBlob;
    schoolName : Text;
    className : Text;
    createdAt : Timestamp;
  };

  public type BookingInput = {
    studentName : Text;
    handwritingImage : Storage.ExternalBlob;
    schoolName : Text;
    className : Text;
  };

  public type BookingConfirmation = {
    confirmationId : BookingId;
  };
};
