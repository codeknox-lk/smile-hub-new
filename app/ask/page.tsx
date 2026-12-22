import { ChatAssistant } from "@/components/chat-assistant";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Ask the Smile Hub Assistant",
  description: "Chat with the Smile Hub assistant about treatments, fees, care instructions and visiting, in 12 languages.",
  path: "/ask"
});

export default function AskPage() {
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-10">
      <h1 className="mb-4 text-center font-display text-2xl font-bold sm:text-4xl">Ask Smile Hub</h1>
      <ChatAssistant />
    </div>
  );
}
