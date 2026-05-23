import { Building2, ShieldCheck, UsersRound, WalletCards } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { StatCard } from "@/components/shared/stat-card";
import { ButtonLink } from "@/components/ui/button";
import { hostels, landlords, transactions } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function AdminDashboardPage() {
  const platformRevenue = transactions.reduce((sum, transaction) => sum + transaction.platformFee, 0);
  const pendingLandlords = landlords.filter((landlord) => !landlord.approved).length;

  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Admin dashboard"
        title="Platform control center"
        description="Review landlords, moderate listings, track transactions, and monitor the 10% platform revenue."
      />
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Platform revenue" value={formatCurrency(platformRevenue)} icon={<WalletCards />} />
        <StatCard label="Hostel listings" value={String(hostels.length)} icon={<Building2 />} />
        <StatCard label="Landlords" value={String(landlords.length)} icon={<UsersRound />} />
        <StatCard label="Pending approvals" value={String(pendingLandlords)} icon={<ShieldCheck />} />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <ButtonLink href="/admin/landlords" variant="secondary">
          Review landlords
        </ButtonLink>
        <ButtonLink href="/admin/listings" variant="secondary">
          Moderate listings
        </ButtonLink>
        <ButtonLink href="/admin/transactions" variant="secondary">
          View transactions
        </ButtonLink>
      </div>
    </div>
  );
}
