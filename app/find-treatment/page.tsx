import { InfoPage } from "@/components/info/info-page";
import { TreatmentFinder } from "@/components/treatment-finder";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Find the Right Dental Treatment",
  description: "Answer three short questions and see which type of dental visit is a good first step at Smile Hub, Kandy.",
  path: "/find-treatment"
});

export default function Page() {
  return (
    <InfoPage eyebrow="Treatment finder" title="Not sure what you need?" intro="Answer three short questions and we will suggest a first visit. Nothing you choose is saved.">
      <TreatmentFinder />
    </InfoPage>
  );
}
