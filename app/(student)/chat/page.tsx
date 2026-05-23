import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { chatThreads } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function ChatPage() {
  return (
    <div className="container-page py-10">
      <SectionHeader
        eyebrow="In-app chat"
        title="Messages"
        description="One thread per student, landlord, and hostel. Supabase Realtime will stream new text messages."
      />
      <div className="mt-6 grid gap-3">
        {chatThreads.map((thread) => (
          <Link
            key={thread.id}
            href={`/chat/${thread.id}`}
            className="rounded-xl border border-border bg-white p-5 shadow-sm transition hover:border-primary/40"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold text-ink">{thread.hostelName}</h2>
                <p className="mt-1 text-sm text-gray-600">{thread.participantName}</p>
              </div>
              {thread.unreadCount ? <Badge variant="primary">{thread.unreadCount}</Badge> : null}
            </div>
            <p className="mt-3 flex gap-2 text-sm text-gray-700">
              <MessageSquare className="h-4 w-4 shrink-0 text-primary" />
              {thread.lastMessage}
            </p>
            <p className="mt-2 text-xs text-gray-500">{formatDate(thread.updatedAt)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
