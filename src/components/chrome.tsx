"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gauge, Home, Car, Wrench, Search, BookOpen } from "lucide-react";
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
  const isActive = (href: string) =>
    href === "/guides/" ? pathname.startsWith("/guides") :
    href === "/about/" ? pathname.startsWith("/about") : false;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="flex min-h-[44px] items-center gap-2.5 font-extrabold tracking-tight text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-white">
            <Gauge size={20} strokeWidth={2.2} aria-hidden />
          </span>
          <span className="text-lg leading-none">
            CarSpec<span className="text-primary"> Library</span>
          </span>
        </Link>
        <nav aria-label="Main" className="ml-2 hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-md px-3 py-2.5 font-medium transition hover:bg-surface hover:text-primary ${
                isActive(item.href) ? "text-primary" : "text-ink"
              }`}
            >
              {item.label}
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
  const items = [
    { label: "Home", href: "/", icon: Home, active: pathname === "/" },
    { label: "Makes", href: "/#makes", icon: Car, active: pathname.startsWith("/make") },
    { label: "Specs", href: "/#specs", icon: Wrench, active: pathname.startsWith("/specs") },
    { label: "Search", href: "/search/", icon: Search, active: pathname.startsWith("/search") },
    { label: "Guides", href: "/guides/", icon: BookOpen, active: pathname.startsWith("/guides") },
  ];
  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-5">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-xs font-semibold transition active:scale-[0.97] ${
                item.active ? "text-primary" : "text-muted"
              }`}
            >
              <item.icon size={21} strokeWidth={item.active ? 2.4 : 2} aria-hidden />
              {item.label}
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
            <p className="flex items-center gap-2.5 font-extrabold tracking-tight text-ink">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-white">
                <Gauge size={20} strokeWidth={2.2} aria-hidden />
              </span>
              CarSpec<span className="-ml-2 text-primary">Library</span>
            </p>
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
                  <Link href={`/make/${m.slug}/`} className="inline-block py-1 text-muted transition hover:text-primary">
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
                  <Link href={s.hubPath} className="inline-block py-1 text-muted transition hover:text-primary">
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
                  <Link href={href} className="inline-block py-1 text-muted transition hover:text-primary">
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
