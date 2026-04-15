import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import AppointmentsMixin "mixins/appointments-api";
import Types "types/appointments";
import List "mo:core/List";

actor {
  let bookings = List.empty<Types.Booking>();
  let nextBookingId : [var Nat] = [var 0];

  include MixinObjectStorage();
  include AppointmentsMixin(bookings, nextBookingId);
};
