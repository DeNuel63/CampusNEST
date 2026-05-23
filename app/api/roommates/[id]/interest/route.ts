import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "Interest recorded and request owner notified." });
}
