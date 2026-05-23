import { Heart } from "lucide-react";
import { HostelCard } from "@/components/hostel/hostel-card";
import { SectionHeader } from "@/components/shared/section-header";
import { ButtonLink } from "@/components/ui/button";
import { hostels } from "@/lib/mock-data";

export default function FavoritesPage() {
  const favorites = hostels.slice(0, 2);

  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Student favorites"
        title="Your saved hostels"
        description="Students can keep only two favorites at a time, which keeps comparison focused."
        action={
          favorites.length === 2 ? (
            <ButtonLink href="/compare">Compare favorites</ButtonLink>
          ) : null
        }
      />
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {favorites.map((hostel) => (
          <HostelCard key={hostel.id} hostel={hostel} isFavorite />
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <Heart className="h-4 w-4" />
        Favorites are mock-backed for now; the Supabase table and max-2 trigger are scaffolded next.
      </div>
    </div>
  );
}
