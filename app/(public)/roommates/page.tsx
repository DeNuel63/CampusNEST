import { Filter, UserRoundCheck } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { roommateRequests } from "@/lib/mock-data";
import { genderLabel, preferenceLabel } from "@/lib/utils";

export default function RoommatesPage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Roommate matching"
        title="Find students looking for a shared hostel"
        description="Requests are tied to specific hostel listings. Contact details stay private and chat unlocks only after mutual acceptance."
        action={<ButtonLink href="/roommates/post">Post request</ButtonLink>}
      />

      <div className="mt-6 grid gap-3 rounded-xl border border-border bg-white p-4 md:grid-cols-3">
        <label>
          <span className="mb-1 block text-sm font-medium text-gray-700">Hostel</span>
          <select className="field">
            <option>All hostels</option>
            <option>Sunrise Court</option>
            <option>Cedar Lodge</option>
          </select>
        </label>
        <label>
          <span className="mb-1 block text-sm font-medium text-gray-700">Gender</span>
          <select className="field">
            <option>Any gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </label>
        <label>
          <span className="mb-1 flex items-center gap-2 text-sm font-medium text-gray-700">
            <Filter className="h-4 w-4 text-primary" />
            University
          </span>
          <input className="field" placeholder="University of Lagos" />
        </label>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {roommateRequests.map((request) => (
          <article key={request.id} className="rounded-xl border border-border bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-ink">{request.studentFirstName}</h2>
                <p className="mt-1 text-sm text-gray-600">
                  {request.age} years - {request.course}
                </p>
              </div>
              <Badge variant="success">{request.hostelName}</Badge>
            </div>
            <p className="mt-4 text-sm leading-6 text-gray-700">{request.bio}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>{genderLabel(request.gender)}</Badge>
              <Badge>{preferenceLabel(request.sleepSchedule)}</Badge>
              <Badge>{preferenceLabel(request.noisePreference)}</Badge>
              <Badge>{preferenceLabel(request.cleanliness)}</Badge>
            </div>
            <ButtonLink href="/roommates/matches" className="mt-5">
              <UserRoundCheck className="h-4 w-4" />
              I&apos;m Interested
            </ButtonLink>
          </article>
        ))}
      </div>
    </div>
  );
}
