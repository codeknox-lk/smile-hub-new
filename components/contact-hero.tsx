"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { ActionLink } from "./action-link";
import { siteSettings } from "@/data/site";
import { getOpenStatus } from "@/lib/hours";

type ContactHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  image: string;
  imageAlt: string;
};

export function ContactHero({
  eyebrow,
  title,
  body,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  image,
  imageAlt
}: ContactHeroProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [nextOpenText, setNextOpenText] = useState("See hours below");

  useEffect(() => {
    const status = getOpenStatus();
    setIsOpen(status.isOpen);
    setNextOpenText(status.text);
  }, []);

  return (
    <section className="relative w-full min-h-[92vh] flex items-end overflow-hidden -mt-24 pt-24 lg:-mt-28 lg:pt-28 pb-10 lg:pb-16 bg-[color:var(--background)]">
      
      {/* Background Image & Overlays (Gallery Hero Style) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[color:var(--background)]">
        <motion.img
          fetchPriority="high"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={image} 
          alt={imageAlt} 
          className="absolute inset-x-0 top-0 h-[46%] sm:h-[54%] lg:h-full w-full origin-bottom lg:origin-center object-cover object-[52%_30%] lg:object-center"
        />
        {/* Subtle gradient to ensure text readability on the left/bottom */}
        <div className="absolute inset-x-0 top-0 h-[calc(46%+2px)] sm:h-[calc(54%+2px)] bg-gradient-to-t from-[color:var(--background)] via-[color:var(--background)]/70 via-40% to-transparent lg:hidden" />
        
        <div className="absolute inset-x-0 bottom-0 hidden h-[62%] bg-gradient-to-t from-[color:var(--background)] via-[color:var(--background)]/90 to-transparent lg:block" />
      </div>

      {/* Side-by-side Bottom Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-44 sm:pt-16 pb-20 md:pb-0">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col lg:flex-row items-end justify-between gap-8 lg:gap-14"
        >
          {/* Left Below Block: Eyebrow + Title */}
          <div className="w-full lg:w-[46%] flex flex-col justify-end">
      {/* Live status */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mb-6 inline-flex w-fit items-center gap-3 rounded-2xl border border-gray-200/50 bg-white/95 px-4 py-3 shadow-lg"
      >
        <div className="relative flex h-3 w-3">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOpen ? 'bg-green-400' : 'bg-amber-400'}`}></span>
          <span className={`relative inline-flex rounded-full h-3 w-3 ${isOpen ? 'bg-green-500' : 'bg-amber-500'}`}></span>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Live Status</p>
          <p className="text-sm font-bold text-slate-900">
            {isOpen ? `Open now • ${nextOpenText}` : `Closed • ${nextOpenText}`}
          </p>
        </div>
      </motion.div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[color:var(--accent-strong)]">
              {eyebrow}
            </p>
            <h1 className="mt-3 sm:mt-4 font-display text-4xl sm:text-5xl lg:text-5xl font-semibold leading-[1.08] tracking-tight text-[color:var(--ink)]">
              {title}
            </h1>
          </div>

          {/* Next to that / Bottom Middle Block: Body + Buttons + Hours/Location */}
          <div className="w-full lg:w-[50%] flex flex-col justify-end">
            <p className="text-base sm:text-lg leading-relaxed text-[color:var(--ink)] font-medium">
              {body}
            </p>
            
            <div className="mt-6 flex flex-col gap-4 sm:gap-6 sm:flex-row sm:items-center">
              <ActionLink 
                href={primaryHref} 
                className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent-strong)] px-8 sm:px-10 py-4 sm:py-5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[color:var(--accent-strong)]/20 w-full sm:w-auto" 
                eventName="contact_hero_primary_click" 
                external={primaryHref.startsWith("http")}
              >
                {primaryLabel}
              </ActionLink>
              {secondaryHref && secondaryLabel ? (
                <ActionLink
                  href={secondaryHref}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 text-sm font-semibold text-[color:var(--ink)] transition-colors hover:text-[color:var(--accent-strong)] group py-2"
                  eventName="contact_hero_secondary_click"
                  external={secondaryHref.startsWith("http")}
                >
                  {secondaryLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </ActionLink>
              ) : null}
            </div>

            {/* Quick Info Indicators */}
            <div className="mt-6 pt-6 border-t border-[color:var(--line)] flex flex-wrap items-center gap-x-8 gap-y-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[color:var(--accent-strong)]" />
                <span className="text-xs font-semibold text-[color:var(--ink)]">Tue-Fri 5PM-7PM • Sat 3PM-7PM • Sun 9AM-2PM</span>
              </div>
              <ActionLink 
                href={siteSettings.googleMapsUrl} 
                external 
                eventName="contact_hero_map_click"
                className="flex items-center gap-2 group cursor-pointer"
              >
                <MapPin className="h-4 w-4 text-[color:var(--accent-strong)] group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold text-[color:var(--ink)] group-hover:text-[color:var(--accent-strong)] transition-colors">Peradeniya Road, Kandy</span>
              </ActionLink>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
