import { NextResponse } from "next/server";
import { listAdminHostels } from "@/lib/repositories/hostels";

export async function GET() {
  return NextResponse.json({ data: await listAdminHostels() });
}
