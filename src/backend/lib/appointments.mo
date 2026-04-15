import Types "../types/appointments";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  public func createBooking(
    bookings : List.List<Types.Booking>,
    nextId : Nat,
    input : Types.BookingInput,
  ) : Types.Booking {
    Runtime.trap("not implemented");
  };

  public func listBookings(bookings : List.List<Types.Booking>) : [Types.Booking] {
    Runtime.trap("not implemented");
  };
};
