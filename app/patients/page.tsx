import Link from "next/link";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { createMetadata } from "@/lib/seo";
import { EMERGENCY_NOTE, EXISTING_PATIENT_ACTIONS } from "@/data/patient-info";
import { siteSettings } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Existing Patient Support",
  description: "Support for current Smile Hub patients: appointment changes, aftercare, next-stage fees and records.",
  path: "/patients"
});

export default function Page() {
  return (
    <InfoPage eyebrow="Existing patients" title="Already a patient?" intro="Choose a reason and WhatsApp opens with the message started for you.">
      <div className="grid gap-4 sm:grid-cols-2">
        {EXISTING_PATIENT_ACTIONS.map((a) => (
          <a key={a.title} href={buildWhatsAppUrl(siteSettings.whatsappNumber, a.message)} target="_blank" rel="noopener noreferrer" className="surface-card block transition hover:-translate-y-1">
            <h2 className="font-display text-lg font-bold">{a.title}</h2>
            <p className="mt-2 text-[color:var(--muted)]">{a.text}</p>
          </a>
        ))}
      </div>
      <Card title="Urgent problems"><p>{EMERGENCY_NOTE}</p><p><Link className="font-bold underline" href="/emergency">Emergency first steps</Link></p></Card>
      <Card title="Aftercare questions">
        <p><Link className="font-bold underline" href="/care-guides">Read the care guide for your treatment</Link> or <Link className="font-bold underline" href="/ask?patient=1">ask the assistant</Link>.</p>
      </Card>
    </InfoPage>
  );
}
