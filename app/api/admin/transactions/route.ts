import { NextResponse } from "next/server";
import { listTransactions } from "@/lib/repositories/admin";

export async function GET() {
  return NextResponse.json({ data: await listTransactions() });
}
