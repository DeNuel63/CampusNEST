import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [
      { id: "message-1", content: "The room is available.", senderId: "landlord-1" },
      { id: "message-2", content: "Can I inspect on Saturday?", senderId: "student-1" }
    ]
  });
}

export async function POST() {
  return NextResponse.json({ message: "Message inserted; Supabase Realtime will fan out updates." });
}
