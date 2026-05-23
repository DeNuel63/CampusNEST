"use client";

import { useMemo, useState } from "react";
import { ArrowDownUp, Search, SlidersHorizontal } from "lucide-react";
import type { GenderPolicy, Hostel } from "@/types";
import { FavoriteLimitModal } from "@/components/hostel/favorite-limit-modal";
import { calculateStudentTotal, totalAvailableUnits } from "@/lib/utils";
import { HostelCard } from "@/components/hostel/hostel-card";
import { useFavorites } from "@/hooks/useFavorites";

type SortOption = "newest" | "price_asc" | "price_desc" | "available";

type HostelBrowseProps = {
  hostels: Hostel[];
};

export function HostelBrowse({ hostels }: HostelBrowseProps) {
  const [query, setQuery] = useState("");
  const [gender, setGender] = useState<GenderPolicy | "all">("all");
  const [maxPrice, setMaxPrice] = useState("800000");
  const [amenity, setAmenity] = useState("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const favorites = useFavorites(hostels, ["sunrise-court"]);

  const amenities = useMemo(
    () => Array.from(new Set(hostels.flatMap((hostel) => hostel.amenities))).sort(),
    [hostels]
  );

  const visibleHostels = useMemo(() => {
    return hostels
      .filter((hostel) => {
        const matchesQuery =
          hostel.name.toLowerCase().includes(query.toLowerCase()) ||
          hostel.address.toLowerCase().includes(query.toLowerCase());
        const matchesGender = gender === "all" || hostel.genderPolicy === gender;
        const matchesPrice = calculateStudentTotal(hostel.basePrice) <= Number(maxPrice);
        const matchesAmenity = amenity === "all" || hostel.amenities.includes(amenity);

        return matchesQuery && matchesGender && matchesPrice && matchesAmenity;
      })
      .sort((a, b) => {
        if (sort === "price_asc") {
          return calculateStudentTotal(a.basePrice) - calculateStudentTotal(b.basePrice);
        }
        if (sort === "price_desc") {
          return calculateStudentTotal(b.basePrice) - calculateStudentTotal(a.basePrice);
        }
        if (sort === "available") {
          return totalAvailableUnits(b.units) - totalAvailableUnits(a.units);
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [amenity, gender, hostels, maxPrice, query, sort]);

  const incomingHostel = favorites.limitState
    ? hostels.find((hostel) => hostel.id === favorites.limitState?.incomingHostelId)
    : undefined;

  return (
    <section className="py-10">
      <div className="container-page">
        <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
          <div className="grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
            <label className="relative block">
              <span className="sr-only">Search hostels</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="field pl-9"
                placeholder="Search by hostel or address"
              />
            </label>
            <label className="block">
              <span className="sr-only">Gender policy</span>
              <select
                value={gender}
                onChange={(event) => setGender(event.target.value as GenderPolicy | "all")}
                className="field"
              >
                <option value="all">All gender policies</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="mixed">Mixed</option>
              </select>
            </label>
            <label className="block">
              <span className="sr-only">Maximum price</span>
              <select
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                className="field"
              >
                <option value="450000">Up to NGN 450k</option>
                <option value="600000">Up to NGN 600k</option>
                <option value="800000">Up to NGN 800k</option>
                <option value="1200000">Up to NGN 1.2m</option>
              </select>
            </label>
            <label className="block">
              <span className="sr-only">Amenity</span>
              <select
                value={amenity}
                onChange={(event) => setAmenity(event.target.value)}
                className="field"
              >
                <option value="all">All amenities</option>
                {amenities.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="relative block">
              <span className="sr-only">Sort hostels</span>
              <ArrowDownUp className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="field pl-9"
              >
                <option value="newest">Newest</option>
                <option value="price_asc">Price low to high</option>
                <option value="price_desc">Price high to low</option>
                <option value="available">Available units</option>
              </select>
            </label>
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            {visibleHostels.length} verified hostels match your filters
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleHostels.map((hostel) => (
            <HostelCard
              key={hostel.id}
              hostel={hostel}
              isFavorite={favorites.favoriteIds.includes(hostel.id)}
              onToggleFavorite={favorites.toggleFavorite}
            />
          ))}
        </div>

        <FavoriteLimitModal
          open={Boolean(favorites.limitState)}
          currentFavorites={favorites.favorites}
          incomingHostel={incomingHostel}
          onReplace={favorites.replaceFavorite}
          onClose={favorites.clearLimitState}
        />
      </div>
    </section>
  );
}
