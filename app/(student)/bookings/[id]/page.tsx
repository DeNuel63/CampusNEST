import { notFound } from "next/navigation";
import { ReceiptView } from "@/components/payment/receipt-view";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { bookings } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";

type BookingDetailPageProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams() {
  return bookings.map((booking) => ({ id: booking.id }));
}

export default function BookingDetailPage({ params }: BookingDetailPageProps) {
  const booking = bookings.find((item) => item.id === params.id);

  if (!booking) {
    notFound();
  }

  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Booking detail"
        title={booking.hostelName}
        description="Review booking status, payment mode, amount breakdown, and receipt summary."
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-xl border border-border bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-ink">{booking.unitType}</h2>
              <p className="mt-1 text-sm text-gray-600">{formatDate(booking.createdAt)}</p>
            </div>
            <Badge variant={booking.status === "confirmed" ? "success" : "warning"}>
              {booking.status}
            </Badge>
          </div>

          <dl className="mt-6 grid gap-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-border pb-3">
              <dt className="text-gray-600">Student</dt>
              <dd className="font-medium text-ink">{booking.studentName}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-3">
              <dt className="text-gray-600">Payment mode</dt>
              <dd className="font-medium text-ink">{booking.paymentMode}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-3">
              <dt className="text-gray-600">Base amount</dt>
              <dd className="font-medium text-ink">{formatCurrency(booking.baseAmount)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border pb-3">
              <dt className="text-gray-600">CampusNEST fee</dt>
              <dd className="font-medium text-primary">{formatCurrency(booking.platformFee)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-semibold text-ink">Total paid</dt>
              <dd className="font-bold text-primary">{formatCurrency(booking.totalAmount)}</dd>
            </div>
          </dl>
        </article>

        <ReceiptView booking={booking} />
      </div>
    </div>
  );
}
