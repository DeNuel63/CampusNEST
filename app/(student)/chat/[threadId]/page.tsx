import { ChatThread } from "@/components/chat/chat-thread";

export default function ChatThreadPage() {
  const messages = [
    { id: "1", from: "landlord", text: "The room is available for inspection this weekend." },
    { id: "2", from: "student", text: "Great. Can I come by Saturday morning?" },
    { id: "3", from: "landlord", text: "Yes, 10am works. Please come with your school ID." }
  ] as const;

  return (
    <div className="container-page py-10">
      <ChatThread
        title="Sunrise Court"
        subtitle="Grace Adeniyi - Verified landlord"
        initialMessages={messages}
      />
    </div>
  );
}
