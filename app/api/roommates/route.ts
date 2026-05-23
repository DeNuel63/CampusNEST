import { NextResponse } from "next/server";
import {
  listActiveRoommateRequests,
  studentHasActiveRoommateRequest
} from "@/lib/repositories/roommates";
import { parseJson, roommateRequestCreateSchema } from "@/lib/validation";

export async function GET() {
  return NextResponse.json({ data: await listActiveRoommateRequests() });
}

export async function POST(request: Request) {
  const parsed = await parseJson(request, roommateRequestCreateSchema);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  if (await studentHasActiveRoommateRequest("student-1")) {
    return NextResponse.json(
      { error: "Students can only have one active roommate request at a time." },
      { status: 409 }
    );
  }

  return NextResponse.json(
    { message: "Roommate request created.", data: parsed.data },
    { status: 202 }
  );
}
