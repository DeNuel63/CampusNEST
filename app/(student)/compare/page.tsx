import { CompareView } from "@/components/hostel/compare-view";
import { SectionHeader } from "@/components/shared/section-header";
import { hostels } from "@/lib/mock-data";

export default function ComparePage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Side-by-side"
        title="Compare your two favorite hostels"
        description="Compare price, availability, distance, policy, amenities, and booking readiness before choosing."
      />
      <div className="mt-6">
        <CompareView hostels={hostels.slice(0, 2)} />
      </div>
    </div>
  );
}
