import crypto from "crypto";
import { calculatePlatformFee, calculateStudentTotal } from "@/lib/utils";

export type FlutterwavePaymentPayload = {
  bookingId: string;
  studentEmail: string;
  studentName: string;
  baseAmount: number;
  landlordSubaccountId: string;
};

export function buildFlutterwavePaymentConfig(payload: FlutterwavePaymentPayload) {
  const platformFee = calculatePlatformFee(payload.baseAmount);
  const totalAmount = calculateStudentTotal(payload.baseAmount);

  return {
    tx_ref: payload.bookingId,
    amount: totalAmount,
    currency: "NGN",
    customer: {
      email: payload.studentEmail,
      name: payload.studentName
    },
    subaccounts: [
      {
        id: payload.landlordSubaccountId,
        transaction_split_ratio: 90
      }
    ],
    meta: {
      bookingId: payload.bookingId,
      platformFee
    }
  };
}

export function verifyFlutterwaveSignature(signature: string | null, rawBody: string) {
  const webhookHash = process.env.FLUTTERWAVE_WEBHOOK_HASH;

  if (!webhookHash || !signature) {
    return false;
  }

  if (
    signature.length === webhookHash.length &&
    crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(webhookHash))
  ) {
    return true;
  }

  const expectedHmac = crypto.createHmac("sha256", webhookHash).update(rawBody).digest("hex");
  return (
    signature.length === expectedHmac.length &&
    crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedHmac))
  );
}
