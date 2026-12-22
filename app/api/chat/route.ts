import Anthropic from "@anthropic-ai/sdk";
import { CHAT_SYSTEM } from "@/lib/chat-knowledge";
import { CHAT_LANGUAGES } from "@/lib/chat-languages";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = process.env.CHAT_MODEL || "claude-haiku-5-5";
const MAX_MESSAGES = 20;
const MAX_CHARS = 2000;

// Best-effort limit per server instance. Also set a monthly spend limit in the Claude Console.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.filter((t) => now - t < 60_000).length > 8 || recent.length > 40;
}

const fail = (message: string, status: number) => Response.json({ message }, { status });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(ip)) return fail("Too many messages. Please wait a little, or message us on WhatsApp.", 429);

  let body: { messages?: unknown; language?: unknown; patient?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  const raw = Array.isArray(body?.messages) ? body.messages.slice(-MAX_MESSAGES) : [];
  const messages: Anthropic.MessageParam[] = [];
  for (const m of raw) {
    const role = m?.role === "assistant" ? "assistant" : "user";
    if (typeof m?.content !== "string" || !m.content.trim()) return fail("Invalid message.", 400);
    messages.push({ role, content: m.content.slice(0, MAX_CHARS) });
  }
  while (messages[0]?.role === "assistant") messages.shift();
  if (messages.at(-1)?.role !== "user") return fail("Please type a question.", 400);

  const language = CHAT_LANGUAGES.find((l) => l === body.language) ?? "English";
  const context = `The visitor selected ${language}. Reply in ${language} unless they write in another language.${
    body.patient === true ? " They say they are an existing patient: focus on aftercare and on how to reach the clinic." : ""
  }`;

  try {
    const client = new Anthropic();
    const events = await client.messages.create({
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: "low" },
      system: [
        { type: "text", text: CHAT_SYSTEM, cache_control: { type: "ephemeral" } },
        { type: "text", text: context }
      ],
      messages,
      stream: true
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        let sent = false;
        try {
          for await (const event of events) {
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
              sent = true;
              controller.enqueue(encoder.encode(event.delta.text));
            } else if (event.type === "message_delta" && event.delta.stop_reason === "refusal") {
              controller.enqueue(encoder.encode(`${sent ? "\n\n" : ""}I can't help with that here. Please contact the clinic on WhatsApp.`));
            }
          }
          controller.close();
        } catch (error) {
          console.error("Chat stream failed", error instanceof Error ? error.name : error);
          controller.error(error);
        }
      },
      cancel() {
        events.controller.abort();
      }
    });
    return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return fail("The assistant is busy. Please try again shortly.", 429);
    console.error("Chat request failed", error instanceof Error ? error.message : error);
    return fail("The assistant is not available right now. Please message us on WhatsApp.", 503);
  }
}
