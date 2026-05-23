import { NextResponse } from "next/server";
import { canAddFavorite, listFavorites } from "@/lib/repositories/favorites";
import { favoriteCreateSchema, parseJson } from "@/lib/validation";

export async function GET() {
  return NextResponse.json({ data: await listFavorites() });
}

export async function POST(request: Request) {
  const parsed = await parseJson(request, favoriteCreateSchema);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const favorites = await listFavorites();
  if (!(await canAddFavorite(favorites.length))) {
    return NextResponse.json(
      { error: "You already have 2 favorites. Remove one to add this hostel." },
      { status: 409 }
    );
  }

  return NextResponse.json(
    { message: "Favorite added.", data: { hostelId: parsed.data.hostelId } },
    { status: 202 }
  );
}
