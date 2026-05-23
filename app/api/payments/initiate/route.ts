import { NextResponse } from "next/server";
import { buildFlutterwavePaymentConfig } from "@/lib/flutterwave";
import { getBooking } from "@/lib/repositories/bookings";
import { z } from "zod";

const initiatePaymentSchema = z.object({
  bookingId: z.string().min(1),
  studentEmail: z.string().email(),
  landlordSubaccountId: z.string().min(1)
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = initiatePaymentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const booking = await getBooking(parsed.data.bookingId);

  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const config = buildFlutterwavePaymentConfig({
    bookingId: booking.id,
    studentEmail: parsed.data.studentEmail,
    studentName: booking.studentName,
    baseAmount: booking.baseAmount,
    landlordSubaccountId: parsed.data.landlordSubaccountId
  });

  return NextResponse.json({ data: config });
}
