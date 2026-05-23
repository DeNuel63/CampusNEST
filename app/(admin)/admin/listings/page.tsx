import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { hostels } from "@/lib/mock-data";
import { totalAvailableUnits } from "@/lib/utils";

export default function AdminListingsPage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Listing moderation"
        title="All listings"
        description="Admin can view, flag, approve, or deactivate listings."
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 font-medium">Hostel</th>
              <th className="px-4 py-3 font-medium">Landlord</th>
              <th className="px-4 py-3 font-medium">Units</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {hostels.map((hostel) => (
              <tr key={hostel.id}>
                <td className="px-4 py-4 font-medium text-ink">{hostel.name}</td>
                <td className="px-4 py-4 text-gray-600">{hostel.landlord.fullName}</td>
                <td className="px-4 py-4">{totalAvailableUnits(hostel.units)}</td>
                <td className="px-4 py-4">
                  <Badge variant={hostel.isApproved ? "success" : "warning"}>
                    {hostel.isApproved ? "approved" : "pending"}
                  </Badge>
                </td>
                <td className="px-4 py-4">
                  <div className="flex gap-2">
                    <Button type="button" variant="neutral">
                      Flag
                    </Button>
                    <Button type="button" variant="destructive">
                      Deactivate
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
