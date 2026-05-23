import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { hostels } from "@/lib/mock-data";
import { calculateStudentTotal, formatCurrency, totalAvailableUnits } from "@/lib/utils";

export default function LandlordListingsPage() {
  const ownedHostels = hostels.filter((hostel) => hostel.landlordId === "landlord-1");

  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Listing manager"
        title="My listings"
        description="Create, edit, pause, delete, and update availability for each unit type."
        action={<ButtonLink href="/landlord/listings/new">New listing</ButtonLink>}
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 font-medium">Hostel</th>
              <th className="px-4 py-3 font-medium">Student price</th>
              <th className="px-4 py-3 font-medium">Available</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {ownedHostels.map((hostel) => (
              <tr key={hostel.id}>
                <td className="px-4 py-4 font-medium text-ink">{hostel.name}</td>
                <td className="px-4 py-4">{formatCurrency(calculateStudentTotal(hostel.basePrice))}</td>
                <td className="px-4 py-4">{totalAvailableUnits(hostel.units)}</td>
                <td className="px-4 py-4">
                  <Badge variant={hostel.isActive ? "success" : "warning"}>
                    {hostel.isActive ? "active" : "paused"}
                  </Badge>
                </td>
                <td className="px-4 py-4">
                  <ButtonLink href={`/landlord/listings/${hostel.id}/edit`} variant="ghost">
                    Edit
                  </ButtonLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
