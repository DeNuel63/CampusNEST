import { NextResponse } from "next/server";
import { getHostel } from "@/lib/repositories/hostels";

type RouteContext = {
  params: {
    id: string;
  };
};

export async function GET(_request: Request, { params }: RouteContext) {
  const hostel = await getHostel(params.id);

  if (!hostel) {
    return NextResponse.json({ error: "Hostel not found" }, { status: 404 });
  }

  return NextResponse.json({ data: hostel });
}

export async function PATCH() {
  return NextResponse.json({ message: "Update hostel endpoint ready for landlord ownership checks." });
}

export async function DELETE() {
  return NextResponse.json({ message: "Deactivate hostel endpoint ready for landlord/admin checks." });
}
