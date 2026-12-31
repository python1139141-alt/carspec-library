import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SearchBox } from "@/components/finder";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20">
      <p className="tnum text-sm font-bold uppercase tracking-wide text-primary">404</p>
      <h1 className="mt-2 max-w-2xl text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
        That page is not in the library
      </h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        The car or spec you asked for may not be added yet, or the link may be mistyped.
        Search below, or start from one of the popular pages.
      </p>
      <div className="mt-7 max-w-2xl">
        <SearchBox large />
      </div>
      <nav aria-label="Popular pages" className="mt-10 max-w-2xl">
        <h2 className="font-bold text-ink">Popular right now</h2>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {[
            ["2019 Toyota Camry oil capacity", "/toyota/camry/2019/oil-capacity/"],
            ["2019 Toyota Camry — all specs", "/toyota/camry/2019/"],
            ["Oil capacity by car", "/specs/oil-capacity/"],
            ["Wiper size by car", "/specs/wiper-size/"],
            ["Guides", "/guides/"],
          ].map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="group flex min-h-[52px] items-center justify-between gap-3 py-2.5 font-semibold text-ink hover:text-primary">
                {label}
                <ArrowRight size={18} aria-hidden className="text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
