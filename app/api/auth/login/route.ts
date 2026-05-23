import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ message: "Login endpoint will delegate to Supabase Auth." });
}
