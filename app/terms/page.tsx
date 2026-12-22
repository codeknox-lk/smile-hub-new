import Link from "next/link";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { createMetadata } from "@/lib/seo";
import { siteSettings } from "@/data/site";

export const metadata = createMetadata({
  title: "Terms of Use",
  description: "The terms that apply when you use the Smile Hub website, its booking request form and the chat assistant.",
  path: "/terms"
});

export default function Page() {
  return (
    <InfoPage draft eyebrow="Policy" title="Terms of use" intro="By using this website you accept these terms.">
      <Card title="Information only"><p>Content and chat replies are general information, not a diagnosis or a treatment plan.</p></Card>
      <Card title="Appointments"><p>A request is not a booking until the clinic confirms it. Please give [notice period] if you need to change or cancel.</p></Card>
      <Card title="Fees"><p>Fees shown are starting estimates. The fee for your treatment is agreed in writing after examination.</p></Card>
      <Card title="Results"><p>Outcomes differ between patients. Illustrations on this website are not a promise of a result.</p></Card>
      <Card title="Contact and law"><p>Questions: {siteSettings.emailPrimary}. These terms are governed by the laws of Sri Lanka.</p></Card>
    </InfoPage>
  );
}
