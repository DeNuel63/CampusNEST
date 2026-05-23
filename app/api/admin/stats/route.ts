import { NextResponse } from "next/server";
import { getAdminStats } from "@/lib/repositories/admin";

export async function GET() {
  return NextResponse.json({ data: await getAdminStats() });
}
