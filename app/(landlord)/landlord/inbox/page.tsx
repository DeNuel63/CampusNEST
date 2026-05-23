import { SectionHeader } from "@/components/shared/section-header";
import { chatThreads } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function LandlordInboxPage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="Landlord inbox"
        title="Student conversations"
        description="All active inquiries across listings are grouped in one inbox."
      />
      <div className="mt-6 grid gap-3">
        {chatThreads.map((thread) => (
          <article key={thread.id} className="rounded-xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-ink">{thread.hostelName}</h2>
            <p className="mt-1 text-sm text-gray-600">Student: Ada Balogun</p>
            <p className="mt-3 text-sm text-gray-700">{thread.lastMessage}</p>
            <p className="mt-2 text-xs text-gray-500">{formatDate(thread.updatedAt)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
