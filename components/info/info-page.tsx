import type { ReactNode } from "react";

export function InfoPage({ eyebrow, title, intro, draft, children }: { eyebrow: string; title: string; intro: string; draft?: boolean; children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-20">
      <p className="section-kicker">{eyebrow}</p>
      <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-[color:var(--muted)]">{intro}</p>
      {draft ? (
        <p className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
          Draft. This page is waiting for review by the clinic and a legal adviser. Items in [brackets] still need to be confirmed.
        </p>
      ) : null}
      <div className="mt-10 space-y-6">{children}</div>
    </div>
  );
}

export function Card({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="surface-card scroll-mt-32 space-y-3">
      <h2 className="font-display text-xl font-bold sm:text-2xl">{title}</h2>
      <div className="space-y-3 text-base leading-relaxed text-[color:var(--ink)]/85">{children}</div>
    </section>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-1.5 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}
