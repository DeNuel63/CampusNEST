import { CheckCircle2 } from "lucide-react";
import type { Hostel } from "@/types";
import {
  calculateStudentTotal,
  formatCurrency,
  genderLabel,
  totalAvailableUnits,
  truncate
} from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";

type CompareViewProps = {
  hostels: Hostel[];
};

export function CompareView({ hostels }: CompareViewProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {hostels.slice(0, 2).map((hostel) => (
        <article key={hostel.id} className="rounded-xl border border-border bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold text-ink">{hostel.name}</h2>
          <p className="mt-1 text-sm text-gray-600">{hostel.address}</p>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
              <dt className="text-gray-600">Price</dt>
              <dd className="font-semibold text-primary">
                {formatCurrency(calculateStudentTotal(hostel.basePrice))}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
              <dt className="text-gray-600">Units available</dt>
              <dd className="font-semibold">{totalAvailableUnits(hostel.units)}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
              <dt className="text-gray-600">Distance</dt>
              <dd className="font-semibold">{hostel.distanceKm} km</dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
              <dt className="text-gray-600">Gender policy</dt>
              <dd className="font-semibold">{genderLabel(hostel.genderPolicy)}</dd>
            </div>
          </dl>
          <div className="mt-5">
            <p className="text-sm font-semibold text-ink">Amenities</p>
            <div className="mt-2 grid gap-2 text-sm text-gray-700">
              {hostel.amenities.map((amenity) => (
                <span key={amenity} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  {amenity}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-5 text-sm leading-6 text-gray-600">{truncate(hostel.terms, 100)}</p>
          <ButtonLink href={`/hostels/${hostel.id}`} className="mt-5 w-full">
            Book
          </ButtonLink>
        </article>
      ))}
    </div>
  );
}
