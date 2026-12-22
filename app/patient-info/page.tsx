import Link from "next/link";
import { InfoPage } from "@/components/info/info-page";
import { SiteSearch } from "@/components/site-search";
import { searchIndex } from "@/lib/search-index";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Patient Information",
  description: "Care guides, existing patient support, visiting, packages and clinic policies for Smile Hub patients.",
  path: "/patient-info"
});

const links = [
  ["/emergency", "Dental emergency", "What to do first, and when to go to hospital."],
  ["/find-treatment", "Treatment finder", "Three questions to find a good first visit."],
  ["/online-consultation", "Online assessment", "Send photos and ask about your options."],
  ["/new-patient", "New patient form", "Fill it in at home, then print or save it."],
  ["/patients", "Existing patients", "Changes, problems after treatment, fees and records."],
  ["/care-guides", "Before and after treatment", "How to prepare and how to look after yourself."],
  ["/visit", "Travel and visa help", "Getting to Kandy and planning visits from abroad."],
  ["/packages", "Packages and payment", "Care packages and ways to pay."],
  ["/ask", "Ask the assistant", "Quick answers in 12 languages."],
  ["/languages", "සිංහල · தமிழ்", "Key clinic information in Sinhala and Tamil."]
];

export default function Page() {
  return (
    <InfoPage eyebrow="Patient information" title="Everything for your visit" intro="Search, or choose what you need.">
      <SiteSearch entries={searchIndex} />
      <div className="grid gap-4 sm:grid-cols-2">
        {links.map(([href, title, text]) => (
          <Link key={href} href={href} className="surface-card block transition hover:-translate-y-1">
            <h2 className="font-display text-xl font-bold">{title}</h2>
            <p className="mt-2 text-[color:var(--muted)]">{text}</p>
          </Link>
        ))}
      </div>
    </InfoPage>
  );
}
