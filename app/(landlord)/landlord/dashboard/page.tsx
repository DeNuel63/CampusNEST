import { BedDouble, Building2, MessageSquare, WalletCards } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { hostels, transactions } from "@/lib/mock-data";
import { formatCurrency, totalAvailableUnits } from "@/lib/utils";

export default function LandlordDashboardPage() {
  const ownedHostels = hostels.filter((hostel) => hostel.landlordId === "landlord-1");
  const totalUnits = ownedHostels.reduce(
    (sum, hostel) => sum + hostel.units.reduce((unitSum, unit) => unitSum + unit.totalUnits, 0),
    0
  );
  const availableUnits = ownedHostels.reduce(
    (sum, hostel) => sum + totalAvailableUnits(hostel.units),
    0
  );
  const revenue = transactions
    .filter((transaction) => transaction.landlordName === "Grace Adeniyi")
    .reduce((sum, transaction) => sum + transaction.landlordPayout, 0);

  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Landlord dashboard"
        title="Manage listings, availability, chats, and payouts"
        description="Approved landlords can create hostels, upload media, receive booking requests, and track 90% payout records."
        action={<ButtonLink href="/landlord/listings/new">Create listing</ButtonLink>}
      />
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Listings" value={String(ownedHostels.length)} icon={<Building2 />} />
        <StatCard label="Total units" value={String(totalUnits)} icon={<BedDouble />} />
        <StatCard label="Available units" value={String(availableUnits)} icon={<BedDouble />} />
        <StatCard label="Revenue received" value={formatCurrency(revenue)} icon={<WalletCards />} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-xl border border-border bg-white p-5 shadow-sm">
          <h2 className="font-bold text-ink">Recent listings</h2>
          <div className="mt-4 divide-y divide-border">
            {ownedHostels.map((hostel) => (
              <div key={hostel.id} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-medium text-ink">{hostel.name}</p>
                  <p className="text-sm text-gray-600">{totalAvailableUnits(hostel.units)} units available</p>
                </div>
                <Badge variant={hostel.isApproved ? "success" : "warning"}>
                  {hostel.isApproved ? "approved" : "pending"}
                </Badge>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-xl border border-border bg-white p-5 shadow-sm">
          <MessageSquare className="h-5 w-5 text-primary" />
          <h2 className="mt-3 font-bold text-ink">Inbox</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            Conversations from every listing appear in one place. Realtime message streaming will
            subscribe to Supabase chat tables.
          </p>
          <ButtonLink href="/landlord/inbox" className="mt-5" variant="secondary">
            Open inbox
          </ButtonLink>
        </section>
      </div>
    </div>
  );
}
