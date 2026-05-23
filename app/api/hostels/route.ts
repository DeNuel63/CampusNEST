import { NextResponse } from "next/server";
import { listHostels } from "@/lib/repositories/hostels";
import { hostelFiltersSchema } from "@/lib/validation";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = hostelFiltersSchema.safeParse({
    q: url.searchParams.get("q") ?? undefined,
    gender: url.searchParams.get("gender") ?? undefined,
    amenity: url.searchParams.get("amenity") ?? undefined,
    maxPrice: url.searchParams.get("maxPrice") ?? undefined,
    sort: url.searchParams.get("sort") ?? undefined
  });

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  return NextResponse.json({ data: await listHostels(parsed.data) });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.name || !body?.address || !body?.basePrice) {
    return NextResponse.json(
      { error: "name, address, and basePrice are required." },
      { status: 400 }
    );
  }

  return NextResponse.json(
    { message: "Create hostel listing endpoint ready for Supabase insert and admin approval flow." },
    { status: 202 }
  );
}
