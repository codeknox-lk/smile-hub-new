"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, Trash2 } from "lucide-react";
import { quickWhatsAppMessages, siteSettings } from "@/data/site";
import { CHAT_LANGUAGES } from "@/lib/chat-languages";

type Msg = { role: "user" | "assistant"; content: string };
const KEY = "smilehub_chat_v1";
const WEEK = 7 * 24 * 60 * 60 * 1000;
const SAMPLES = ["What happens at a first visit?", "How much does an implant cost?", "What should I do after an extraction?", "When are you open?"];

export function ChatAssistant() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState<string>("English");
  const [patient, setPatient] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && Date.now() - saved.at < WEEK) setMessages(saved.messages);
      else localStorage.removeItem(KEY);
    } catch {}
    setPatient(new URLSearchParams(window.location.search).has("patient"));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded || busy) return;
    try {
      if (messages.length) localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), messages }));
      else localStorage.removeItem(KEY);
    } catch {}
  }, [messages, busy, loaded]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, busy]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const history: Msg[] = [...messages, { role: "user", content }];
    setMessages(history);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, language, patient })
      });
      if (!res.ok || !res.body) throw new Error((await res.json().catch(() => null))?.message);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: reply }]);
      }
      if (!reply) throw new Error();
    } catch (e) {
      setMessages(messages);
      setInput(content);
      setError((e instanceof Error && e.message) || "Something went wrong. Please try again or use WhatsApp.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex h-[75dvh] min-h-[30rem] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[color:var(--line)] bg-white shadow-xl">
      <div className="flex flex-wrap items-center gap-2 border-b border-[color:var(--line)] p-3">
        <div className="flex rounded-full bg-[color:var(--background)] p-1 text-xs font-bold" role="group" aria-label="Chat type">
          {[false, true].map((v) => (
            <button key={String(v)} type="button" aria-pressed={patient === v} onClick={() => setPatient(v)}
              className={`rounded-full px-3 py-1.5 ${patient === v ? "bg-[color:var(--accent-strong)] text-white" : "text-[color:var(--muted)]"}`}>
              {v ? "I am a patient" : "New visitor"}
            </button>
          ))}
        </div>
        <select aria-label="Reply language" value={language} onChange={(e) => setLanguage(e.target.value)}
          className="ml-auto rounded-full border border-[color:var(--line)] bg-white px-3 py-1.5 text-sm">
          {CHAT_LANGUAGES.map((l) => <option key={l}>{l}</option>)}
        </select>
        <button type="button" onClick={() => { setMessages([]); setError(""); }} disabled={busy || !messages.length}
          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-[color:var(--muted)] disabled:opacity-40">
          <Trash2 className="h-3.5 w-3.5" /> Clear chat
        </button>
      </div>

      <div ref={log} className="flex-1 space-y-3 overflow-y-auto p-4" role="log" aria-live="polite">
        <p className="max-w-[90%] rounded-2xl bg-[color:var(--background)] px-4 py-3 text-base leading-relaxed">
          Hello. I am an automated assistant, not a dentist. Ask me about treatments, fees, care instructions or visiting. Please do not share names, phone numbers or health records here.
        </p>
        {messages.map((m, i) => (
          <p key={i} dir="auto" className={`max-w-[90%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-base leading-relaxed ${m.role === "user" ? "ml-auto bg-[color:var(--accent-strong)] text-white" : "bg-[color:var(--background)]"}`}>
            {m.content}
          </p>
        ))}
        {busy && messages.at(-1)?.role === "user" ? <p className="text-sm text-[color:var(--muted)]">Typing…</p> : null}
        {!messages.length ? (
          <div className="flex flex-wrap gap-2 pt-2">
            {SAMPLES.map((s) => (
              <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-[color:var(--line)] px-4 py-2 text-sm font-semibold text-[color:var(--accent-strong)]">{s}</button>
            ))}
          </div>
        ) : null}
        {error ? (
          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error} <a className="font-bold underline" href={quickWhatsAppMessages.general} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
          </p>
        ) : null}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-[color:var(--line)] p-3">
        <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={2000} aria-label="Your question"
          placeholder="Type your question" className="input-shell min-w-0 flex-1" />
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="flex w-12 items-center justify-center rounded-2xl bg-[color:var(--accent-strong)] text-white disabled:opacity-40">
          <Send className="h-5 w-5" />
        </button>
      </form>
      <p className="px-4 pb-3 text-center text-xs text-[color:var(--muted)]">
        <MessageCircle className="mr-1 inline h-3 w-3" />
        Replies are AI-generated and can be wrong. Emergency: call 1990. Clinic: {siteSettings.phonePrimary}. <a className="underline" href="/privacy">Privacy</a>
      </p>
    </div>
  );
}
