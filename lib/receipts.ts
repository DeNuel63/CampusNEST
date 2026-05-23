import type { Booking } from "@/types";
import { formatCurrency } from "@/lib/utils";

export function buildReceiptReference(booking: Booking) {
  return `CN-${booking.id.toUpperCase()}-${new Date(booking.createdAt).getFullYear()}`;
}

export function createReceiptSummary(booking: Booking) {
  return {
    reference: buildReceiptReference(booking),
    studentName: booking.studentName,
    hostelName: booking.hostelName,
    unitType: booking.unitType,
    totalAmount: formatCurrency(booking.totalAmount),
    platformFee: formatCurrency(booking.platformFee),
    paymentMode: booking.paymentMode,
    status: booking.paymentStatus
  };
}
