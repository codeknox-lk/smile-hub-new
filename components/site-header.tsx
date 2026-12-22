"use client";

import { 
  ChevronDown, 
  HeartPulse, 
  Menu, 
  Phone, 
  ShieldCheck, 
  Sparkles, 
  Smile, 
  X, 
  MessageCircle,
  ArrowRight
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { navItems, quickWhatsAppMessages, siteSettings, treatments } from "@/data/site";
import { formatPhoneForTel } from "@/lib/utils";
import { ActionLink } from "./action-link";
import { motion, AnimatePresence, useScroll } from "framer-motion";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isTreatmentsOpen, setIsTreatmentsOpen] = useState(false);
  
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);


  // Auto-close mobile menu when navigating to another page
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-500 border-b
        ${isScrolled 
          ? "bg-[#0f2a4a]/95 backdrop-blur-xl border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.2)]" 
          : "bg-[#0f2a4a] border-white/15 shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
        }`}
    >
      <div className="w-full relative">
        <div 
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-8 sm:py-3 transition-all duration-500 relative"
        >
          {/* 1. Branding Zone */}
          <div className="flex items-center gap-3 xl:gap-8 min-w-0">
            <ActionLink href="/" className="flex min-w-0 items-center justify-center group shrink-0" eventName="nav_logo_click">
              <div className="relative h-14 w-32 sm:h-16 sm:w-40 lg:h-20 lg:w-44 flex items-center justify-center">
                <img 
                  src="/images/logo_cropped.png" 
                  alt="Smile Hub" 
                  className={`h-full w-full object-contain transition-transform duration-500 origin-left ${
                    isScrolled 
                      ? "scale-75" 
                      : "scale-100"
                  }`} 
                />
              </div>
            </ActionLink>

            {/* 2. Primary Navigation */}
            <nav className="hidden xl:flex items-center gap-0.5 shrink-0">
              {navItems.filter((item) => item.href !== "/" && item.href !== "/book").map((item) => {
                const active = pathname.startsWith(item.href);

                if (item.label === "Treatments") {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setIsTreatmentsOpen(true)}
                      onMouseLeave={() => setIsTreatmentsOpen(false)}
                      onKeyDown={(e) => { if (e.key === "Escape") setIsTreatmentsOpen(false); }}
                      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsTreatmentsOpen(false); }}
                    >
                      <button
                        type="button"
                        aria-expanded={isTreatmentsOpen}
                        onClick={() => setIsTreatmentsOpen(true)}
                        className={`relative inline-flex items-center gap-1.5 px-2.5 py-2 text-sm transition-all font-bold tracking-tight rounded-full hover:bg-white/10 whitespace-nowrap
                          ${active ? "text-white" : "text-white/85 hover:text-white"}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="active-nav-indicator"
                            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[color:var(--accent-strong)] shadow-[0_0_8px_rgba(44,127,189,0.4)]"
                          />
                        )}
                        {item.label}
                        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${isTreatmentsOpen ? "rotate-180" : "rotate-0"}`} />
                      </button>

                      <AnimatePresence>
                        {isTreatmentsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 15, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 15, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="absolute top-full left-0 pt-4 z-[60]"
                          >
                            <div className="w-[520px] rounded-3xl border border-black/5 bg-white p-6 shadow-[0_30px_70px_rgba(0,0,0,0.12)] grid grid-cols-2 gap-4">
                              {treatments.map((t) => {
                                const Icon = (t.slug === "preventive-care" || t.slug === "/protect-smile-preventive-kids-kandy") ? ShieldCheck : (t.slug === "restorative-care" || t.slug === "/restore-implants-surgery-kandy") ? HeartPulse : (t.slug === "cosmetic-dentistry" || t.slug === "/cosmetic-dentist-smile-makeovers-kandy") ? Sparkles : Smile;
                                return (
                                  <ActionLink
                                    key={t.slug}
                                    href={t.slug.startsWith("/") ? t.slug : `/treatments/${t.slug}`}
                                    className="group/item relative flex flex-col justify-end min-h-[140px] p-4 rounded-2xl overflow-hidden transition-all bg-black"
                                  >
                                    {/* Background Image & Overlays */}
                                    <div className="absolute inset-0 z-0">
                                      <img loading="lazy" decoding="async" 
                                        src={t.image} 
                                        alt={t.shortTitle} 
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-110 opacity-60"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
                                    </div>

                                    {/* Icon & Text Layer */}
                                    <div className="relative z-20">
                                      <div className="flex items-center gap-3">
                                        <div className="shrink-0 h-8 w-8 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center text-[color:var(--accent)] border border-white/10">
                                          <Icon className="h-4 w-4" />
                                        </div>
                                        <p className="font-bold text-sm text-white group-hover/item:text-[color:var(--accent)] transition-colors">{t.shortTitle}</p>
                                      </div>
                                    </div>
                                  </ActionLink>
                                );
                              })}
                              <ActionLink href="/treatments" className="col-span-2 flex items-center justify-center gap-2 rounded-2xl bg-slate-50 py-3 text-sm font-bold text-[color:var(--accent-strong)] hover:bg-slate-100">
                                View all treatments <ArrowRight className="h-4 w-4" />
                              </ActionLink>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <ActionLink
                    key={item.href}
                    href={item.href}
                    className={`relative px-2.5 py-2 text-sm font-bold tracking-tight rounded-full transition-all hover:bg-white/10 whitespace-nowrap
                      ${active ? "text-white" : "text-white/85 hover:text-white"}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="active-nav-indicator"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[color:var(--accent-strong)] shadow-[0_0_8px_rgba(44,127,189,0.4)]"
                      />
                    )}
                    {item.label}
                  </ActionLink>
                );
              })}
            </nav>
          </div>

          {/* 3. Action Bridge Zone */}
          <div className="flex items-center gap-4 xl:gap-6 shrink-0">
            <div className="hidden xl:flex items-center border-l border-white/15 pl-4 xl:pl-6 gap-4 xl:gap-6 shrink-0">
              <a
                href={`tel:${formatPhoneForTel(siteSettings.phonePrimary)}`}
                className="group flex flex-col items-end shrink-0"
              >
                <span className="text-[11px] uppercase tracking-widest text-white/75 font-bold whitespace-nowrap">Call us</span>
                <span className="text-sm text-white/90 font-bold group-hover:text-[color:var(--accent)] transition-colors whitespace-nowrap">
                  {siteSettings.phonePrimary}
                </span>
              </a>

              <ActionLink
                href={quickWhatsAppMessages.general}
                external
                className="relative group overflow-hidden bg-[color:var(--accent-strong)] text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-[1.03] active:scale-95 shadow-lg shadow-[color:var(--accent-strong)]/20 whitespace-nowrap shrink-0"
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2 whitespace-nowrap">
                  Book on WhatsApp
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </span>
              </ActionLink>
            </div>

            <button
              type="button"
              className="xl:hidden h-11 w-11 flex items-center justify-center rounded-xl bg-white/10 text-white"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>



      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <>
            <style>{`body { overflow: hidden !important; }`}</style>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              className="absolute top-[calc(100%+0.5rem)] inset-x-4 rounded-3xl border border-black/5 bg-white p-6 shadow-2xl xl:hidden z-50 max-h-[calc(100dvh-7rem)] overflow-y-auto"
            >
               <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                  <Smile className="h-32 w-32 text-[color:var(--ink)]" />
               </div>
               
              <nav className="flex flex-col gap-1 relative z-10">
                {navItems.map((item) => {
                  const active = item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);
                  return (
                    <ActionLink
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl transition ${
                        active ? "bg-black/5 text-[color:var(--ink)]" : "text-[color:var(--ink)]/60"
                      }`}
                    >
                      <span className="text-lg font-bold">{item.label}</span>
                      <ArrowRight className={`h-5 w-5 transition-transform ${active ? "translate-x-0" : "-translate-x-4 opacity-0"}`} />
                    </ActionLink>
                  );
                })}
                
                <div className="mt-4 pt-6 border-t border-black/10 flex flex-col gap-3">
                   <ActionLink href={quickWhatsAppMessages.general} external className="w-full bg-[color:var(--accent-strong)] text-white p-5 rounded-2xl text-center font-bold shadow-lg shadow-[color:var(--accent-strong)]/20">
                      Message via WhatsApp
                   </ActionLink>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
