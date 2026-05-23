"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChatMessage } from "@/components/chat/chat-message";
import { useRealtime } from "@/hooks/useRealtime";

type Message = {
  id: string;
  from: "student" | "landlord";
  text: string;
};

type ChatThreadProps = {
  title: string;
  subtitle: string;
  initialMessages: readonly Message[];
};

export function ChatThread({ title, subtitle, initialMessages }: ChatThreadProps) {
  const realtime = useRealtime(`chat:${title}`);
  const [messages, setMessages] = useState<Message[]>([...initialMessages]);
  const [draft, setDraft] = useState("");

  function sendMessage() {
    if (!draft.trim()) {
      return;
    }

    setMessages((current) => [
      ...current,
      { id: `local-${Date.now()}`, from: "student", text: draft.trim() }
    ]);
    setDraft("");
  }

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-border bg-white shadow-sm">
      <div className="border-b border-border p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-ink">{title}</h1>
            <p className="mt-1 text-sm text-gray-600">{subtitle}</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            {realtime.status}
          </span>
        </div>
      </div>
      <div className="grid min-h-[340px] content-end gap-3 p-5">
        {messages.map((message) => (
          <ChatMessage key={message.id} content={message.text} mine={message.from === "student"} />
        ))}
      </div>
      <form
        className="flex gap-3 border-t border-border p-4"
        onSubmit={(event) => {
          event.preventDefault();
          sendMessage();
        }}
      >
        <input
          className="field"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Type a message"
        />
        <Button type="submit" aria-label="Send message">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
