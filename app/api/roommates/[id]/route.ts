import { NextResponse } from "next/server";

export async function DELETE() {
  return NextResponse.json({ message: "Roommate request cancelled if not matched." });
}
