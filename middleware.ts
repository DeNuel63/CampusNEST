import { NextResponse, type NextRequest } from "next/server";

const protectedRoutePrefixes = [
  "/favorites",
  "/compare",
  "/bookings",
  "/chat",
  "/roommates/post",
  "/roommates/my-request",
  "/roommates/matches",
  "/landlord",
  "/admin"
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = protectedRoutePrefixes.some((prefix) => pathname.startsWith(prefix));

  if (!isProtected) {
    return NextResponse.next();
  }

  // Supabase role checks will be enabled once project credentials are configured.
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
