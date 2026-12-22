import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Smile Hub Premium Dental Care",
    short_name: "Smile Hub",
    description: "Book a visit, find care guides and contact Smile Hub dental clinic in Kandy.",
    start_url: "/",
    display: "minimal-ui",
    background_color: "#f3f9fe",
    theme_color: "#0f2a4a",
    icons: [{ src: "/images/app-icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/images/app-icon-512.png", sizes: "512x512", type: "image/png" }],
    shortcuts: [{ name: "Book a visit", url: "/book" }, { name: "Dental emergency", url: "/emergency" }, { name: "Care guides", url: "/care-guides" }]
  };
}
