import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    message: "Student signup endpoint ready for Supabase email verification and profile trigger."
  });
}
