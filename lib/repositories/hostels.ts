import type { GenderPolicy } from "@/types";
import { hostels } from "@/lib/mock-data";
import { calculateStudentTotal, totalAvailableUnits } from "@/lib/utils";

type HostelListFilters = {
  q?: string;
  gender?: GenderPolicy;
  amenity?: string;
  maxPrice?: number;
  sort?: "newest" | "price_asc" | "price_desc" | "available";
};

export async function listHostels(filters: HostelListFilters = {}) {
  return hostels
    .filter((hostel) => hostel.isActive && hostel.isApproved)
    .filter((hostel) => {
      const query = filters.q?.toLowerCase();
      const matchesQuery = query
        ? hostel.name.toLowerCase().includes(query) || hostel.address.toLowerCase().includes(query)
        : true;
      const matchesGender = filters.gender ? hostel.genderPolicy === filters.gender : true;
      const matchesAmenity = filters.amenity ? hostel.amenities.includes(filters.amenity) : true;
      const matchesPrice = filters.maxPrice
        ? calculateStudentTotal(hostel.basePrice) <= filters.maxPrice
        : true;

      return matchesQuery && matchesGender && matchesAmenity && matchesPrice;
    })
    .sort((a, b) => {
      if (filters.sort === "price_asc") {
        return calculateStudentTotal(a.basePrice) - calculateStudentTotal(b.basePrice);
      }
      if (filters.sort === "price_desc") {
        return calculateStudentTotal(b.basePrice) - calculateStudentTotal(a.basePrice);
      }
      if (filters.sort === "available") {
        return totalAvailableUnits(b.units) - totalAvailableUnits(a.units);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
}

export async function getHostel(id: string) {
  return hostels.find((hostel) => hostel.id === id);
}

export async function listAdminHostels() {
  return hostels;
}
