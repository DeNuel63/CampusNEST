import { NextResponse } from "next/server";
import { listLandlords } from "@/lib/repositories/admin";

export async function GET() {
  return NextResponse.json({ data: await listLandlords() });
}
