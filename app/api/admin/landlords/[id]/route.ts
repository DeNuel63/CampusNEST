import { NextResponse } from "next/server";
import { landlordReviewSchema, parseJson } from "@/lib/validation";

export async function PATCH(request: Request) {
  const parsed = await parseJson(request, landlordReviewSchema);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  return NextResponse.json({
    message: "Landlord reviewed. Approval creates access to landlord listing tools.",
    data: parsed.data
  });
}
