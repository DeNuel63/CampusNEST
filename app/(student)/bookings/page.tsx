import { ReceiptText } from "lucide-react";
import { ReceiptView } from "@/components/payment/receipt-view";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { bookings } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function BookingsPage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Student bookings"
        title="Booking history"
        description="Receipts are immutable once generated and remain linked to confirmed payments."
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 font-medium">Hostel</th>
              <th className="px-4 py-3 font-medium">Unit</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Receipt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="px-4 py-4 font-medium text-ink">{booking.hostelName}</td>
                <td className="px-4 py-4 text-gray-600">{booking.unitType}</td>
                <td className="px-4 py-4 font-semibold">{formatCurrency(booking.totalAmount)}</td>
                <td className="px-4 py-4">
                  <Badge variant={booking.status === "confirmed" ? "success" : "warning"}>
                    {booking.status}
                  </Badge>
                </td>
                <td className="px-4 py-4 text-gray-600">{formatDate(booking.createdAt)}</td>
                <td className="px-4 py-4">
                  {booking.receiptUrl ? (
                    <ButtonLink href={booking.receiptUrl} variant="ghost">
                      <ReceiptText className="h-4 w-4" />
                      View
                    </ButtonLink>
                  ) : (
                    <span className="text-gray-400">Pending</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 max-w-2xl">
        <ReceiptView booking={bookings[0]} />
      </div>
    </div>
  );
}
