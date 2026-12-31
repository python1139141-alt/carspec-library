"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Hero entrance: one timeline, under 1.2s, transform/opacity only. */
export function HeroAnim({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reduced()) return;
      gsap.fromTo(
        "[data-hero]",
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: "power3.out", stagger: 0.09 }
      );
    },
    { scope: ref }
  );
  return <div ref={ref}>{children}</div>;
}

/** Scroll reveal wrapper. Content is visible without JS: GSAP sets the
 *  starting state, CSS never hides it. */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reduced() || !ref.current) return;
      gsap.fromTo(
        ref.current,
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        }
      );
    },
    { scope: ref }
  );
  return <div ref={ref} className={className}>{children}</div>;
}

export interface TabData {
  id: string;
  label: string;
  sub: string;
  rows: { label: string; value: string; note?: string; status: string }[];
}

/** Engine selector tabs with sliding indicator and cross-fading values. */
export function EngineTabs({ tabs, caption }: { tabs: TabData[]; caption: string }) {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setActive(i);
    if (!reduced() && panelRef.current) {
      gsap.fromTo(panelRef.current, { opacity: 0.25, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  const tab = tabs[active];
  return (
    <div>
      {tabs.length > 1 && (
        <div role="tablist" aria-label="Choose engine" onKeyDown={onKey} className="relative mb-0 flex gap-2 overflow-x-auto">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              role="tab"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={`min-h-[48px] shrink-0 rounded-t-md border border-b-0 px-4 py-2.5 text-left transition active:scale-[0.98] ${
                i === active
                  ? "border-line bg-white font-semibold text-ink shadow-[inset_0_3px_0_0_var(--color-accent)]"
                  : "border-transparent bg-surface font-medium text-muted hover:text-ink"
              }`}
            >
              {t.label}
              <span className="block text-xs font-normal text-muted">{t.sub}</span>
            </button>
          ))}
        </div>
      )}
      <div ref={panelRef} role="tabpanel" className="overflow-x-auto rounded-md rounded-tl-none border border-line bg-white">
        <table className="spec-table w-full min-w-[320px] text-left">
          <caption className="sr-only">{caption} — {tab.label}</caption>
          <tbody>
            {tab.rows.map((row) => (
              <tr key={row.label} className="border-b border-line last:border-0">
                <th scope="row" className="w-[42%] bg-surface px-4 py-3.5 align-top font-semibold text-ink sm:px-5">
                  {row.label}
                </th>
                <td className="px-4 py-3.5 align-top sm:px-5">
                  <span className={`tnum font-semibold ${row.value === "Not verified yet" ? "text-muted" : "text-ink"}`}>
                    {row.value}
                  </span>
                  {row.status === "dummy" && (
                    <span className="ml-2 rounded-full bg-surface-strong px-2 py-0.5 text-[11px] font-semibold text-muted">Sample data</span>
                  )}
                  {row.note && <span className="mt-1 block text-sm font-normal leading-relaxed text-muted">{row.note}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line rounded-md border border-line bg-white">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink transition hover:bg-surface"
              >
                {item.q}
                <ChevronDown size={20} aria-hidden className={`shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 leading-relaxed text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
