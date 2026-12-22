"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Sparkles, ArrowRight, ShieldCheck, MessageCircle, HeartPulse, Smile, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";
import { ActionLink } from "@/components/action-link";
import { PRICING_CATEGORIES, PRICING_ITEMS, PRICING_FAQS, PricingItem } from "@/data/pricing";
import { siteSettings } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";
import { FaqAccordion } from "@/components/faq-accordion";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  all: <Sparkles className="h-4 w-4 shrink-0" />,
  preventive: <ShieldCheck className="h-4 w-4 shrink-0" />,
  restorative: <HeartPulse className="h-4 w-4 shrink-0" />,
  cosmetic: <Sparkles className="h-4 w-4 shrink-0" />,
  orthodontics: <Smile className="h-4 w-4 shrink-0" />,
  consultation: <Cpu className="h-4 w-4 shrink-0" />,
};

export function PricingTable() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const items = PRICING_ITEMS;


  const filteredItems = activeCategory === "all"
    ? items
    : items.filter((item) => item.category === activeCategory);

  return (
    <div className="w-full space-y-16">
      {/* Category Filter Pills Bar - Clean Luxury Segmented Pills */}
      <div className="flex justify-center w-full px-4">
        <div className="bg-white/80 backdrop-blur-xl p-2 rounded-2xl sm:rounded-full border border-slate-200/80 shadow-xl inline-flex flex-wrap gap-2 justify-center max-w-5xl mx-auto">
          {PRICING_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer select-none whitespace-nowrap shrink-0",
                  isActive
                    ? "bg-[color:var(--accent-strong)] text-white shadow-lg shadow-[color:var(--accent-strong)]/25 scale-[1.03]"
                    : "bg-slate-50/80 text-[color:var(--muted)] hover:text-[color:var(--ink)] hover:bg-slate-100/90 border border-slate-200"
                )}
              >
                <span className={cn("transition-colors", isActive ? "text-white" : "text-[color:var(--accent-strong)]")}>
                  {CATEGORY_ICONS[cat.id] || <Sparkles className="h-4 w-4 shrink-0" />}
                </span>
                <span className="font-bold">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <motion.div
        layout
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto items-stretch"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{
                duration: 0.4,
                delay: index * 0.04,
                ease: [0.215, 0.61, 0.355, 1],
              }}
              className="h-full flex flex-col"
            >
              <PricingCard
                item={item}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* 100% Fee Guarantee Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto rounded-[2.5rem] bg-[color:var(--ink)] text-white border border-white/10 p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center space-y-5"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle,rgba(88,204,244,0.15)_0%,transparent_70%)] blur-3xl pointer-events-none" />
        <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[color:var(--accent-light)] border border-white/10 backdrop-blur-md shadow-sm">
          <ShieldCheck className="h-4 w-4 text-[color:var(--accent-light)]" />
          <span>Clear, written fees</span>
        </div>
        <h3 className="relative z-10 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          You see the cost before we start.
        </h3>
        <p className="relative z-10 text-base text-white/80 font-medium max-w-2xl mx-auto leading-relaxed">
          Before any procedure begins, you receive an itemised treatment plan in writing, so you can decide in your own time.
        </p>
      </motion.div>

      {/* Pricing FAQs Accordion */}
      <div className="max-w-3xl mx-auto pt-4">
        <div className="text-center mb-10">
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-[color:var(--ink)]">
            Frequently Asked <span className="font-serif italic font-light text-[color:var(--accent-strong)]">Questions</span>
          </h3>
          <p className="mt-2 text-base text-[color:var(--muted)] font-medium">Clear answers regarding payment options and estimates.</p>
        </div>
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[color:var(--line)] shadow-lg">
          <FaqAccordion items={PRICING_FAQS} theme="light" />
        </div>
      </div>
    </div>
  );
}

function PricingCard({
  item,
}: {
  item: PricingItem;
}) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="group relative rounded-[2.5rem] bg-white p-3.5 sm:p-4 border border-slate-200/80 shadow-[0_15px_45px_rgba(15,42,74,0.06)] hover:shadow-[0_25px_60px_rgba(15,42,74,0.14)] transition-all duration-500 flex flex-col justify-between h-full"
    >
      {/* 1. Inner Image Container with Ultra-Rounded Squircle Corners */}
      <div className="relative h-52 w-full overflow-hidden rounded-[2.2rem] bg-slate-100 shrink-0">
        <img
          src={item.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-20 gap-2">
          <span className="inline-flex items-center rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wide whitespace-nowrap text-[color:var(--ink)] shadow-sm">
            {item.categoryLabel}
          </span>
          {item.popular && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--accent-strong)] text-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider shadow-md border border-white/20">
              <Sparkles className="h-3 w-3 text-sky-200" />
              <span>Popular</span>
            </span>
          )}
        </div>
      </div>

      {/* 2. Card Body Content (Matching Reference Title, Subtitle, Price Tag, & Pill Actions) */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="font-display text-2xl font-bold text-[color:var(--ink)] tracking-tight">
            {item.name}
          </h3>
          <p className="text-xs sm:text-sm font-medium text-[color:var(--muted)] mt-1.5 leading-relaxed">
            {item.description}
          </p>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold text-[color:var(--muted)]">Starting from</p>
            <p className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
              <strong className="whitespace-nowrap font-display text-2xl font-extrabold text-[color:var(--ink)]">{item.startingPrice}</strong>
              {item.period ? <span className="text-sm font-medium text-[color:var(--muted)]">{item.period}</span> : null}
            </p>
          </div>

          {/* Highlights List */}
          <div className="mt-4 space-y-2">
            {item.inclusions.map((inc, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-medium text-[color:var(--ink)]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[color:var(--accent-strong)] shrink-0" />
                <span className="leading-snug">{inc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Bottom Action Bar (Matching Reference Pill CTA + Circle Drawer Button) */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2.5">
          <ActionLink
            href={buildWhatsAppUrl(siteSettings.whatsappNumber, `Hello Smile Hub, I would like to ask about ${item.name} (from ${item.startingPrice}).`)}
            external
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-4 text-xs sm:text-sm font-bold bg-[color:var(--ink)] hover:bg-[color:var(--accent-strong)] text-white shadow-md hover:shadow-xl transition-all duration-300 group/btn"
          >
            <MessageCircle className="h-4 w-4 text-[#25d366]" />
            <span>Ask on WhatsApp</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
          </ActionLink>
        </div>
      </div>
    </motion.article>
  );
}
