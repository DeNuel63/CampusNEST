import { cn } from "@/lib/utils";

type ChatMessageProps = {
  content: string;
  mine?: boolean;
};

export function ChatMessage({ content, mine = false }: ChatMessageProps) {
  return (
    <div
      className={cn(
        "max-w-[80%] rounded-xl px-4 py-3 text-sm leading-6",
        mine ? "ml-auto bg-primary text-white" : "mr-auto bg-gray-100 text-gray-800"
      )}
    >
      {content}
    </div>
  );
}
