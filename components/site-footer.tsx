import { navItems, quickWhatsAppMessages, siteSettings } from "@/data/site";
import { formatPhoneForTel } from "@/lib/utils";
import { ActionLink } from "./action-link";

const footerLinks = [
  ["/ask", "Ask the assistant"], ["/patients", "Existing patients"], ["/care-guides", "Care guides"], ["/visit", "Travel and visa"],
  ["/packages", "Packages and payment"], ["/languages", "සිංහල · தமிழ்"], ["/privacy", "Privacy"], ["/terms", "Terms"],
  ["/refund-policy", "Refunds"], ["/disclaimer", "Medical disclaimer"]
];

const socialLinks = [
  ["Facebook", siteSettings.facebookUrl], ["Instagram", siteSettings.instagramUrl],
  ["TikTok", siteSettings.tiktokUrl], ["YouTube", siteSettings.youtubeUrl]
];

export function SiteFooter() {
  return (
    <footer className="relative bg-[color:var(--ink)] overflow-hidden pt-10 pb-16 md:pb-12 border-t border-white/5">
      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:gap-16 px-4 sm:px-8 lg:grid-cols-[1.5fr_0.8fr_1fr] pt-6 pb-16 lg:pb-48">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-px w-6 bg-[color:var(--accent-light)]/50" />
            <p className="text-[11px] uppercase tracking-[0.25em] font-bold text-[color:var(--accent-light)]">
              Smile Hub Premium Dental Care
            </p>
          </div>
          <h2 className="font-display text-3xl lg:text-4xl text-white tracking-tight leading-[1.1]">
            Redefining dental care in Kandy.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-white/75 font-medium">
            Transparent, comfortable dental treatment. Experience modern dentistry designed around your busy lifestyle.
          </p>
          <p className="text-xs font-semibold text-white/80">
            Government-approved and registered dental surgery, {siteSettings.registrationYear}.
          </p>
          <nav aria-label="Patient information and policies" className="flex flex-wrap gap-x-6 gap-y-1 text-xs font-semibold text-white/70">
            {footerLinks.map(([href, label]) => (
              <ActionLink key={href} href={href} className="py-2 hover:text-white">{label}</ActionLink>
            ))}
          </nav>
          <div className="flex flex-wrap gap-4 text-xs font-bold text-white/80">
            {socialLinks.filter(([, url]) => url).map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="hover:text-white">{label}</a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 lg:contents">
          {/* Navigation Column */}
          <div className="space-y-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--accent-light)]">
              Navigate
            </p>
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <ActionLink key={item.href} href={item.href} className="py-2 text-xs font-semibold uppercase tracking-widest text-white/75 hover:text-white transition-colors w-fit">
                  {item.label}
                </ActionLink>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div className="space-y-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--accent-light)]">
              Contact
            </p>
            <div className="space-y-4 text-sm font-medium text-white/75 leading-relaxed">
              <p className="max-w-[250px]">{siteSettings.addressLines.join(", ")}</p>
              <p>
                <a href={`tel:${formatPhoneForTel(siteSettings.phonePrimary)}`} className="hover:text-white transition-colors">
                  {siteSettings.phonePrimary}
                </a>
              </p>
              <p>
                <a href={`mailto:${siteSettings.emailPrimary}`} className="hover:text-white transition-colors">
                  {siteSettings.emailPrimary}
                </a>
              </p>
            </div>
            <div className="pt-4">
              <ActionLink
                href={quickWhatsAppMessages.general}
                external
                className="inline-flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/10 whitespace-nowrap px-5 py-3 text-xs font-bold text-white transition-all hover:bg-white/20 hover:border-white/30"
                eventName="footer_whatsapp_click"
              >
                Book on WhatsApp
              </ActionLink>
            </div>
          </div>
        </div>
      </div>

      {/* The Mega Brand Watermark */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden flex justify-center pointer-events-none select-none">
        <div aria-hidden="true" className="font-display font-black text-[15vw] leading-none text-white opacity-15 lg:opacity-10 translate-y-1/4 whitespace-nowrap">
          SMILE HUB
        </div>
      </div>
    </footer>
  );
}

