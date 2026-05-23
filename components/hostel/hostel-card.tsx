"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin } from "lucide-react";
import type { Hostel } from "@/types";
import {
  calculateStudentTotal,
  formatCurrency,
  genderLabel,
  totalAvailableUnits
} from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type HostelCardProps = {
  hostel: Hostel;
  isFavorite?: boolean;
  onToggleFavorite?: (hostelId: string) => void;
};

export function HostelCard({
  hostel,
  isFavorite = false,
  onToggleFavorite
}: HostelCardProps) {
  const availableUnits = totalAvailableUnits(hostel.units);
  const image = hostel.media.find((item) => item.mediaType === "image");

  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        {image ? (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : null}
        <button
          type="button"
          onClick={() => onToggleFavorite?.(hostel.id)}
          className="focus-ring absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-gray-700 shadow-sm transition hover:text-accent"
          aria-label={isFavorite ? "Remove from favorites" : "Save to favorites"}
        >
          <Heart className={isFavorite ? "h-5 w-5 fill-accent text-accent" : "h-5 w-5"} />
        </button>
        <div className="absolute left-3 top-3">
          <Badge variant={availableUnits > 0 ? "success" : "danger"}>
            {availableUnits > 0 ? `${availableUnits} units left` : "Fully Booked"}
          </Badge>
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/hostels/${hostel.id}`}
              className="focus-ring rounded text-lg font-semibold text-ink hover:text-primary"
            >
              {hostel.name}
            </Link>
            <p className="mt-1 flex items-center gap-1 text-sm text-gray-600">
              <MapPin className="h-4 w-4 text-primary" />
              {hostel.distanceKm} km from campus
            </p>
          </div>
          <Badge variant="outline">{genderLabel(hostel.genderPolicy)}</Badge>
        </div>

        <p className="mt-4 text-xl font-bold text-primary">
          {formatCurrency(calculateStudentTotal(hostel.basePrice))}
        </p>
        <p className="text-xs text-gray-500">Student price includes CampusNEST fee</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {hostel.amenities.slice(0, 4).map((amenity) => (
            <Badge key={amenity}>{amenity}</Badge>
          ))}
        </div>
      </div>
    </article>
  );
}
