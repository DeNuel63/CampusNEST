import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roommateRequests } from "@/lib/mock-data";

export default function MyRoommateRequestPage() {
  const request = roommateRequests[0];

  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Roommate request"
        title="Manage your active request"
        description="Cancel before matching, or review students who express interest."
      />
      <article className="mt-6 rounded-xl border border-border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-ink">{request.hostelName}</h2>
            <p className="mt-2 text-gray-600">{request.bio}</p>
          </div>
          <Badge variant="success">{request.status}</Badge>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button type="button">Review interests</Button>
          <Button type="button" variant="destructive">
            Cancel request
          </Button>
        </div>
      </article>
    </div>
  );
}
