import { MatchFlow } from "@/components/roommate/match-flow";
import { SectionHeader } from "@/components/shared/section-header";

export default function RoommateMatchesPage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Mutual acceptance"
        title="Roommate matches"
        description="Chat unlocks only after both students accept the match."
      />
      <div className="mt-6">
        <MatchFlow />
      </div>
    </div>
  );
}
