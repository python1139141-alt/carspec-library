"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Hero entrance: one short timeline, transform/opacity only.
 * Content is never hidden in CSS, so it stays visible if JS fails;
 * clearProps removes inline styles when the entrance finishes.
 */
export function HeroAnim({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reduced()) return;
      gsap.fromTo(
        "[data-hero]",
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.09,
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: ref }
  );
  return <div ref={ref}>{children}</div>;
}

/**
 * Scroll reveal (once). If the section contains [data-stagger] children
 * (cards, list rows, chips) they cascade in; otherwise the whole block
 * rises as one. Transform/opacity only, no layout shift, and nothing is
 * hidden without JS because GSAP — not CSS — sets the starting state.
 */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reduced() || !ref.current) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-stagger]", ref.current).slice(0, 16);
      const targets = items.length > 1 ? items : [ref.current];
      gsap.fromTo(
        targets,
        { y: 26, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.65, ease: "power3.out",
          stagger: items.length > 1 ? 0.07 : 0,
          clearProps: "transform,opacity",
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

/**
 * Engine selector tabs: an amber indicator bar slides to the active tab
 * (GSAP, measured from the real tab positions) and the value panel
 * cross-fades. Keyboard: left/right arrows move between tabs.
 */
export function EngineTabs({ tabs, caption }: { tabs: TabData[]; caption: string }) {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const firstRender = useRef(true);

  const placeIndicator = (animate: boolean) => {
    const tab = tabRefs.current[active];
    const bar = indicatorRef.current;
    if (!tab || !bar) return;
    const vars = { x: tab.offsetLeft, y: tab.offsetTop, width: tab.offsetWidth };
    if (animate && !reduced()) {
      gsap.to(bar, { ...vars, duration: 0.38, ease: "power3.out" });
    } else {
      gsap.set(bar, vars);
    }
  };

  useLayoutEffect(() => {
    placeIndicator(!firstRender.current);
    firstRender.current = false;
    const onResize = () => placeIndicator(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, tabs.length]);

  const select = (i: number) => {
    if (i === active) return;
    setActive(i);
    if (!reduced() && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.2, y: 8 },
        { opacity: 1, y: 0, duration: 0.38, ease: "power2.out", clearProps: "transform,opacity" }
      );
      const rows = panelRef.current.querySelectorAll("tbody tr");
      gsap.fromTo(rows, { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.03, ease: "power2.out", clearProps: "transform,opacity" });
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
        <div ref={listRef} role="tablist" aria-label="Choose engine" onKeyDown={onKey} className="relative mb-0 flex flex-wrap gap-2">
          <span
            ref={indicatorRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 h-[3px] rounded-full bg-accent"
            style={{ width: 0 }}
          />
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              role="tab"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={`min-h-[48px] max-w-full rounded-t-md border border-b-0 px-4 py-2.5 text-left transition-colors duration-200 active:scale-[0.98] ${
                i === active
                  ? "border-line bg-white font-semibold text-ink"
                  : "border-transparent bg-surface font-medium text-muted hover:bg-surface-strong hover:text-ink"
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
              <tr key={row.label} className="border-b border-line transition-colors last:border-0 hover:bg-surface/60">
                <th scope="row" className="w-[42%] bg-surface px-4 py-3.5 align-top font-semibold text-ink sm:px-5">
                  {row.label}
                </th>
                <td className="px-4 py-3.5 align-top sm:px-5">
                  <span className={`tnum font-semibold ${row.value === "Not verified yet" ? "text-muted" : "text-ink"}`}>
                    {row.value}
                  </span>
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
  const bodyRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    setOpen(next);
    if (next !== null && !reduced()) {
      // Fade/slide the answer in while the row height eases open.
      requestAnimationFrame(() => {
        const el = bodyRefs.current[next];
        if (el) gsap.fromTo(el, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.35, delay: 0.05, ease: "power2.out", clearProps: "transform,opacity" });
      });
    }
  };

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
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                onClick={() => toggle(i)}
                className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink transition-colors hover:bg-surface active:bg-primary-soft"
              >
                {item.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ${isOpen ? "bg-primary text-white" : "bg-surface text-primary"}`}>
                  <ChevronDown size={18} strokeWidth={2} absoluteStrokeWidth aria-hidden className={`transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""}`} />
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-button-${i}`}
              className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p ref={(el) => { bodyRefs.current[i] = el; }} className="px-5 pb-5 leading-relaxed text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
