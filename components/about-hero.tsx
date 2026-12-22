"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck } from "lucide-react";
import { siteSettings } from "@/data/site";
import { ActionLink } from "./action-link";

type AboutHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  image: string;
  imageAlt: string;
  rating: number;
};

export function AboutHero({
  eyebrow,
  title,
  body,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  image,
  imageAlt,
  rating
}: AboutHeroProps) {
  return (
    <section className="relative w-full min-h-[88svh] lg:min-h-[82vh] flex items-end lg:items-center justify-start overflow-hidden -mt-24 pt-24 pb-0 lg:-mt-28 lg:pt-28 lg:pb-0">
      
      {/* Background Image & Overlays (Gallery Hero Style) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[color:var(--background)]">
        <motion.img
            fetchPriority="high"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={image} 
          alt={imageAlt} 
          className="absolute inset-x-0 top-0 h-[46%] sm:h-[54%] lg:h-full w-full origin-bottom lg:origin-center object-cover object-center lg:object-center"
        />
        {/* Subtle gradient to ensure text readability on the left, fading out faster */}
        <div className="absolute inset-x-0 top-0 h-[calc(46%+2px)] sm:h-[calc(54%+2px)] bg-gradient-to-t from-[color:var(--background)] via-[color:var(--background)]/70 via-40% to-transparent lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[color:var(--background)] via-[color:var(--background)]/85 to-[color:var(--background)]/10 xl:via-[color:var(--background)]/75 lg:block" />
        
        {/* Seamless blend into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[color:var(--background)] to-transparent" />
      </div>

      {/* Left Typography Side */}
      <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-col justify-end lg:justify-center px-4 pt-44 pb-28 sm:px-8 sm:pt-12 sm:pb-24 lg:py-20">
        <motion.div 
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-2xl"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[color:var(--accent-strong)]">
            {eyebrow}
          </p>
          <h1 className="mt-4 sm:mt-8 font-display text-4xl sm:text-6xl lg:text-[4.75rem] text-balance font-semibold leading-[1.05] tracking-tight text-[color:var(--ink)]">
            {title}
          </h1>
          <p className="mt-4 sm:mt-6 md:mt-8 text-base sm:text-lg md:text-xl leading-relaxed text-[color:var(--ink)] font-medium">
            {body}
          </p>
          
          <div className="mt-6 sm:mt-10 md:mt-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <ActionLink 
              href={primaryHref} 
              className="inline-flex items-center justify-center rounded-full bg-[color:var(--accent-strong)] px-8 py-4 sm:px-10 sm:py-5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-[color:var(--accent-strong)]/20 active:scale-95 w-full sm:w-auto" 
              eventName="about_hero_primary_click" 
              external={primaryHref.startsWith("http")}
            >
              {primaryLabel}
            </ActionLink>
            {secondaryHref && secondaryLabel ? (
              <ActionLink
                href={secondaryHref}
                className="inline-flex items-center justify-center sm:justify-start gap-2 text-sm font-semibold text-[color:var(--ink)] transition-colors hover:text-[color:var(--accent-strong)] group py-2"
                eventName="about_hero_secondary_click"
                external={secondaryHref.startsWith("http")}
              >
                {secondaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ActionLink>
            ) : null}
          </div>

          {/* Trust Indicators */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-6 mb-6 sm:mb-0 pt-5 sm:mt-12 sm:pt-8 border-t border-[color:var(--line)]/80 grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4"
          >
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
              <div className="flex text-amber-400 shrink-0">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <span className="text-xs font-semibold text-[color:var(--ink)] leading-tight">{rating.toFixed(1)} Google Rating</span>
            </div>
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
              <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-700" />
              <span className="text-xs font-semibold text-[color:var(--ink)] leading-tight">Government-approved, registered for {siteSettings.registrationYear}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
