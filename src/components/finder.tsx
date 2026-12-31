"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, ChevronDown, ArrowRight } from "lucide-react";
import { makes, models, vehicles, makeById } from "@/data/cars";
import { searchEntries } from "@/lib/search";

export function SearchBox({ large = false, autoFocus = false }: { large?: boolean; autoFocus?: boolean }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const router = useRouter();
  const results = useMemo(() => searchEntries(query, 7), [query]);
  const inputRef = useRef<HTMLInputElement>(null);

  const go = (path: string) => { setOpen(false); router.push(path); };

  return (
    <div className="relative">
      <label htmlFor={large ? "hero-search" : "site-search"} className="sr-only">
        Search by car and spec, for example Camry oil capacity
      </label>
      <Search size={20} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
      <input
        ref={inputRef}
        id={large ? "hero-search" : "site-search"}
        type="search"
        autoFocus={autoFocus}
        value={query}
        placeholder="Try “Camry oil capacity” or “F-150 battery”"
        autoComplete="off"
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls="search-suggestions"
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setHighlight(0); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setHighlight((h) => Math.min(h + 1, results.length - 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setHighlight((h) => Math.max(h - 1, 0)); }
          if (e.key === "Enter") {
            e.preventDefault();
            if (open && results[highlight]) go(results[highlight].path);
            else if (query.trim()) go(`/search/?q=${encodeURIComponent(query.trim())}`);
          }
          if (e.key === "Escape") setOpen(false);
        }}
        className={`w-full rounded-md border border-line bg-white pl-12 pr-4 text-ink placeholder:text-muted shadow-sm transition focus:border-primary ${large ? "min-h-[56px] text-lg" : "min-h-[48px]"}`}
      />
      {open && query.trim().length >= 2 && (
        <div id="search-suggestions" role="listbox" className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-md border border-line bg-white shadow-lg">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-muted">No matches — try a model name like Camry or F-150.</p>
          ) : (
            results.map((r, i) => (
              <button
                key={r.path}
                role="option"
                aria-selected={i === highlight}
                onMouseDown={(e) => { e.preventDefault(); go(r.path); }}
                onMouseEnter={() => setHighlight(i)}
                className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left min-h-[48px] ${i === highlight ? "bg-primary-soft" : "bg-white"}`}
              >
                <span className="font-medium text-ink">{r.title}</span>
                <span className="shrink-0 rounded-full bg-surface px-2 py-0.5 text-xs font-semibold text-muted">{r.kind}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export function Finder() {
  const router = useRouter();
  const [makeId, setMakeId] = useState("");
  const [modelId, setModelId] = useState("");
  const [year, setYear] = useState("");

  const modelOptions = useMemo(
    () => (makeId ? models.filter((m) => m.makeId === makeId) : models),
    [makeId]
  );
  const yearOptions = useMemo(() => {
    const years = vehicles
      .filter((v) => !modelId || v.modelId === modelId)
      .map((v) => v.year);
    return [...new Set(years)].sort((a, b) => b - a);
  }, [modelId]);

  const ready = Boolean(makeId && modelId && year);
  const find = () => {
    if (!ready) return;
    const make = makeById(makeId)!;
    const model = models.find((m) => m.id === modelId)!;
    router.push(`/${make.slug}/${model.slug}/${year}/`);
  };

  const selectClass =
    "min-h-[52px] w-full appearance-none rounded-md border border-line bg-white px-3.5 pr-9 text-[15px] font-medium text-ink shadow-sm transition focus:border-primary disabled:opacity-60";

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-[1.15fr_1.15fr_0.65fr_auto]">
        <div className="relative">
          <label htmlFor="finder-make" className="mb-1.5 block text-sm font-semibold text-ink">Make</label>
          <select
            id="finder-make" value={makeId} className={selectClass}
            onChange={(e) => { setMakeId(e.target.value); setModelId(""); setYear(""); }}
          >
            <option value="">Choose make</option>
            {makes.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <ChevronDown size={18} aria-hidden className="pointer-events-none absolute bottom-4 right-3 text-muted" />
        </div>
        <div className="relative">
          <label htmlFor="finder-model" className="mb-1.5 block text-sm font-semibold text-ink">Model</label>
          <select
            id="finder-model" value={modelId} className={selectClass} disabled={!makeId}
            onChange={(e) => { setModelId(e.target.value); setYear(""); }}
          >
            <option value="">{makeId ? "Choose model" : "Model"}</option>
            {modelOptions.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <ChevronDown size={18} aria-hidden className="pointer-events-none absolute bottom-4 right-3 text-muted" />
        </div>
        <div className="relative">
          <label htmlFor="finder-year" className="mb-1.5 block text-sm font-semibold text-ink">Year</label>
          <select
            id="finder-year" value={year} className={selectClass} disabled={!modelId}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="">{modelId ? "Year" : "—"}</option>
            {yearOptions.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
          <ChevronDown size={18} aria-hidden className="pointer-events-none absolute bottom-4 right-3 text-muted" />
        </div>
        <div className="flex items-end">
          <button
            type="button" onClick={find} disabled={!ready}
            className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-md px-4 font-semibold text-white transition active:scale-[0.97] sm:w-auto ${
              ready ? "bg-primary hover:bg-primary-dark" : "cursor-not-allowed bg-muted/50"
            }`}
          >
            Find specs <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="font-medium text-muted">Popular:</span>
        {[
          ["2019 Camry oil capacity", "/toyota/camry/2019/oil-capacity/"],
          ["F-150 battery size", "/ford/f-150/2019/battery-size/"],
          ["Civic wiper size", "/honda/civic/2019/wiper-size/"],
          ["RAV4 tire size", "/toyota/rav4/2020/tire-size/"],
        ].map(([label, href]) => (
          <Link key={href} href={href} className="rounded-full border border-line bg-white px-3 py-1.5 font-medium text-primary transition hover:border-primary hover:bg-primary-soft">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
