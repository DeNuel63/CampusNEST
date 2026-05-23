import { hostels } from "@/lib/mock-data";

const mockFavoriteIds = ["sunrise-court", "greenview-residence"];

export async function listFavorites() {
  return mockFavoriteIds
    .map((id) => hostels.find((hostel) => hostel.id === id))
    .filter(Boolean);
}

export async function canAddFavorite(currentCount: number) {
  return currentCount < 2;
}
