import Link from "next/link";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { createMetadata } from "@/lib/seo";
import { EMERGENCY_NOTE, GUIDES } from "@/data/patient-info";

export const metadata = createMetadata({
  title: "Pre-treatment and Aftercare Guides",
  description: "How to prepare for dental treatment and look after yourself afterwards.",
  path: "/care-guides"
});

export default function Page() {
  return (
    <InfoPage eyebrow="Care guides" title="Before and after your treatment" intro="General guidance. Your dentist's instructions for your own case always come first.">
      <nav aria-label="Guides" className="flex flex-wrap gap-2">
        {GUIDES.map((g) => <a key={g.id} href={`#${g.id}`} className="rounded-full border border-[color:var(--line)] bg-white px-4 py-2 text-sm font-semibold">{g.title}</a>)}
      </nav>
      {GUIDES.map((g) => (
        <Card key={g.id} id={g.id} title={g.title}>
          <h3 className="font-bold">Before</h3><Bullets items={g.before} />
          <h3 className="font-bold">After</h3><Bullets items={g.after} />
          <h3 className="font-bold">Contact us if</h3><Bullets items={g.callIf} />
        </Card>
      ))}
      <Card title="Emergencies"><p>{EMERGENCY_NOTE}</p></Card>
    </InfoPage>
  );
}
