import { GalleryHero } from "@/components/gallery-hero";
import { GalleryHorizontalScroll } from "@/components/gallery-horizontal-scroll";
import { GalleryCta } from "@/components/gallery-cta";
import { galleryItems, quickWhatsAppMessages } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Clinic Photos",
  description:
    "See inside Smile Hub: photos of our reception, waiting lounge and clinic on Peradeniya Road, Kandy.",
  path: "/gallery"
});

export default function GalleryPage() {
  return (
    <>
      <GalleryHero
        eyebrow="Gallery"
        title={
          <>
            Our <span className="font-serif italic font-light text-[color:var(--accent-strong)]">Space.</span>
          </>
        }
        body="A modern, calming environment designed around your comfort."
        primaryHref={quickWhatsAppMessages.general}
        primaryLabel="Ask about the clinic"
        secondaryHref="/contact"
        secondaryLabel="View contact info"
        images={[
          { src: "/images/clinic-reception.webp", alt: "Smile Hub reception desk" },
          { src: "/images/clinic-lounge.webp", alt: "Waiting lounge" },
          { src: "/images/clinic-signature.webp", alt: "Wall sign reading Defining the Perfect Smile. Precisely." },
          { src: "/images/clinic-desk.webp", alt: "Marble reception desk with orchid" }
        ]}
      />

      <GalleryHorizontalScroll items={galleryItems} />

      <GalleryCta />
    </>
  );
}
