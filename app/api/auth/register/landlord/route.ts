import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    message: "Landlord signup endpoint ready for pending application creation."
  });
}
