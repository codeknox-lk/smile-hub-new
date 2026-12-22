import type { Metadata } from "next";
import { SiteSearch } from "@/components/site-search";
import { searchIndex } from "@/lib/search-index";
import { ActionLink } from "@/components/action-link";

export const metadata: Metadata = {
  title: "Page not found | Smile Hub",
  robots: { index: false }
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="section-kicker">Page not found</p>
      <h1 className="font-display text-5xl text-[color:var(--ink)]">
        We can’t find that page.
      </h1>
      <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
        It may have moved, or the link may be out of date. These links will get you back on track.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ActionLink href="/" className="button-primary">
          Go home
        </ActionLink>
        <ActionLink href="/book" className="button-secondary">
          Book a consultation
        </ActionLink>
      </div>
      <div className="w-full max-w-xl"><SiteSearch entries={searchIndex} /></div>
    </section>
  );
}

