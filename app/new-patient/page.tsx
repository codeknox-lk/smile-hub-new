import { InfoPage } from "@/components/info/info-page";
import { NewPatientForm } from "@/components/new-patient-form";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "New Patient Form",
  description: "Fill in your health details before your first visit to Smile Hub, Kandy, then print or save the form and bring it with you.",
  path: "/new-patient"
});

export default function Page() {
  return (
    <InfoPage eyebrow="First visit" title="New patient form" intro="Fill this in at home and bring it with you. It stays on your device: nothing is sent to us or saved on this website.">
      <NewPatientForm />
    </InfoPage>
  );
}
