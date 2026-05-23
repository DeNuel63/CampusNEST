import { NextResponse } from "next/server";
import { chatThreads } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ data: chatThreads });
}

export async function POST() {
  return NextResponse.json({ message: "Chat thread created or reused for student, landlord, and hostel." });
}
