import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { transactions } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function LandlordPaymentsPage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Payment records"
        title="Payout summary"
        description="Landlords receive 90% of each successful payment through Flutterwave split payments."
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 font-medium">Hostel</th>
              <th className="px-4 py-3 font-medium">Student</th>
              <th className="px-4 py-3 font-medium">Payout</th>
              <th className="px-4 py-3 font-medium">Mode</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td className="px-4 py-4 font-medium">{transaction.hostelName}</td>
                <td className="px-4 py-4 text-gray-600">{transaction.studentName}</td>
                <td className="px-4 py-4 font-semibold">{formatCurrency(transaction.landlordPayout)}</td>
                <td className="px-4 py-4">{transaction.paymentMode}</td>
                <td className="px-4 py-4">
                  <Badge variant={transaction.status === "successful" ? "success" : "warning"}>
                    {transaction.status}
                  </Badge>
                </td>
                <td className="px-4 py-4 text-gray-600">{formatDate(transaction.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
