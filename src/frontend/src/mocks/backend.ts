import type { backendInterface } from "../backend";
import type { ExternalBlob } from "../backend";

const mockBlob = {
  getBytes: async () => new Uint8Array(),
  getDirectURL: () => "https://placehold.co/200x200?text=Handwriting",
  withUploadProgress: () => mockBlob,
} as unknown as ExternalBlob;

export const mockBackend = {
  listBookings: async () => [
    {
      id: BigInt(1),
      studentName: "Aarav Sharma",
      createdAt: BigInt(Date.now() * 1_000_000),
      handwritingImage: mockBlob,
      className: "Class 5",
      schoolName: "Delhi Public School",
    },
  ],
  submitBooking: async (_input) => ({
    confirmationId: BigInt(42),
  }),
} as unknown as backendInterface;
