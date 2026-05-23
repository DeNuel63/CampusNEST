import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { landlords } from "@/lib/mock-data";

export default function AdminLandlordsPage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Applications"
        title="Landlords"
        description="Approve, reject, deactivate, or reactivate landlord accounts."
      />
      <div className="mt-6 grid gap-4">
        {landlords.map((landlord) => (
          <article key={landlord.id} className="rounded-xl border border-border bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-ink">{landlord.fullName}</h2>
                <p className="mt-1 text-sm text-gray-600">{landlord.businessName}</p>
                <p className="mt-1 text-sm text-gray-500">{landlord.email}</p>
              </div>
              <Badge variant={landlord.approved ? "success" : "warning"}>
                {landlord.approved ? "approved" : "pending"}
              </Badge>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button type="button" disabled={landlord.approved}>
                Approve
              </Button>
              <Button type="button" variant="neutral">
                Reject
              </Button>
              <Button type="button" variant="destructive">
                Deactivate
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
