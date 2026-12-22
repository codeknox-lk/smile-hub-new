"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteSettings } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/utils";

type Result = { title: string; text: string; expect: string[]; href: string; book: string };

const PROTECT = "/protect-smile-preventive-kids-kandy", RESTORE = "/restore-implants-surgery-kandy", COSMETIC = "/cosmetic-dentist-smile-makeovers-kandy", ALIGN = "/align-orthodontics-clear-aligners-kandy";

const CONCERNS: Record<string, Result> = {
  "A check-up or cleaning": { title: "Check-up and cleaning", text: "A good place to start, especially if it has been more than six months.", expect: ["An examination of teeth and gums", "Cleaning if it is needed", "A written plan if anything needs treatment"], href: PROTECT, book: "Check-up and cleaning" },
  "Pain or sensitivity": { title: "A visit to find the cause", text: "Pain can come from decay, a crack, the gums or a nerve. It needs an examination before anyone can say which treatment fits.", expect: ["Questions about when it hurts", "An examination, with an X-ray if needed", "Your options, from a filling to root canal treatment"], href: RESTORE, book: "Tooth pain" },
  "A broken or decayed tooth": { title: "Filling, crown or other repair", text: "The right repair depends on how much healthy tooth is left.", expect: ["An examination and usually an X-ray", "A comparison of repair options and fees", "Simple repairs are sometimes possible at the first visit"], href: RESTORE, book: "Filling or crown" },
  "A missing tooth": { title: "Implant, bridge or denture", text: "There is usually more than one way to replace a tooth. Bone, gum health and budget all matter.", expect: ["An examination and scan or X-ray", "Each option explained with its steps and time", "A written estimate"], href: RESTORE, book: "Missing tooth or implant" },
  "Bleeding gums": { title: "Gum assessment and cleaning", text: "Bleeding when you brush is often an early sign of gum disease, which is easier to treat early.", expect: ["Gum measurements", "Professional cleaning if suitable", "Advice for home care"], href: PROTECT, book: "Check-up and cleaning" },
  "Crooked teeth or bite": { title: "Braces or clear aligner assessment", text: "Children, teenagers and adults can all be assessed for alignment treatment.", expect: ["A bite assessment with photos or scans", "Whether braces or aligners suit you", "Likely treatment time and stages"], href: ALIGN, book: "Braces or aligners" },
  "Colour or shape of my teeth": { title: "Whitening, bonding or veneers", text: "Healthy teeth and gums come first, then the most conservative option that gives the look you want.", expect: ["A check that your teeth are ready", "A talk about shade and shape", "Options from whitening to veneers"], href: COSMETIC, book: "Whitening or veneers" }
};

const STEPS = ["Do you have any of these right now?", "Who is the visit for?", "What would you like help with?"];

export function TreatmentFinder() {
  const [step, setStep] = useState(0);
  const [who, setWho] = useState("");
  const [concern, setConcern] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => { if (moved.current) headingRef.current?.focus(); }, [step]);
  const go = (next: number) => { moved.current = true; setStep(next); };

  const option = "flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border border-[color:var(--line)] bg-white px-5 py-4 text-left font-semibold text-[color:var(--ink)] transition-colors hover:border-[color:var(--accent-strong)] hover:bg-[#f3f9fe]";
  const heading = "font-display text-2xl font-bold leading-tight outline-none sm:text-3xl";
  const result = CONCERNS[concern];

  return (
    <div className="rounded-[2rem] border border-[color:var(--line)] bg-white p-5 shadow-[0_20px_60px_rgba(23,94,146,0.06)] sm:p-10">
      {step < 3 ? (
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-[color:var(--muted)]">Step {step + 1} of 3</p>
          <div aria-hidden="true" className="flex gap-1.5">{STEPS.map((s, i) => <span key={s} className={`h-1.5 w-10 rounded-full ${i <= step ? "bg-[color:var(--accent-strong)]" : "bg-[color:var(--line)]"}`} />)}</div>
        </div>
      ) : null}

      {step === 0 ? (
        <>
          <h2 ref={headingRef} tabIndex={-1} className={heading}>{STEPS[0]}</h2>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[color:var(--ink)]/85">
            <li>Swelling of the face, mouth or neck, or a fever</li>
            <li>Bleeding that will not stop</li>
            <li>A tooth knocked out or broken in an accident</li>
            <li>Severe pain that stops you sleeping</li>
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link href="/emergency" className={option}>Yes, I need urgent help <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" /></Link>
            <button type="button" className={option} onClick={() => go(1)}>No, none of these <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" /></button>
          </div>
        </>
      ) : null}

      {step === 1 ? (
        <>
          <h2 ref={headingRef} tabIndex={-1} className={heading}>{STEPS[1]}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["Me", "My child", "Someone else"].map((w) => <button key={w} type="button" className={option} onClick={() => { setWho(w); go(2); }}>{w}</button>)}
          </div>
        </>
      ) : null}

      {step === 2 ? (
        <>
          <h2 ref={headingRef} tabIndex={-1} className={heading}>{STEPS[2]}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {Object.keys(CONCERNS).map((c) => <button key={c} type="button" className={option} onClick={() => { setConcern(c); go(3); trackEvent("treatment_finder_result", { concern: c }); }}>{c}</button>)}
          </div>
        </>
      ) : null}

      {step === 3 && result ? (
        <div>
          <p className="section-kicker">A good first step</p>
          <h2 ref={headingRef} tabIndex={-1} className={`${heading} mt-2`}>{result.title}</h2>
          <p className="mt-3 text-lg leading-relaxed text-[color:var(--muted)]">{result.text}</p>
          <p className="mt-6 font-bold">What usually happens</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">{result.expect.map((e) => <li key={e}>{e}</li>)}</ul>
          {who === "My child" ? <p className="mt-5 rounded-2xl bg-[#eaf5fc] px-5 py-4">For a child, tell us their age and whether they feel nervous, so we can plan a gentle first visit.</p> : null}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={`/book?treatment=${encodeURIComponent(who === "My child" ? "Child's visit" : result.book)}#booking-form`} className="button-primary">Choose a day</Link>
            <a href={buildWhatsAppUrl(siteSettings.whatsappNumber, `Hello Smile Hub, I used the treatment finder on your website.\nVisit for: ${who}\nConcern: ${concern}\nCould you advise me on a first visit?`)} target="_blank" rel="noopener noreferrer" className="button-secondary">Ask on WhatsApp</a>
            <Link href={result.href} className="button-secondary">Read about treatment</Link>
          </div>
          <p className="mt-6 text-sm text-[color:var(--muted)]">This is general guidance, not a diagnosis. Your dentist will advise you after an examination.</p>
        </div>
      ) : null}

      {step > 0 ? (
        <button type="button" onClick={() => go(step === 3 ? 0 : step - 1)} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[color:var(--accent-strong)]">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />{step === 3 ? "Start again" : "Back"}
        </button>
      ) : null}
    </div>
  );
}
