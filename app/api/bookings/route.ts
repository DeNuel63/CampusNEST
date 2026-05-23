import { NextResponse } from "next/server";
import { getHostel } from "@/lib/repositories/hostels";
import { listBookings, previewBooking } from "@/lib/repositories/bookings";
import { bookingCreateSchema, parseJson } from "@/lib/validation";

export async function GET() {
  return NextResponse.json({ data: await listBookings() });
}

export async function POST(request: Request) {
  const parsed = await parseJson(request, bookingCreateSchema);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const hostel = await getHostel(parsed.data.hostelId);
  const unit = hostel?.units.find((item) => item.id === parsed.data.unitId);

  if (!hostel || !unit) {
    return NextResponse.json({ error: "Hostel or unit not found." }, { status: 404 });
  }

  if (unit.availableUnits <= 0) {
    return NextResponse.json({ error: "Selected unit is fully booked." }, { status: 409 });
  }

  return NextResponse.json(
    {
      message: "Booking created pending online payment or landlord offline confirmation.",
      data: await previewBooking(hostel.basePrice)
    },
    { status: 202 }
  );
}
