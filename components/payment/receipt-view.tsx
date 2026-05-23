import { ReceiptText } from "lucide-react";
import type { Booking } from "@/types";
import { createReceiptSummary } from "@/lib/receipts";

type ReceiptViewProps = {
  booking: Booking;
};

export function ReceiptView({ booking }: ReceiptViewProps) {
  const receipt = createReceiptSummary(booking);

  return (
    <article className="rounded-xl border border-border bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-blue-50 text-primary">
          <ReceiptText className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-bold text-ink">Receipt {receipt.reference}</h2>
          <p className="text-sm text-gray-600">Immutable booking payment summary</p>
        </div>
      </div>
      <dl className="mt-5 grid gap-3 text-sm">
        {Object.entries(receipt).map(([key, value]) => (
          <div key={key} className="flex justify-between gap-4 border-b border-border pb-3 last:border-b-0">
            <dt className="capitalize text-gray-600">{key.replace(/([A-Z])/g, " $1")}</dt>
            <dd className="font-medium text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
