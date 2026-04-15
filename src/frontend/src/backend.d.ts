import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type BookingId = bigint;
export type Timestamp = bigint;
export interface BookingInput {
    studentName: string;
    handwritingImage: ExternalBlob;
    className: string;
    schoolName: string;
}
export interface BookingConfirmation {
    confirmationId: BookingId;
}
export interface Booking {
    id: BookingId;
    studentName: string;
    createdAt: Timestamp;
    handwritingImage: ExternalBlob;
    className: string;
    schoolName: string;
}
export interface backendInterface {
    listBookings(): Promise<Array<Booking>>;
    submitBooking(input: BookingInput): Promise<BookingConfirmation>;
}
