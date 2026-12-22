"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { siteSettings } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { getBookingDays, type BookingDay } from "@/lib/hours";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

const TREATMENTS = ["Check-up and cleaning", "Tooth pain", "Filling or crown", "Missing tooth or implant", "Braces or aligners", "Whitening or veneers", "Child's visit", "Not sure yet"];
const inputClass = "w-full rounded-2xl border border-[color:var(--line)] bg-[color:var(--background)] px-5 py-4 text-[color:var(--ink)] placeholder:text-[color:var(--muted)]/70 focus:border-[color:var(--accent-strong)]";
const labelClass = "text-sm font-bold text-[color:var(--ink)]";

function Choice({ selected, onClick, children, className }: { selected: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-2xl border px-4 py-2.5 text-sm font-semibold transition-colors",
        selected ? "border-[color:var(--accent-strong)] bg-[color:var(--accent-strong)] text-white" : "border-[color:var(--line)] bg-white text-[color:var(--ink)] hover:border-[color:var(--accent-strong)]",
        className
      )}
    >
      {children}
    </button>
  );
}

export function BookingForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [treatment, setTreatment] = useState("");
  const [days, setDays] = useState<BookingDay[]>([]);
  const [dayKey, setDayKey] = useState("");
  const [slot, setSlot] = useState("");
  const [feedback, setFeedback] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const day = days.find((d) => d.key === dayKey);

  useEffect(() => {
    setDays(getBookingDays());
    const wanted = new URLSearchParams(window.location.search).get("treatment");
    if (wanted && TREATMENTS.includes(wanted)) setTreatment(wanted);
  }, []);

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.phone.replace(/\D/g, "").length < 9) {
      setPhoneError(true);
      document.getElementById("booking-phone")?.focus();
      return;
    }
    const lines = [
      "Hello Smile Hub, I would like to request an appointment.",
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone.trim()}`,
      form.email.trim() && `Email: ${form.email.trim()}`,
      treatment && `Reason: ${treatment}`,
      day && `Preferred day: ${day.label}`,
      slot && `Preferred time: ${slot}`,
      form.message.trim() && `Details: ${form.message.trim()}`
    ].filter(Boolean);
    const url = buildWhatsAppUrl(siteSettings.whatsappNumber, lines.join("\n"));
    trackEvent("book_form_submit", { treatment: treatment || "general" });
    if (!window.open(url, "_blank")) window.location.href = url;
    setFeedback("WhatsApp is opening with your request. Press Send there to reach us; nothing is sent until you do.");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-9 rounded-[2rem] border border-[color:var(--line)] bg-white p-5 shadow-[0_20px_60px_rgba(23,94,146,0.06)] sm:rounded-[2.5rem] sm:p-12">
      <fieldset>
        <legend className={labelClass}>1. What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {TREATMENTS.map((t) => <Choice key={t} selected={treatment === t} onClick={() => setTreatment(treatment === t ? "" : t)}>{t}</Choice>)}
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className={labelClass}>2. Which day suits you?</legend>
        <p className="mt-1 text-sm text-[color:var(--muted)]">These are our usual open days. We will tell you if one is a holiday or already full. Skip this if you are flexible.</p>
        <div className="mt-3 grid min-h-16 grid-cols-3 gap-2.5 sm:grid-cols-5">
          {days.map((d) => (
            <Choice key={d.key} selected={dayKey === d.key} onClick={() => { setDayKey(dayKey === d.key ? "" : d.key); setSlot(""); }} className="px-2 text-center">
              <span className="block text-xs font-medium opacity-90">{d.weekday}</span>
              <span className="block font-bold">{d.date}</span>
            </Choice>
          ))}
        </div>
        {day ? (
          <div className="mt-5" role="group" aria-label={`Times on ${day.label}`}>
            <p className="text-sm font-semibold text-[color:var(--ink)]">Best time on {day.label}</p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {day.slots.map((s) => <Choice key={s} selected={slot === s} onClick={() => setSlot(slot === s ? "" : s)}>{s}</Choice>)}
            </div>
          </div>
        ) : null}
      </fieldset>

      <fieldset>
        <legend className={labelClass}>3. Your details</legend>
        <div className="mt-3 grid gap-5 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[color:var(--muted)]">Full name</span>
            <input required autoComplete="name" value={form.name} onChange={update("name")} className={inputClass} placeholder="e.g. Jane Doe" />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[color:var(--muted)]">Mobile number</span>
            <input
              id="booking-phone" required type="tel" inputMode="tel" autoComplete="tel" value={form.phone}
              onChange={(e) => { setPhoneError(false); update("phone")(e); }}
              aria-invalid={phoneError} aria-describedby={phoneError ? "phone-error" : undefined}
              className={inputClass} placeholder="+94 77 000 0000"
            />
            {phoneError ? <span id="phone-error" role="alert" className="text-sm font-semibold text-red-700">Please enter a full phone number.</span> : null}
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className="text-sm font-semibold text-[color:var(--muted)]">Email (optional)</span>
            <input type="email" autoComplete="email" value={form.email} onChange={update("email")} className={inputClass} placeholder="jane@example.com" />
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className="text-sm font-semibold text-[color:var(--muted)]">Anything we should know? (optional)</span>
            <textarea rows={4} value={form.message} onChange={update("message")} className={`${inputClass} resize-y`} placeholder="Symptoms, questions, or other days that suit you." />
          </label>
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 border-t border-[color:var(--line)] pt-7 sm:flex-row sm:items-center">
        <button type="submit" className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[color:var(--accent-strong)] px-8 py-4 font-bold text-white transition hover:-translate-y-0.5">
          Send via WhatsApp
          <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="text-sm text-[color:var(--muted)]">This is a request. Your visit is booked once our team confirms the time with you.</p>
      </div>
      {feedback ? <p role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-semibold text-emerald-800">{feedback}</p> : null}
    </form>
  );
}
