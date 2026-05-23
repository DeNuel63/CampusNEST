import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    message:
      "Offline payment confirmation accepted. Next step: create successful payment, decrement unit count, generate receipt."
  });
}
