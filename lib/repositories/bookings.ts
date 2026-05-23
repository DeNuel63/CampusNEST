import { bookings } from "@/lib/mock-data";
import { calculatePlatformFee, calculateStudentTotal } from "@/lib/utils";

export async function listBookings() {
  return bookings;
}

export async function getBooking(id: string) {
  return bookings.find((booking) => booking.id === id);
}

export async function previewBooking(baseAmount: number) {
  return {
    baseAmount,
    platformFee: calculatePlatformFee(baseAmount),
    totalAmount: calculateStudentTotal(baseAmount)
  };
}
