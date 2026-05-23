import { NextResponse } from "next/server";
import { z } from "zod";
import { getHostel } from "@/lib/repositories/hostels";

const adminListingActionSchema = z.object({
  action: z.enum(["approve", "flag", "deactivate", "reactivate"])
});

type RouteContext = {
  params: {
    id: string;
  };
};

export async function PATCH(request: Request, { params }: RouteContext) {
  const hostel = await getHostel(params.id);

  if (!hostel) {
    return NextResponse.json({ error: "Listing not found." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = adminListingActionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  return NextResponse.json({
    message: "Listing moderation action accepted.",
    data: {
      listingId: params.id,
      action: parsed.data.action
    }
  });
}
