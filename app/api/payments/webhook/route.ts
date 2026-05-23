import { NextResponse } from "next/server";
import { verifyFlutterwaveSignature } from "@/lib/flutterwave";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("verif-hash");

  if (!verifyFlutterwaveSignature(signature, rawBody)) {
    return NextResponse.json({ error: "Invalid Flutterwave signature" }, { status: 401 });
  }

  return NextResponse.json({
    message:
      "Webhook verified. Next step: idempotently confirm payment, decrement unit count, and generate receipt."
  });
}
