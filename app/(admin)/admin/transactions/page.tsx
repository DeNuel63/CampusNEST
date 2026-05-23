import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { transactions } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function AdminTransactionsPage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Transactions"
        title="All payments and platform fees"
        description="Every online and confirmed offline payment is logged with fee and payout breakdowns."
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-white">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 font-medium">Hostel</th>
              <th className="px-4 py-3 font-medium">Student</th>
              <th className="px-4 py-3 font-medium">Paid</th>
              <th className="px-4 py-3 font-medium">Fee</th>
              <th className="px-4 py-3 font-medium">Landlord payout</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td className="px-4 py-4 font-medium text-ink">{transaction.hostelName}</td>
                <td className="px-4 py-4 text-gray-600">{transaction.studentName}</td>
                <td className="px-4 py-4 font-semibold">{formatCurrency(transaction.amountPaid)}</td>
                <td className="px-4 py-4 text-primary">{formatCurrency(transaction.platformFee)}</td>
                <td className="px-4 py-4">{formatCurrency(transaction.landlordPayout)}</td>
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
