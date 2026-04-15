import {
  type BookingConfirmation,
  type BookingInput,
  createActor,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";

export function useActor_() {
  return useActor(createActor);
}

export function useSubmitBooking() {
  const { actor, isFetching } = useActor(createActor);

  return useMutation<BookingConfirmation, Error, BookingInput>({
    mutationFn: async (input: BookingInput) => {
      if (!actor) throw new Error("Backend not ready. Please try again.");
      return actor.submitBooking(input);
    },
    // disable while actor is loading
    ...(isFetching && {
      onMutate: async () => {
        throw new Error("Loading");
      },
    }),
  });
}

export function useBookings() {
  return { data: undefined, isLoading: false };
}
