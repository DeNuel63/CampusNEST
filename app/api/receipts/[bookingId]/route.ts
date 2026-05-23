import { NextResponse } from "next/server";
import { getBooking } from "@/lib/repositories/bookings";
import { createReceiptSummary } from "@/lib/receipts";

type RouteContext = {
  params: {
    bookingId: string;
  };
};

export async function GET(_request: Request, { params }: RouteContext) {
  const booking = await getBooking(params.bookingId);

  if (!booking) {
    return NextResponse.json({ error: "Receipt not found" }, { status: 404 });
  }

  return NextResponse.json({ data: createReceiptSummary(booking) });
}
