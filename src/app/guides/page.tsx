import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guides, type Guide } from "@/data/guides";
import { Breadcrumbs, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { SITE_URL } from "@/data/cars";

export const metadata: Metadata = {
  title: "Car Maintenance Guides: Tire Size, Battery, Coolant",
  description: "Plain guides to the numbers behind car specs: how to read tire size, tire size comparison chart, battery group size chart, wiper sizes, coolant types and torque specs.",
  alternates: { canonical: "/guides/" },
};

/** Flagship + highest-demand guides, shown first with their search-led titles. */
const FLAGSHIP_SLUG = "how-to-read-your-tire-size";
const TARGET_SLUGS = [
  "tire-size-comparison-chart",
  "how-to-find-your-battery-group-size",
  "wiper-blade-size-mistakes",
  "what-type-of-coolant-does-my-car-need",
  "battery-group-dimensions",
  "lug-nut-torque-explained",
];

function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link
      href={`/guides/${guide.slug}/`}
      className="card-hover group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition duration-300 hover:border-primary/50 hover:shadow-[0_12px_28px_rgba(20,32,43,0.10)]"
    >
      <span className="block overflow-hidden">
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${guide.image}`} alt={guide.imageAlt} width={1280} height={720} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
      </span>
      <span className="flex flex-1 flex-col p-6">
        <h2 className="text-xl font-bold leading-snug text-ink group-hover:text-primary">{guide.title}</h2>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{guide.description}</p>
        <p className="tnum mt-4 flex items-center justify-between text-sm font-semibold text-muted">
          {guide.minutes} min read
          <ArrowRight size={18} aria-hidden className="text-primary transition group-hover:translate-x-1" />
        </p>
      </span>
    </Link>
  );
}

export default function GuidesPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Guides" }];
  const flagship = guides.find((g) => g.slug === FLAGSHIP_SLUG);
  const target = TARGET_SLUGS.map((slug) => guides.find((g) => g.slug === slug)).filter(
    (g): g is Guide => Boolean(g),
  );
  const rest = guides.filter((g) => g.slug !== FLAGSHIP_SLUG && !TARGET_SLUGS.includes(g.slug));
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">Guides</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        The spec pages give you the number. These guides explain what the number means, in
        plain language, in a few minutes each.
      </p>

      {flagship && (
        <Reveal className="mt-10">
          <Link
            href={`/guides/${flagship.slug}/`}
            className="card-hover group grid overflow-hidden rounded-lg border border-line bg-white transition duration-300 hover:border-primary/50 hover:shadow-[0_12px_28px_rgba(20,32,43,0.10)] md:grid-cols-2"
          >
            <span className="block overflow-hidden">
              <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${flagship.image}`} alt={flagship.imageAlt} width={1280} height={720} className="aspect-video h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] md:aspect-auto" />
            </span>
            <span className="flex flex-col justify-center p-6 sm:p-8">
              <span className="text-sm font-bold uppercase tracking-wide text-primary">Start here</span>
              <h2 className="mt-2 text-2xl font-extrabold leading-snug text-ink group-hover:text-primary sm:text-3xl">
                {flagship.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{flagship.description}</p>
              <p className="tnum mt-4 flex items-center gap-2 text-sm font-semibold text-muted">
                {flagship.minutes} min read
                <ArrowRight size={18} aria-hidden className="text-primary transition group-hover:translate-x-1" />
              </p>
            </span>
          </Link>
        </Reveal>
      )}

      <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-ink">Charts and size finders</h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-muted">
        The comparisons people ask for most: tire sizes side by side, battery groups,
        wiper lengths, coolant by make and torque specs.
      </p>
      <Reveal className="mt-6">
        <div className="grid gap-5 md:grid-cols-3">
          {target.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </Reveal>

      <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-ink">More guides</h2>
      <Reveal className="mt-6">
        <div className="grid gap-5 md:grid-cols-3">
          {rest.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </Reveal>
    </div>
  );
}
