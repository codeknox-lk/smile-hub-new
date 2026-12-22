import Link from "next/link";
import { Bullets, Card, InfoPage } from "@/components/info/info-page";
import { createMetadata } from "@/lib/seo";
import { EMERGENCY_NOTE } from "@/data/patient-info";

export const metadata = createMetadata({
  title: "Medical Disclaimer",
  description: "The information on this website is not a substitute for a dental examination.",
  path: "/disclaimer"
});

export default function Page() {
  return (
    <InfoPage eyebrow="Policy" title="Medical disclaimer" intro="This website gives general information only.">
      <Card title="Not medical advice"><p>Nothing here, including replies from the chat assistant, replaces an examination by a qualified dentist. Do not delay seeking care because of something you read here.</p></Card>
      <Card title="Individual results"><p>Treatment is planned for each person. What is suitable, how long it takes and what it achieves can differ from what is described.</p></Card>
      <Card title="Emergencies"><p>{EMERGENCY_NOTE}</p></Card>
    </InfoPage>
  );
}
