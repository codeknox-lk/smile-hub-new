"use client";

import { Printer } from "lucide-react";
import { siteSettings } from "@/data/site";

const CONDITIONS = ["Heart problem or pacemaker", "High blood pressure", "Diabetes", "Asthma or breathing problem", "Bleeding problem or blood thinners", "Liver or kidney disease", "Epilepsy", "Thyroid problem", "Osteoporosis medicine", "Cancer treatment", "Pregnant or may be pregnant", "Smoke or chew betel"];
const input = "w-full rounded-xl border border-[color:var(--line)] bg-white px-4 py-3 text-[color:var(--ink)]";

function Field({ label, type = "text", wide }: { label: string; type?: string; wide?: boolean }) {
  return (
    <label className={`grid gap-1.5 text-sm font-semibold ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      {type === "textarea" ? <textarea rows={3} className={input} /> : <input type={type} autoComplete="off" className={input} />}
    </label>
  );
}

export function NewPatientForm() {
  return (
    <form onSubmit={(e) => { e.preventDefault(); window.print(); }} className="space-y-6">
      <p className="hidden font-bold print:block">{siteSettings.title}, {siteSettings.phonePrimary}</p>
      <section className="surface-card">
        <h2 className="font-display text-xl font-bold">About you</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Full name" /><Field label="Date of birth" type="date" /><Field label="Mobile number" type="tel" /><Field label="Emergency contact name and number" />
          <Field label="Reason for your visit" type="textarea" wide />
        </div>
      </section>
      <section className="surface-card">
        <h2 className="font-display text-xl font-bold">Your health</h2>
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">Tick any that apply to you</legend>
          <div className="mt-3 grid gap-x-6 sm:grid-cols-2">
            {CONDITIONS.map((c) => <label key={c} className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-5 w-5 shrink-0 accent-[color:var(--accent-strong)]" />{c}</label>)}
          </div>
        </fieldset>
        <div className="mt-4 grid gap-4">
          <Field label="Medicines you take" type="textarea" /><Field label="Allergies (medicines, latex, metals)" type="textarea" /><Field label="Past problems with dental treatment or injections" type="textarea" />
        </div>
      </section>
      <div className="hidden grid-cols-2 gap-10 pt-10 print:grid"><p className="border-t border-black pt-2">Signature</p><p className="border-t border-black pt-2">Date</p></div>
      <button type="submit" className="button-primary print:hidden"><Printer aria-hidden="true" className="h-5 w-5" />Print or save as PDF</button>
    </form>
  );
}
