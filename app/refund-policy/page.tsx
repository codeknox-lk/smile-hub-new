import Link from "next/link";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { createMetadata } from "@/lib/seo";
import { siteSettings } from "@/data/site";

export const metadata = createMetadata({
  title: "Refund Policy",
  description: "How deposits, cancellations and refunds work at Smile Hub Premium Dental Care in Kandy.",
  path: "/refund-policy"
});

export default function Page() {
  return (
    <InfoPage draft eyebrow="Policy" title="Refunds and cancellations" intro="How payments are handled if plans change.">
      <Card title="Cancelling an appointment"><p>Tell us at least [notice period] before. Missed-appointment fee: [amount or none].</p></Card>
      <Card title="Deposits"><p>If a deposit is needed, for example for laboratory work, you are told the amount and whether it is refundable before you pay. [Deposit rules.]</p></Card>
      <Card title="Treatment already done"><p>[Rules for completed treatment, custom-made items and part-finished plans.]</p></Card>
      <Card title="Concerns"><p>If you are unhappy with a result or a charge, email {siteSettings.emailPrimary}. We will review it and reply within [number] working days.</p></Card>
    </InfoPage>
  );
}
