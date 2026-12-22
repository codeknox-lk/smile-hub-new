import Link from "next/link";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { siteSettings } from "@/data/site";
import { createMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Online Smile Assessment",
  description: "Send photos of your teeth on WhatsApp and ask Smile Hub, Kandy about your options before you travel or book a visit.",
  path: "/online-consultation"
});

const message = ["Hello Smile Hub, I would like an online assessment.", "Name: ", "Where I live: ", "What I would like to change or fix: ", "Any pain or medical conditions: ", "I will attach my photos next."].join("\n");

export default function Page() {
  return (
    <InfoPage eyebrow="From home" title="Ask about your smile online" intro="Useful if you live far away, are planning a trip, or want an idea of your options before visiting.">
      <Card title="1. Take four photos">
        <Bullets items={["Front teeth, biting together, lips held back", "Left side, biting together", "Right side, biting together", "The tooth or area you are worried about"]} />
        <p>Stand near a window, use the back camera, and ask someone to help. Clean hands, no filters.</p>
      </Card>
      <Card title="2. Send them on WhatsApp">
        <p>We start the message for you. Fill in the blanks, press Send, then attach the photos.</p>
        <a href={buildWhatsAppUrl(siteSettings.whatsappNumber, message)} target="_blank" rel="noopener noreferrer" className="button-primary">Start on WhatsApp</a>
      </Card>
      <Card title="3. Get a first opinion">
        <p>We reply with likely options and what to do next. An exact plan and fee need an examination, because photos cannot show decay between teeth, bone or roots.</p>
      </Card>
      <Card title="Your privacy">
        <p>Your photos go straight from your phone to the clinic on WhatsApp. This website never receives them. See our <Link href="/privacy" className="font-bold underline">privacy policy</Link>.</p>
      </Card>
      <p>In severe pain or swelling? Go to <Link href="/emergency" className="font-bold underline">emergency help</Link>. Coming from abroad? See <Link href="/visit" className="font-bold underline">travel and visa help</Link>.</p>
    </InfoPage>
  );
}
