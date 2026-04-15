export interface BookingFormData {
  studentName: string;
  handwritingImage: File | null;
  schoolName: string;
  className: string;
  parentName: string;
  phone: string;
  email: string;
  preferredDate: string;
  message: string;
}

export interface BookingConfirmation {
  confirmationId: string;
  studentName: string;
  submittedAt: string;
}
