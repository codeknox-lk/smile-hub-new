import Link from "next/link";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { createMetadata } from "@/lib/seo";
import { MapCard } from "@/components/map-card";
import { TRAVEL_INFO } from "@/data/patient-info";
import { quickWhatsAppMessages } from "@/data/site";

export const metadata = createMetadata({
  title: "Travel and Visa Help",
  description: "Planning a dental visit to Smile Hub in Kandy from elsewhere in Sri Lanka or abroad.",
  path: "/visit"
});

export default function Page() {
  return (
    <InfoPage eyebrow="Visiting us" title="Travel and visa help" intro="For patients coming from outside Kandy or from abroad.">
      {TRAVEL_INFO.map((t) => <Card key={t.title} title={t.title}><p>{t.text}</p></Card>)}
      <Card title="Official visa site">
        <p><a className="font-bold underline" href="https://www.eta.gov.lk" target="_blank" rel="noopener noreferrer">www.eta.gov.lk</a></p>
        <p><a className="font-bold underline" href={quickWhatsAppMessages.general} target="_blank" rel="noopener noreferrer">Send us your travel dates on WhatsApp</a></p>
      </Card>
      <MapCard />
      <p>Before you travel, you can <a className="font-bold underline" href="/online-consultation">send photos for an online assessment</a>.</p>
    </InfoPage>
  );
}
