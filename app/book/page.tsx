import Link from "next/link";
import { BookingForm } from "@/components/booking-form";
import { BookHero } from "@/components/book-hero";
import { SectionShell } from "@/components/section-shell";
import { quickWhatsAppMessages } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Book an Appointment",
  description:
    "Book a consultation with Smile Hub through WhatsApp, call, or the appointment request form.",
  path: "/book"
});

const quickActions = [
  { label: "General consultation", href: quickWhatsAppMessages.general },
  { label: "Pain relief / urgent help", href: quickWhatsAppMessages.pain },
  { label: "Braces or orthodontics", href: quickWhatsAppMessages.braces },
  { label: "Cosmetic dentistry", href: quickWhatsAppMessages.cosmetic }
];

export default function BookPage() {
  return (
    <>
      <BookHero
        primaryHref={quickWhatsAppMessages.general}
        secondaryHref="#booking-form"
        quickActions={quickActions}
      />

      <SectionShell
        id="booking-form"
        eyebrow="Appointment request"
        title={
          <>
            Choose a day that <span className="font-serif italic font-light text-[color:var(--accent-strong)]">suits you.</span>
          </>
        }
        body="Pick a day and time, and our reception team will confirm it with you on WhatsApp or by phone."
        className="bg-white/46"
      >
        <BookingForm />
        <p className="mt-6 text-[color:var(--muted)]">
          Not sure what you need? <Link href="/find-treatment" className="font-bold text-[color:var(--ink)] underline">Use the treatment finder</Link>. First visit? <Link href="/new-patient" className="font-bold text-[color:var(--ink)] underline">Fill in the new patient form</Link>. Urgent? <Link href="/emergency" className="font-bold text-[color:var(--ink)] underline">Get emergency help</Link>.
        </p>
      </SectionShell>
    </>
  );
}
