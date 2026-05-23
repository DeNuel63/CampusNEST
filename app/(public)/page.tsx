import { ShieldCheck, Sparkles, WalletCards } from "lucide-react";
import { HostelBrowse } from "@/components/hostel/hostel-browse";
import { ButtonLink } from "@/components/ui/button";
import { hostels } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <>
      <section className="border-b border-border bg-white">
        <div className="container-page grid gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-primary">
              <ShieldCheck className="h-4 w-4" />
              Verified hostel broker for students
            </div>
            <h1 className="mt-5 text-3xl font-bold leading-tight text-ink md:text-5xl">
              CampusNEST
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-gray-600">
              Find active hostels near campus, compare favorites, message verified landlords,
              match with a roommate, and book with transparent payment handling.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#hostels">Browse hostels</ButtonLink>
              <ButtonLink href="/roommates" variant="secondary">
                Find a roommate
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              {
                icon: ShieldCheck,
                title: "Verified landlords",
                text: "Admin approval keeps listing access gated."
              },
              {
                icon: WalletCards,
                title: "Clear fees",
                text: "Students see the total price with the 10% fee included."
              },
              {
                icon: Sparkles,
                title: "Roommate matching",
                text: "Mutual acceptance unlocks chat without exposing contact details."
              }
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-gray-50 p-4">
                <item.icon className="h-5 w-5 text-primary" />
                <h2 className="mt-3 font-semibold text-ink">{item.title}</h2>
                <p className="mt-1 text-sm leading-6 text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div id="hostels">
        <HostelBrowse hostels={hostels.filter((hostel) => hostel.isActive && hostel.isApproved)} />
      </div>
    </>
  );
}
