"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const spaces = [
  { title: "Reception", subtitle: "A warm, calm welcome from the moment you walk in.", image: "/images/clinic-reception.webp" },
  { title: "Waiting lounge", subtitle: "Comfortable seating and soft light while you wait.", image: "/images/clinic-lounge.webp" },
  { title: "Signature wall", subtitle: "The words that greet you while you wait.", image: "/images/clinic-signature.webp" }
];

export function ClinicAtmosphereReveal() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-[color:var(--line)] bg-[color:var(--ink)] text-left shadow-2xl lg:grid-cols-[0.8fr_1.2fr] lg:rounded-[2.5rem]">
      <div className="order-2 flex flex-col justify-center gap-2 p-5 sm:p-8 lg:order-1 lg:p-12">
        <p className="mb-3 px-4 text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--accent-soft)]">Inside our clinic</p>
        {spaces.map((space, index) => (
          <button
            key={space.title}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            onMouseEnter={() => setActive(index)}
            className={cn("rounded-2xl p-4 text-left transition-colors", active === index ? "bg-white/10" : "hover:bg-white/5")}
          >
            <span className={cn("block font-display text-2xl font-bold tracking-tight lg:text-3xl", active === index ? "text-white" : "text-white/75")}>{space.title}</span>
            <span className="mt-1.5 block text-sm leading-relaxed text-white/80">{space.subtitle}</span>
          </button>
        ))}
      </div>
      <div className="relative order-1 aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[540px]">
        {spaces.map((space, index) => (
          <img
            key={space.title}
            src={space.image}
            alt={`Smile Hub ${space.title.toLowerCase()}`}
            aria-hidden={active !== index}
            loading="lazy"
            decoding="async"
            className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", active === index ? "opacity-100" : "opacity-0")}
          />
        ))}
      </div>
    </div>
  );
}
