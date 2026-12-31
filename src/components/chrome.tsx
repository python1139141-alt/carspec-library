"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Home, Car, ClipboardList, Search, BookOpen } from "lucide-react";
import { Logo } from "@/components/logo";
import { makes, SITE_NAME } from "@/data/cars";
import { specDefs } from "@/lib/specs";

const nav = [
  { label: "Makes", href: "/#makes" },
  { label: "Specs", href: "/#specs" },
  { label: "Guides", href: "/guides/" },
  { label: "About", href: "/about/" },
];

export function Header() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const isActive = (href: string) =>
    href === "/guides/" ? pathname.startsWith("/guides") :
    href === "/about/" ? pathname.startsWith("/about") : false;
  return (
    <header className={`sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-[0_6px_20px_rgba(20,32,43,0.08)]" : ""}`}>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-6 px-4 sm:px-6">
        <Link href="/" aria-label="CarSpec Library — home" className="flex min-h-[44px] items-center transition-transform duration-200 active:scale-[0.97]">
          <Logo size={38} />
        </Link>
        <nav aria-label="Main" className="ml-2 hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`group relative rounded-md px-3 py-2.5 font-medium transition-colors hover:text-primary ${
                isActive(item.href) ? "text-primary" : "text-ink"
              }`}
            >
              {item.label}
              <span
                aria-hidden
                className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-300 ease-out ${
                  isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/how-we-verify/"
            className="hidden min-h-[44px] items-center rounded-md px-3 font-medium text-muted transition hover:text-primary lg:inline-flex"
          >
            How we verify
          </Link>
          <Link
            href="/search/"
            aria-label="Search specs"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-line px-3.5 font-medium text-ink transition hover:border-primary hover:text-primary active:scale-[0.97]"
          >
            <Search size={18} aria-hidden />
            <span className="hidden sm:inline">Search</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const pathname = usePathname() ?? "/";
  const specSlugs = specDefs.map((s) => `/${s.slug}/`);
  const onSpecPage = pathname.startsWith("/specs") || specSlugs.some((slug) => pathname.includes(slug));
  const onMakePage =
    pathname.startsWith("/make/") ||
    (!onSpecPage && pathname !== "/" && !pathname.startsWith("/search") &&
      !pathname.startsWith("/guides") && !pathname.startsWith("/about") &&
      !pathname.startsWith("/contact") && !pathname.startsWith("/privacy") &&
      !pathname.startsWith("/disclaimer") && !pathname.startsWith("/how-we-verify") &&
      !pathname.startsWith("/battery-size") && !pathname.startsWith("/wiper-size"));
  const items = [
    { label: "Home", href: "/", icon: Home, active: pathname === "/" },
    { label: "Makes", href: "/#makes", icon: Car, active: onMakePage },
    { label: "Search", href: "/search/", icon: Search, active: pathname.startsWith("/search") },
    { label: "Specs", href: "/#specs", icon: ClipboardList, active: onSpecPage },
    { label: "Guides", href: "/guides/", icon: BookOpen, active: pathname.startsWith("/guides") },
  ];
  const activeIndex = Math.max(0, items.findIndex((i) => i.active));
  const hasActive = items.some((i) => i.active);
  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/97 shadow-[0_-6px_24px_rgba(20,32,43,0.08)] backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="relative grid grid-cols-5">
        {/* Sliding active indicator: a soft pill that glides between tabs. */}
        <li
          aria-hidden
          className="pointer-events-none absolute inset-y-1.5 left-0 w-1/5 px-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(${activeIndex * 100}%)`, opacity: hasActive ? 1 : 0 }}
        >
          <span className="block h-full rounded-full bg-primary-soft" />
        </li>
        {items.map((item) => (
          <li key={item.label} className="relative">
            <Link
              href={item.href}
              aria-label={item.label}
              aria-current={item.active ? "page" : undefined}
              className={`flex min-h-[60px] flex-col items-center justify-center gap-1 text-[11px] leading-none transition-colors duration-200 active:scale-[0.94] ${
                item.active ? "font-bold text-primary" : "font-semibold text-muted"
              }`}
            >
              <item.icon
                size={22}
                strokeWidth={2}
                absoluteStrokeWidth
                aria-hidden
                className={`transition-transform duration-200 ${item.active ? "-translate-y-px scale-110" : ""}`}
              />
              {item.label}
              <span
                aria-hidden
                className={`h-1 w-1 rounded-full bg-accent transition-all duration-200 ${
                  item.active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                }`}
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface pb-24 md:pb-0">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo size={38} />
            <p className="mt-3 max-w-sm leading-relaxed text-muted">
              Exact maintenance specs for your car — oil, tires, wipers, battery and more —
              each with its source and the date it was last checked.
            </p>
          </div>
          <nav aria-label="Makes">
            <h2 className="mb-3 font-bold text-ink">Makes</h2>
            <ul className="space-y-1">
              {makes.map((m) => (
                <li key={m.id}>
                  <Link href={`/make/${m.slug}/`} className="inline-block py-1 text-muted transition-all duration-200 hover:translate-x-0.5 hover:text-primary">
                    {m.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Specs">
            <h2 className="mb-3 font-bold text-ink">Specs</h2>
            <ul className="space-y-1">
              {specDefs.map((s) => (
                <li key={s.slug}>
                  <Link href={s.hubPath} className="inline-block py-1 text-muted transition-all duration-200 hover:translate-x-0.5 hover:text-primary">
                    {s.titleName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Site">
            <h2 className="mb-3 font-bold text-ink">Site</h2>
            <ul className="space-y-1">
              {[
                ["Guides", "/guides/"],
                ["About", "/about/"],
                ["How we verify", "/how-we-verify/"],
                ["Contact", "/contact/"],
                ["Privacy policy", "/privacy-policy/"],
                ["Disclaimer", "/disclaimer/"],
                ["Search", "/search/"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1 text-muted transition-all duration-200 hover:translate-x-0.5 hover:text-primary">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-muted">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Specs are for reference — always confirm
            against your owner&apos;s manual. Not affiliated with any car manufacturer; brand and
            model names belong to their owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
