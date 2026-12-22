import Link from "next/link";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { createMetadata } from "@/lib/seo";
import { siteSettings } from "@/data/site";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "How Smile Hub handles personal information you share on this website, through the chat assistant and on WhatsApp.",
  path: "/privacy"
});

export default function Page() {
  return (
    <InfoPage draft eyebrow="Policy" title="Privacy policy" intro="How this website handles your information. Last updated 22 December 2026.">
      <Card title="Who we are"><p>{siteSettings.title}, {siteSettings.addressLines.join(", ")}. Contact: {siteSettings.emailPrimary}. We aim to handle personal data in line with Sri Lanka's Personal Data Protection Act, No. 9 of 2022.</p></Card>
      <Card title="Appointment form"><p>The form does not store your details on this website. It prepares a WhatsApp message that you choose whether to send. Once sent, it is handled by WhatsApp (Meta) and by our team.</p></Card>
      <Card title="Chat assistant">
        <p>The assistant is an AI program. Your messages are sent through our website host to Anthropic, which generates the replies under its commercial terms. Please do not type names, contact details or health information.</p>
        <p>This website does not keep a database of chats. The conversation is saved in your browser for up to 7 days; "Clear chat" removes it. Anthropic keeps request data for a limited period under its own policy.</p>
      </Card>
      <Card title="Other services"><Bullets items={["Website hosting: Vercel, which keeps technical logs such as IP address.", "Maps: Google Maps embeds may set cookies.", "Analytics: Google Analytics, only if switched on by the clinic.", "Reviews: rating information from Google."]} /></Card>
      <Card title="Clinical records"><p>Records made during treatment are kept at the clinic. [Retention period and who may access them.]</p></Card>
      <Card title="Your rights"><p>You may ask to see, correct or delete your personal data, subject to legal duties to keep medical records. Email {siteSettings.emailPrimary}.</p></Card>
    </InfoPage>
  );
}
