import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    message: "Roommate match confirmed; in-app chat unlocks after mutual acceptance."
  });
}
