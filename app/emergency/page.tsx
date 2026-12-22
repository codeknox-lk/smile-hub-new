import { Phone } from "lucide-react";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { OpenStatus } from "@/components/open-status";
import { quickWhatsAppMessages, siteSettings } from "@/data/site";
import { createMetadata } from "@/lib/seo";
import { formatPhoneForTel } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Dental Emergency in Kandy",
  description: "Knocked-out tooth, swelling, severe toothache or bleeding? What to do first, when to go to hospital and how to reach Smile Hub, Kandy.",
  path: "/emergency"
});

const steps = [
  { title: "Knocked-out adult tooth", id: "knocked-out", items: ["Pick it up by the white crown. Do not touch the root.", "If it is dirty, rinse it briefly in milk or clean water. Do not scrub it.", "If you can, put it back in its socket and bite gently on clean cloth.", "If not, keep it in milk, not dry and not in plain water.", "See a dentist straight away. The first 30 to 60 minutes matter most.", "Never put a baby tooth back in. Bring the child to be checked."] },
  { title: "Severe toothache", id: "toothache", items: ["Rinse gently with warm salt water.", "Take a pain reliever you can normally use safely, and follow the label.", "Do not put aspirin or anything hot on the gum.", "Call us for the earliest available visit."] },
  { title: "Broken or chipped tooth", id: "broken", items: ["Rinse with warm water and keep any pieces in milk.", "Hold a cold pack on your cheek if it is swelling.", "Avoid biting on that side until it is checked."] },
  { title: "Bleeding after an extraction", id: "bleeding", items: ["Fold clean gauze or cloth, place it over the socket and bite firmly for 20 minutes without checking.", "Sit upright. Do not rinse, spit or smoke.", "If it is still bleeding after that, contact us. If it is heavy, go to hospital."] },
  { title: "Lost filling, crown or bracket", id: "lost-filling", items: ["Keep the crown or bracket and bring it with you.", "Do not use household glue.", "Cover a sharp brace wire with orthodontic wax.", "This can usually wait for the next open day unless it hurts."] }
];

export default function Page() {
  return (
    <InfoPage eyebrow="Urgent help" title="Dental emergency? Start here." intro="Do the first steps below, then contact us.">
      <section className="rounded-[1.75rem] border-2 border-red-700 bg-red-50 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-red-900 sm:text-2xl">Go to hospital or call 1990 now if there is</h2>
        <div className="mt-3 text-red-950"><Bullets items={["Difficulty breathing or swallowing", "Swelling spreading to the eye, neck or under the jaw", "Heavy bleeding that will not stop", "A head injury, or a blow to the face with loss of consciousness"]} /></div>
        <a href="tel:1990" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-red-800 px-7 py-3 font-bold text-white hover:bg-red-900"><Phone aria-hidden="true" className="h-5 w-5" />Call 1990 ambulance</a>
      </section>
      <section className="surface-card space-y-4">
        <OpenStatus />
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={`tel:${formatPhoneForTel(siteSettings.phonePrimary)}`} className="button-primary"><Phone aria-hidden="true" className="h-5 w-5" />Call {siteSettings.phonePrimary}</a>
          <a href={quickWhatsAppMessages.pain} target="_blank" rel="noopener noreferrer" className="button-secondary">Message on WhatsApp</a>
        </div>
        <p className="text-[color:var(--muted)]">We are open for limited hours. If you cannot reach us and it cannot wait, go to the nearest hospital.</p>
      </section>
      <nav aria-label="Emergency types" className="flex flex-wrap gap-2.5">
        {steps.map((s) => <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-11 items-center rounded-full border border-[color:var(--line)] bg-white px-5 text-sm font-semibold hover:border-[color:var(--accent-strong)]">{s.title}</a>)}
      </nav>
      {steps.map((s) => <Card key={s.id} id={s.id} title={s.title}><Bullets items={s.items} /></Card>)}
      <p className="text-sm text-[color:var(--muted)]">General first-aid information. It does not replace advice from a dentist or doctor.</p>
    </InfoPage>
  );
}
