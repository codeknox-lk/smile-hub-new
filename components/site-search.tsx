"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import type { SearchEntry } from "@/lib/search-index";

export function SiteSearch({ entries }: { entries: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  const results = words.length
    ? entries
        .map((e) => ({ e, score: words.reduce((n, w) => n + (e.title.toLowerCase().includes(w) ? 3 : e.text.toLowerCase().includes(w) ? 1 : 0), 0) }))
        .filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, 6).map((r) => r.e)
    : [];

  return (
    <div role="search">
      <label className="flex items-center gap-3 rounded-full border border-[color:var(--line)] bg-white px-5 shadow-sm focus-within:border-[color:var(--accent-strong)]">
        <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-[color:var(--accent-strong)]" />
        <span className="sr-only">Search this website</span>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search: braces, price, bleeding" className="min-h-14 w-full min-w-0 bg-transparent text-[color:var(--ink)] outline-none" />
      </label>
      <p className="sr-only" role="status">{words.length ? `${results.length} results` : ""}</p>
      {words.length ? (
        <ul className="mt-3 overflow-hidden rounded-[1.5rem] border border-[color:var(--line)] bg-white text-left">
          {results.map((r) => (
            <li key={r.kind + r.title} className="border-b border-[color:var(--line)] last:border-0">
              <Link href={r.href} className="flex min-h-14 items-center justify-between gap-4 px-5 py-3 font-semibold hover:bg-[#f3f9fe]">{r.title}<span className="shrink-0 text-xs font-medium text-[color:var(--muted)]">{r.kind}</span></Link>
            </li>
          ))}
          {!results.length ? <li className="px-5 py-4">Nothing found. <Link href="/contact" className="font-bold underline">Contact us</Link> and we will help.</li> : null}
        </ul>
      ) : null}
    </div>
  );
}
