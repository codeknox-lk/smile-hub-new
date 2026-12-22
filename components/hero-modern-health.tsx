"use client";

import { motion } from "framer-motion";
import { 
  MessageCircleMore, 
  CalendarDays, 
  Star, 
  CheckCircle2, 
  Clock, 
  Users,
  ShieldCheck
} from "lucide-react";
import { HeroVideo } from "@/components/hero-video";
import { ActionLink } from "@/components/action-link";
import { quickWhatsAppMessages, siteSettings } from "@/data/site";
import type { ReviewSnapshot } from "@/lib/reviews";

interface HeroModernHealthProps {
  reviewSnapshot: ReviewSnapshot;
}

export function HeroModernHealth({ reviewSnapshot }: HeroModernHealthProps) {
  return (
    <section className="relative min-h-[92svh] lg:min-h-[86vh] flex items-end lg:items-center justify-center overflow-hidden bg-[color:var(--background)] -mt-24 lg:-mt-28 pt-24 lg:pt-28 pb-28 md:pb-10">
      
      {/* 1. Cinematic Background Backdrop (Bright Mode) - True Disappearing Bottom Mask */}
      <div className="absolute inset-0 select-none" >
        
        <HeroVideo mediaClassName="absolute inset-x-0 top-0 h-[46%] sm:h-[54%] lg:h-full w-full object-cover object-[50%_20%] lg:object-[center_25%]" />

        {/* Crisp Gradient Overlays for High-Definition Clarity & Text Legibility */}
        <div className="absolute inset-x-0 top-0 h-[calc(46%+2px)] sm:h-[calc(54%+2px)] bg-gradient-to-t from-[color:var(--background)] via-[color:var(--background)]/70 via-40% to-transparent z-10 pointer-events-none lg:hidden" />
        <div className="pointer-events-none absolute inset-0 z-10 hidden bg-gradient-to-r from-[#f3f9fe] via-[#f3f9fe]/90 to-transparent xl:via-[#f3f9fe]/75 lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-40 bg-gradient-to-t from-[color:var(--background)] to-transparent lg:block" />
      </div>

      {/* 2. Main Content Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 pointer-events-none relative z-30 flex flex-col justify-end pt-36 [&_a]:pointer-events-auto sm:pt-12 lg:justify-center lg:pt-0 lg:min-h-[64vh] pb-0 md:pb-0">
        
        <div className="max-w-4xl">
          {/* Eyebrow Signal */}
          <motion.div 
            className="flex items-center gap-3 mb-2"
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ delay: 0 }}
          >
            <div className="h-[2px] w-6 shrink-0 sm:w-12 bg-[color:var(--accent-strong)]" />
            <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.12em] sm:tracking-[0.25em] text-[color:var(--accent-strong)]">
              Smile Hub Premium Dental Care
            </p>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] font-bold leading-[1.1] lg:leading-[0.95] tracking-tight text-[color:var(--ink)] mb-2 lg:mb-3 drop-shadow-sm text-balance"
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0 }}
          >
            Defining Your Perfect Smile,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[color:var(--accent-deep)] to-[#1c8fc4] font-serif italic font-light pr-2 lg:pr-4 pb-2">Precisely.</span>
          </motion.h1>

          {/* Sub-Headline */}
          <motion.h2 
            className="font-display text-base sm:text-xl lg:text-2xl font-semibold tracking-tight text-[color:var(--accent-deep)] mb-3 lg:mb-4 drop-shadow-sm text-balance"
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0 }}
          >
            Your dentist on Peradeniya Road, Kandy
          </motion.h2>

          {/* Body Text */}
          <motion.div 
            className="relative inline-block max-w-xl lg:max-w-2xl group"
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0 }}
          >
            <p className="text-sm sm:text-base lg:text-[1.05rem] leading-relaxed text-[color:var(--ink)]/85 font-medium relative text-pretty drop-shadow-sm">
              Family, cosmetic, implant and orthodontic care in a calm, modern clinic. We explain every option in plain language and give you a written estimate before treatment starts.
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:gap-4 mt-6 lg:mt-8"
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0 }}
          >
            <ActionLink 
              href="/book" 
              className="group inline-flex items-center gap-3 justify-center rounded-full bg-[color:var(--ink)] px-5 lg:px-7 py-3 lg:py-3.5 text-base font-bold text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_15px_40px_rgba(11,25,44,0.3)] active:scale-95 shadow-md border border-[color:var(--ink)] w-full sm:w-auto"
            >
              <CalendarDays className="h-5 w-5 text-[color:var(--accent-soft)]" />
              Book Consultation
            </ActionLink>

            <ActionLink 
              href={quickWhatsAppMessages.general} 
              external 
              className="group inline-flex items-center gap-3 justify-center rounded-full border border-[color:var(--line)] bg-white/70 backdrop-blur-xl px-5 lg:px-7 py-3 lg:py-3.5 text-base font-bold text-[color:var(--ink)] transition-all hover:border-[color:var(--accent-strong)] hover:bg-white active:scale-95 shadow-sm w-full sm:w-auto"
            >
              <MessageCircleMore className="h-5 w-5 text-[#25D366]" />
              Chat on WhatsApp
            </ActionLink>
          </motion.div>
        </div>

        {/* 3. Trust Signals (Light Mode) */}
        <motion.div 
          className="mt-4 lg:mt-5 lg:max-w-3xl grid grid-cols-3 gap-2 sm:gap-6 lg:gap-8 border-t border-[color:var(--line)]/80 pt-3 lg:pt-4 relative z-30"
          initial={{ y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0 }}
        >
          {/* Signal 1: Reviews */}
          <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-2 sm:gap-4 group">
            <div className="flex h-10 w-10 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-white shadow-sm border border-[color:var(--line)] transition-transform group-hover:scale-105">
              <span className="text-base sm:text-xl font-black text-[color:var(--ink)]">{reviewSnapshot.rating.toFixed(1)}</span>
            </div>
            <div>
              <div className="flex justify-center sm:justify-start gap-0.5 sm:gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 fill-current" />
                ))}
              </div>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[color:var(--muted)] mt-1">
                {reviewSnapshot.reviewCount} Google Reviews
              </p>
            </div>
          </div>

          {/* Signal 2: Availability */}
          <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-2 sm:gap-4 group">
             <div className="flex h-10 w-10 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[color:var(--surface)] shadow-sm border border-[color:var(--line)] text-[color:var(--accent-strong)] transition-transform group-hover:scale-105">
              <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-[color:var(--ink)] leading-tight">Flexible Booking</p>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[color:var(--accent-strong)] mt-0.5 sm:mt-1">
                Weekend Slots
              </p>
            </div>
          </div>

          {/* Signal 3: Registration */}
          <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-2 sm:gap-4 group">
             <div className="flex h-10 w-10 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-emerald-50 shadow-sm border border-emerald-100 text-emerald-700 transition-transform group-hover:scale-105">
              <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-[color:var(--ink)] leading-tight">Govt. approved</p>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[color:var(--muted)] mt-0.5 sm:mt-1">
                Registered {siteSettings.registrationYear}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
