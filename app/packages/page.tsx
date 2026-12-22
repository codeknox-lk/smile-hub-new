import Link from "next/link";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { createMetadata } from "@/lib/seo";
import { PACKAGES, PAYMENT_METHODS } from "@/data/patient-info";
import { siteSettings } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Care Packages and Payment Options",
  description: "Care packages at Smile Hub, Kandy for new patients, families, weddings and visitors, plus the payment methods we accept.",
  path: "/packages"
});

export default function Page() {
  return (
    <InfoPage eyebrow="Packages" title="Care packages and payment" intro="Packages are quoted after an examination, so you only pay for what you need.">
      <div className="grid gap-4 sm:grid-cols-2">
        {PACKAGES.map((p) => (
          <Card key={p.name} title={p.name}>
            <p className="text-sm font-semibold text-[color:var(--muted)]">{p.for}</p>
            <Bullets items={p.includes} />
            <p className="font-bold">Price on request</p>
            <a className="button-primary" target="_blank" rel="noopener noreferrer" href={buildWhatsAppUrl(siteSettings.whatsappNumber, `Hello Smile Hub, I would like to ask about the ${p.name} package.`)}>Ask on WhatsApp</a>
          </Card>
        ))}
      </div>
      <Card title="Ways to pay" id="payments">
        <Bullets items={PAYMENT_METHODS} />
        <p>See <Link className="font-bold underline" href="/pricing">starting fees</Link>.</p>
      </Card>
    </InfoPage>
  );
}
