import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { ChatLauncher } from "@/components/chat-launcher";
import { MobileActionDock } from "@/components/mobile-action-dock";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SplashScreen } from "@/components/splash-screen";
import { closedDates, openingSchedule, siteSettings } from "@/data/site";
import { siteMeta } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.siteUrl),
  title: siteMeta.defaultTitle,
  description: siteMeta.defaultDescription,
  applicationName: siteSettings.title,
  keywords: [
    "dentist Kandy",
    "premium dental care Sri Lanka",
    "cosmetic dentistry Kandy",
    "Smile Hub"
  ]
};

export const viewport: Viewport = {
  themeColor: "#0f2a4a"
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: siteSettings.title,
  url: siteMeta.siteUrl,
  telephone: siteSettings.phonePrimary,
  email: siteSettings.emailPrimary,
  address: {
    "@type": "PostalAddress",
    streetAddress: "951, 1st Floor, Art Lanka Building, Peradeniya Road",
    addressLocality: "Kandy",
    addressCountry: "LK"
  },
  image: `${siteMeta.siteUrl}/opengraph-image.jpg`,
  priceRange: "LKR",
  hasMap: siteSettings.googleMapsUrl,
  openingHoursSpecification: openingSchedule.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: s.days.map((d) => ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d]),
    opens: `${String(s.open).padStart(2, "0")}:00`,
    closes: `${String(s.close).padStart(2, "0")}:00`
  })),
  specialOpeningHoursSpecification: closedDates.map((date) => ({
    "@type": "OpeningHoursSpecification",
    validFrom: date,
    validThrough: date,
    opens: "00:00",
    closes: "00:00"
  })),
  sameAs: [siteSettings.facebookUrl, siteSettings.instagramUrl, siteSettings.tiktokUrl, siteSettings.youtubeUrl].filter(Boolean)
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-bold">Skip to content</a>
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <SplashScreen />
        <div className="relative isolate min-h-screen">
          <SiteHeader />
          <main id="main" className="overflow-x-clip">{children}</main>
          <SiteFooter />
          <MobileActionDock />
          <ChatLauncher />
        </div>
      </body>
    </html>
  );
}
