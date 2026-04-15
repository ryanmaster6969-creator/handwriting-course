import Types "../types/appointments";
import AppointmentsLib "../lib/appointments";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (
  bookings : List.List<Types.Booking>,
  nextBookingId : [var Nat],
) {
  public func submitBooking(input : Types.BookingInput) : async Types.BookingConfirmation {
    Runtime.trap("not implemented");
  };

  public query func listBookings() : async [Types.Booking] {
    Runtime.trap("not implemented");
  };
};
