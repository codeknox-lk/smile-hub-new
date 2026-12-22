import type { MetadataRoute } from "next";
import { treatments } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/book",
    "/contact",
    "/faq",
    "/gallery",
    "/treatments",
    "/pricing",
    "/team",
    "/ask",
    "/patient-info",
    "/emergency",
    "/find-treatment",
    "/online-consultation",
    "/new-patient",
    "/patients",
    "/care-guides",
    "/visit",
    "/packages",
    "/languages",
    "/privacy",
    "/terms",
    "/refund-policy",
    "/disclaimer"
  ];

  return [
    ...routes.map((route) => ({
      url: `https://smilehub.lk${route}`,
      lastModified: new Date()
    })),
    ...treatments.map((treatment) => ({
      url: `https://smilehub.lk${treatment.slug.startsWith("/") ? treatment.slug : `/treatments/${treatment.slug}`}`,
      lastModified: new Date()
    }))
  ];
}

