import { notFound } from "next/navigation";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { HostelActions } from "@/components/hostel/hostel-actions";
import { HostelGallery } from "@/components/hostel/hostel-gallery";
import { Badge } from "@/components/ui/badge";
import { getHostelById, hostels } from "@/lib/mock-data";
import {
  calculatePlatformFee,
  calculateStudentTotal,
  formatCurrency,
  genderLabel,
  totalAvailableUnits
} from "@/lib/utils";

type HostelDetailPageProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams() {
  return hostels.map((hostel) => ({ id: hostel.id }));
}

export default function HostelDetailPage({ params }: HostelDetailPageProps) {
  const hostel = getHostelById(params.id);

  if (!hostel) {
    notFound();
  }

  const total = calculateStudentTotal(hostel.basePrice);
  const fee = calculatePlatformFee(hostel.basePrice);
  const availableUnits = totalAvailableUnits(hostel.units);

  return (
    <div className="container-page py-8">
      <HostelGallery media={hostel.media} />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <section>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">
              <ShieldCheck className="mr-1 h-3.5 w-3.5" />
              Verified landlord
            </Badge>
            <Badge variant={availableUnits > 0 ? "success" : "danger"}>
              {availableUnits > 0 ? `${availableUnits} units available` : "Fully Booked"}
            </Badge>
            <Badge>{genderLabel(hostel.genderPolicy)}</Badge>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-tight text-ink">{hostel.name}</h1>
          <p className="mt-2 text-gray-600">{hostel.address}</p>
          <p className="mt-5 max-w-3xl text-base leading-7 text-gray-700">{hostel.description}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {hostel.units.map((unit) => (
              <article key={unit.id} className="rounded-xl border border-border bg-white p-5">
                <h2 className="font-semibold text-ink">{unit.unitType}</h2>
                <p className="mt-2 text-sm text-gray-600">
                  {unit.availableUnits} of {unit.totalUnits} units remaining
                </p>
                <div className="mt-3 h-2 rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-success"
                    style={{
                      width: `${Math.max(
                        4,
                        (unit.availableUnits / unit.totalUnits) * 100
                      )}%`
                    }}
                  />
                </div>
              </article>
            ))}
          </div>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-ink">Amenities</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {hostel.amenities.map((amenity) => (
                <span key={amenity} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  {amenity}
                </span>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-ink">Terms & Conditions</h2>
            <div className="mt-4 max-h-48 overflow-auto rounded-xl border border-border bg-white p-5 text-sm leading-7 text-gray-700">
              {hostel.terms}
            </div>
          </section>
        </section>

        <aside className="h-fit rounded-xl border border-border bg-white p-5 shadow-sm lg:sticky lg:top-24">
          <p className="text-sm text-gray-600">Student price</p>
          <p className="mt-1 text-3xl font-bold text-primary">{formatCurrency(total)}</p>
          <div className="mt-4 space-y-3 rounded-lg bg-gray-50 p-4 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-gray-600">Landlord base price</span>
              <span className="font-medium">{formatCurrency(hostel.basePrice)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-gray-600">CampusNEST fee</span>
              <span className="font-medium">{formatCurrency(fee)}</span>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-border p-4">
            <p className="font-semibold text-ink">{hostel.landlord.fullName}</p>
            <p className="mt-1 text-sm text-gray-600">{hostel.landlord.responseTime}</p>
          </div>

          <HostelActions hostel={hostel} allHostels={hostels} />
        </aside>
      </div>
    </div>
  );
}
