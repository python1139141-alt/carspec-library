"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, ChevronDown, ArrowRight, X, Car, BookOpen, TrendingUp } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { makes, models, vehicles, makeById } from "@/data/cars";
import { searchEntries, POPULAR_SEARCHES, type SearchEntry } from "@/lib/search";
import { SpecIcon } from "@/components/spec-icon";

gsap.registerPlugin(useGSAP);

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Bold the part of a suggestion title that matches the typed words. */
function Highlighted({ title, query }: { title: string; query: string }) {
  const terms = query.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
  if (terms.length === 0) return <>{title}</>;
  const pattern = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "ig");
  const parts = title.split(pattern);
  return (
    <>
      {parts.map((part, i) =>
        terms.includes(part.toLowerCase()) ? (
          <mark key={i} className="bg-transparent font-extrabold text-primary">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function SuggestionIcon({ entry }: { entry: SearchEntry }) {
  if (entry.specSlug) return <SpecIcon slug={entry.specSlug} size={19} className="shrink-0 text-primary" />;
  if (entry.kind === "Guide") return <BookOpen size={19} strokeWidth={2} absoluteStrokeWidth aria-hidden className="shrink-0 text-primary" />;
  return <Car size={19} strokeWidth={2} absoluteStrokeWidth aria-hidden className="shrink-0 text-primary" />;
}

export function SearchBox({ large = false, autoFocus = false }: { large?: boolean; autoFocus?: boolean }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const router = useRouter();
  const results = useMemo(() => searchEntries(query, 7), [query]);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputId = large ? "hero-search" : "site-search";
  const listId = `${inputId}-suggestions`;
  const trimmed = query.trim();
  const showPopular = open && trimmed.length < 2;
  const showResults = open && trimmed.length >= 2;
  const showPanel = showPopular || showResults;

  const go = (path: string) => { setOpen(false); router.push(path); };

  // Dropdown entrance: quick fade/rise with a small stagger on the rows.
  useGSAP(
    () => {
      if (!showPanel || reduced() || !listRef.current) return;
      gsap.fromTo(
        listRef.current,
        { opacity: 0, y: -6, scale: 0.995, transformOrigin: "top center" },
        { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: "power2.out", clearProps: "transform,opacity" }
      );
      const rows = listRef.current.querySelectorAll("[data-suggestion]");
      gsap.fromTo(rows, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.025, ease: "power2.out", clearProps: "transform,opacity" });
    },
    { dependencies: [showPanel, trimmed] }
  );

  // Keep the highlighted row in view while arrowing through a long list.
  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-suggestion-index="${highlight}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [highlight]);

  const pickPopular = (text: string) => {
    setQuery(text);
    setHighlight(0);
    setOpen(true);
    inputRef.current?.focus();
  };

  return (
    <div className="relative">
      <label htmlFor={inputId} className="sr-only">
        Search by car and spec, for example Camry oil capacity
      </label>
      <Search size={20} strokeWidth={2} absoluteStrokeWidth aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        autoFocus={autoFocus}
        value={query}
        placeholder="Try “Camry oil capacity” or “F-150 battery”"
        autoComplete="off"
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-activedescendant={showResults && results[highlight] ? `${listId}-${highlight}` : undefined}
        aria-autocomplete="list"
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setHighlight(0); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && results.length > 0) {
            e.preventDefault(); setOpen(true);
            setHighlight((h) => (h + 1) % results.length);
          } else if (e.key === "ArrowUp" && results.length > 0) {
            e.preventDefault(); setOpen(true);
            setHighlight((h) => (h - 1 + results.length) % results.length);
          } else if (e.key === "Enter") {
            e.preventDefault();
            if (showResults && results[highlight]) go(results[highlight].path);
            else if (trimmed) go(`/search/?q=${encodeURIComponent(trimmed)}`);
          } else if (e.key === "Escape") {
            if (open) setOpen(false);
            else { setQuery(""); inputRef.current?.blur(); }
          }
        }}
        className={`w-full rounded-md border border-line bg-white pl-12 pr-11 text-ink placeholder:text-muted shadow-sm transition-all duration-200 focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)] focus:outline-none [&::-webkit-search-cancel-button]:hidden ${large ? "min-h-[56px] text-lg" : "min-h-[48px]"}`}
      />
      {query.length > 0 && (
        <button
          type="button"
          aria-label="Clear search"
          onMouseDown={(e) => { e.preventDefault(); setQuery(""); setHighlight(0); inputRef.current?.focus(); }}
          className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink active:scale-90"
        >
          <X size={17} strokeWidth={2} absoluteStrokeWidth aria-hidden />
        </button>
      )}
      {showPanel && (
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Search suggestions"
          className="absolute inset-x-0 top-full z-30 mt-2 max-h-[70vh] overflow-y-auto rounded-md border border-line bg-white shadow-[0_16px_40px_rgba(20,32,43,0.14)]"
        >
          {showPopular ? (
            <div className="p-2">
              <p className="flex items-center gap-1.5 px-2.5 pb-1.5 pt-2 text-xs font-bold uppercase tracking-wide text-muted">
                <TrendingUp size={14} strokeWidth={2} absoluteStrokeWidth aria-hidden /> Popular searches
              </p>
              {POPULAR_SEARCHES.map((text) => (
                <button
                  key={text}
                  type="button"
                  data-suggestion
                  onMouseDown={(e) => { e.preventDefault(); pickPopular(text); }}
                  className="flex min-h-[44px] w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left font-medium text-ink transition-colors hover:bg-primary-soft"
                >
                  <Search size={16} strokeWidth={2} absoluteStrokeWidth aria-hidden className="shrink-0 text-muted" />
                  {text}
                </button>
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="p-4">
              <p className="text-sm leading-relaxed text-muted">
                No matches for “{trimmed}”. Check the spelling, or try one of these:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR_SEARCHES.slice(0, 4).map((text) => (
                  <button
                    key={text}
                    type="button"
                    data-suggestion
                    onMouseDown={(e) => { e.preventDefault(); pickPopular(text); }}
                    className="min-h-[40px] rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary-soft active:scale-[0.97]"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            results.map((r, i) => (
              <button
                key={r.path}
                id={`${listId}-${i}`}
                type="button"
                role="option"
                aria-selected={i === highlight}
                aria-label={`${r.title} (${r.kind})`}
                data-suggestion
                data-suggestion-index={i}
                onMouseDown={(e) => { e.preventDefault(); go(r.path); }}
                onMouseEnter={() => setHighlight(i)}
                className={`flex min-h-[52px] w-full items-center gap-3 px-4 py-2.5 text-left transition-colors duration-150 ${i === highlight ? "bg-primary-soft" : "bg-white"}`}
              >
                <SuggestionIcon entry={r} />
                <span className="min-w-0 flex-1 truncate font-medium text-ink">
                  <Highlighted title={r.title} query={query} />
                </span>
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
  const buttonRef = useRef<HTMLButtonElement>(null);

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

  // Small pop when the finder becomes ready, so the eye lands on the button.
  useEffect(() => {
    if (ready && !reduced() && buttonRef.current) {
      gsap.fromTo(buttonRef.current, { scale: 0.96 }, { scale: 1, duration: 0.35, ease: "back.out(2.5)", clearProps: "transform" });
    }
  }, [ready]);

  const find = () => {
    if (!ready) return;
    const make = makeById(makeId)!;
    const model = models.find((m) => m.id === modelId)!;
    router.push(`/${make.slug}/${model.slug}/${year}/`);
  };

  const selectClass =
    "min-h-[52px] w-full appearance-none rounded-md border border-line bg-white px-3.5 pr-9 text-[15px] font-medium text-ink shadow-sm transition-all duration-200 focus:border-primary focus:shadow-[0_0_0_3px_var(--color-primary-soft)] focus:outline-none disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-60";

  const fields = [
    {
      id: "finder-make", label: "Make", value: makeId, disabled: false,
      placeholder: "Choose make",
      options: makes.map((m) => ({ value: m.id, label: m.name })),
      onChange: (v: string) => { setMakeId(v); setModelId(""); setYear(""); },
    },
    {
      id: "finder-model", label: "Model", value: modelId, disabled: !makeId,
      placeholder: makeId ? "Choose model" : "Model",
      options: modelOptions.map((m) => ({ value: m.id, label: m.name })),
      onChange: (v: string) => { setModelId(v); setYear(""); },
    },
    {
      id: "finder-year", label: "Year", value: year, disabled: !modelId,
      placeholder: modelId ? "Year" : "—",
      options: yearOptions.map((y) => ({ value: String(y), label: String(y) })),
      onChange: (v: string) => setYear(v),
    },
  ];

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-[1.15fr_1.15fr_0.65fr_auto]">
        {fields.map((field) => (
          <div key={field.id} className="group relative">
            <label htmlFor={field.id} className="mb-1.5 block text-sm font-semibold text-ink">{field.label}</label>
            <select
              id={field.id}
              value={field.value}
              disabled={field.disabled}
              aria-label={`Choose ${field.label.toLowerCase()}`}
              className={selectClass}
              onChange={(e) => field.onChange(e.target.value)}
            >
              <option value="">{field.placeholder}</option>
              {field.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown
              size={18}
              strokeWidth={2}
              absoluteStrokeWidth
              aria-hidden
              className="pointer-events-none absolute bottom-4 right-3 text-muted transition-transform duration-200 group-focus-within:rotate-180 group-focus-within:text-primary"
            />
          </div>
        ))}
        <div className="flex items-end">
          <button
            ref={buttonRef}
            type="button" onClick={find} disabled={!ready}
            aria-label={ready ? "Find specs for the selected car" : "Choose make, model and year first"}
            className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-md px-4 font-semibold text-white transition-all duration-200 active:scale-[0.96] sm:w-auto ${
              ready ? "bg-primary shadow-[0_8px_20px_rgba(11,95,165,0.28)] hover:bg-primary-dark" : "cursor-not-allowed bg-muted/50"
            }`}
          >
            Find specs <ArrowRight size={18} strokeWidth={2} absoluteStrokeWidth aria-hidden className={ready ? "transition-transform duration-200 group-hover:translate-x-0.5" : ""} />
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
          <Link key={href} href={href} className="rounded-full border border-line bg-white px-3 py-1.5 font-medium text-primary transition-all duration-200 hover:-translate-y-px hover:border-primary hover:bg-primary-soft active:scale-[0.97]">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
