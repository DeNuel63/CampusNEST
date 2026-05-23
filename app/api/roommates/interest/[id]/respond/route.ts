import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "Interest accepted or declined by original requester." });
}
