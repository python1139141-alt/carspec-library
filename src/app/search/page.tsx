"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, SearchX } from "lucide-react";
import { SearchBox } from "@/components/finder";
import { searchEntries } from "@/lib/search";
import { Breadcrumbs } from "@/components/ui";

function SearchInner() {
  const [query, setQuery] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q") ?? "";
    setQuery(q);
  }, []);
  const results = useMemo(() => searchEntries(query, 30), [query]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
        Search the library
      </h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        Type a car and a spec — “Camry oil”, “F-150 battery”, “Civic wiper” — and pick the page.
      </p>
      <div className="mt-7 max-w-2xl">
        <SearchBox large autoFocus />
      </div>

      {query.trim().length >= 2 && (
        <section aria-label="Search results" className="mt-10 max-w-3xl">
          <h2 className="text-xl font-bold text-ink">
            {results.length > 0 ? `Results for “${query}”` : "No matches"}
          </h2>
          {results.length === 0 ? (
            <div className="mt-4 rounded-lg border border-line bg-surface p-6">
              <SearchX size={28} aria-hidden className="text-primary" />
              <p className="mt-3 leading-relaxed text-muted">
                No matches — try a model name like Camry or F-150, or browse by{" "}
                <Link href="/#makes" className="font-semibold text-primary hover:underline">make</Link>{" "}
                or{" "}
                <Link href="/#specs" className="font-semibold text-primary hover:underline">spec</Link>.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Camry oil capacity", "F-150 battery", "Civic wiper size", "RAV4 tire size"].map((s) => (
                  <Link
                    key={s}
                    href={`/search/?q=${encodeURIComponent(s)}`}
                    className="rounded-full border border-line bg-white px-3.5 py-2 text-sm font-semibold text-primary transition hover:border-primary"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {results.map((r) => (
                <li key={r.path}>
                  <Link href={r.path} className="group flex min-h-[56px] items-center justify-between gap-3 py-3">
                    <span className="font-semibold text-ink group-hover:text-primary">{r.title}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-muted">{r.kind}</span>
                      <ArrowRight size={18} aria-hidden className="text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchInner />
    </Suspense>
  );
}
