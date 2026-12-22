import type { Metadata } from "next";

const siteUrl = "https://smilehub.lk";
const defaultTitle = "Smile Hub Premium Dental Care";
const defaultDescription =
  "Smile Hub is a dental clinic on Peradeniya Road, Kandy for check-ups, implants, braces, aligners and cosmetic dentistry. Book easily on WhatsApp.";

const shareImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Smile Hub Premium Dental Care reception, Kandy" };

export function createMetadata({
  title,
  description = defaultDescription,
  path = "/"
}: {
  title: string;
  description?: string;
  path?: string;
}): Metadata {
  const fullTitle = title.includes("Smile Hub") ? title : `${title} | Smile Hub`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path
    },
    openGraph: {
      title: fullTitle,
      description,
      url: new URL(path, siteUrl).toString(),
      siteName: defaultTitle,
      locale: "en_LK",
      type: "website",
      images: [shareImage]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url]
    }
  };
}

export const siteMeta = {
  siteUrl,
  defaultTitle,
  defaultDescription
};

