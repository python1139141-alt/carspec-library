import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck, FileSearch, CalendarCheck2, ArrowRight, BookOpen,
} from "lucide-react";
import { SpecIconBadge } from "@/components/spec-icon";
import { makes, models, vehicles, makeById, vehiclesOfModel, vehicleName, vehiclePath, vehicleStatus } from "@/data/cars";
import { specsByTargetPriority, specLabel, specHubAnchor, targetHubLinks } from "@/lib/specs";
import { guides } from "@/data/guides";
import { Finder, SearchBox } from "@/components/finder";
import { HeroAnim, Reveal } from "@/components/interactive";
import { CarImage, SectionHeading, StatusBadge } from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: "CarSpec Library — Oil Type, Tire Size & Pressure by Car" },
  description:
    "Oil type and capacity, tire size and pressure, wiper blade size, battery group size and lug nut torque specs for your exact year, make and model — sourced from owner manuals.",
  alternates: { canonical: "/" },
};

const popularIds = ["f-150", "rav4", "camry", "civic", "cr-v", "silverado"];

export default function HomePage() {
  const popular = popularIds.map((id) => models.find((m) => m.id === id)!);
  const recent = [...vehicles]
    .sort((a, b) => (vehicleStatus(b) === "verified" ? 1 : 0) - (vehicleStatus(a) === "verified" ? 1 : 0) || b.year - a.year)
    .slice(0, 6);

  return (
    <>
      {/* Hero: search-first */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1200px] px-4 pb-14 pt-10 sm:px-6 sm:pt-16">
          <HeroAnim>
            <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_1fr]">
              <div>
                <p data-hero className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-semibold text-primary">
                  <ShieldCheck size={16} strokeWidth={2} absoluteStrokeWidth aria-hidden /> Sourced from owner manuals
                </p>
                <h1 data-hero className="max-w-xl text-[40px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-[56px]">
                  Find your car&apos;s exact maintenance specs
                </h1>
                <p data-hero className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
                  Oil type and capacity, tire size and pressure, wiper blade size, battery
                  group size and more for your exact year, make and model — every number with
                  its source and the date it was last checked.
                </p>
                <div data-hero className="mt-7 rounded-lg border border-line bg-white p-4 shadow-[0_10px_30px_rgba(20,32,43,0.07)] sm:p-5">
                  <Finder />
                  <div className="mt-5 border-t border-line pt-5">
                    <SearchBox large />
                  </div>
                </div>
              </div>

              {/* Answer-box motif: shows what a spec page gives you */}
              <div data-hero className="hidden lg:block" aria-hidden>
                <div className="rotate-1 rounded-lg border border-line bg-white p-6 shadow-[0_18px_40px_rgba(20,32,43,0.10)]">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold uppercase tracking-wide text-muted">Direct answer</p>
                    <StatusBadge status="verified" />
                  </div>
                  <p className="mt-2 font-bold text-ink">2019 Toyota Camry Oil Type &amp; Capacity</p>
                  <p className="tnum mt-4 text-[32px] font-extrabold leading-tight tracking-tight text-ink">
                    2.5L: 4.8 qt <span className="text-xl font-bold text-muted">of 0W-16</span>
                  </p>
                  <p className="tnum mt-1 text-[32px] font-extrabold leading-tight tracking-tight text-ink">
                    V6: 5.7 qt <span className="text-xl font-bold text-muted">of 0W-20</span>
                  </p>
                  <div className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-muted">
                    <p className="flex justify-between"><span>With filter</span><span className="tnum font-semibold text-ink">4.8 qt (4.5 L)</span></p>
                    <p className="flex justify-between"><span>Without filter</span><span className="tnum font-semibold text-ink">4.4 qt (4.2 L)</span></p>
                    <p className="flex justify-between"><span>Source</span><span className="font-semibold text-ink">Toyota Owner&apos;s Manual</span></p>
                  </div>
                </div>
                <p className="mt-4 pr-2 text-right text-sm text-muted">
                  Every spec page opens like this — answer first, essay after.
                </p>
              </div>
            </div>
          </HeroAnim>
        </div>
      </section>

      {/* TARGET hubs: the charts/guides owners search for most */}
      <section className="mx-auto max-w-[1200px] px-4 pt-14 sm:px-6">
        <Reveal>
          <SectionHeading
            title="Most-looked-up charts & guides"
            sub="Battery and wiper sizes, torque figures and tire numbers — the lookups owners make before buying parts."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {targetHubLinks.map((link) => (
              <Link
                key={link.href}
                data-stagger
                href={link.href}
                className="card-hover group rounded-md border border-line bg-white px-5 py-4 hover:border-primary/50"
              >
                <span className="flex items-center justify-between gap-3 font-bold text-ink group-hover:text-primary">
                  {link.anchor}
                  <ArrowRight size={18} aria-hidden className="shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{link.blurb}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Popular models */}
      <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <Reveal>
          <SectionHeading
            title="Popular models"
            sub="The cars owners look up most. Pick yours, then your year, and every spec is on one page."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((model, i) => {
              const make = makeById(model.makeId)!;
              const years = vehiclesOfModel(model.id);
              return (
                <Link
                  key={model.id}
                  data-stagger
                  href={`/${make.slug}/${model.slug}/`}
                  className={`card-hover group overflow-hidden rounded-lg border border-line bg-white hover:border-primary/50 ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
                >
                  <CarImage model={model} />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-ink group-hover:text-primary">
                        {make.name} {model.name}
                      </h3>
                      <ArrowRight size={20} aria-hidden className="mt-1 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
                    </div>
                    <p className="mt-1 text-sm text-muted">{model.bodyType} · {model.yearsLabel}</p>
                    <p className="tnum mt-3 text-sm font-semibold text-ink">
                      {years.length} model years · {years.reduce((n, v) => n + v.engines.length, 0)} engines · 8 spec pages each
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Browse by spec */}
      <section id="specs" className="border-y border-line bg-surface">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
          <Reveal>
            <SectionHeading
              title="Browse by spec"
              sub="Oil type, tire size and pressure first. Know what you need but not where it lives? Start from the spec and find your car."
            />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {specsByTargetPriority().map((spec) => {
                return (
                  <Link
                    key={spec.slug}
                    data-stagger
                    href={spec.hubPath}
                    className="card-hover group flex min-h-[76px] items-center gap-4 rounded-md border border-line bg-white px-5 py-4 hover:border-primary/50"
                  >
                    <SpecIconBadge slug={spec.slug} />
                    <span>
                      <span className="block font-bold text-ink group-hover:text-primary">{specLabel(spec.slug)}</span>
                      <span className="block text-sm capitalize text-muted">{specHubAnchor(spec.slug)}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Browse by make */}
      <section id="makes" className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <Reveal>
          <SectionHeading title="Browse by make" sub="Every make in the library, with the models and years covered so far." />
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {makes.map((make) => {
              const makeModels = models.filter((m) => m.makeId === make.id);
              return (
                <Link key={make.id} data-stagger href={`/make/${make.slug}/`} className="group bg-white p-5 transition-colors duration-200 hover:bg-primary-soft/60 active:bg-primary-soft">
                  <span className="flex items-center justify-between">
                    <span className="text-lg font-bold text-ink group-hover:text-primary">{make.name}</span>
                    <ArrowRight size={18} aria-hidden className="text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {makeModels.map((m) => m.name).join(" · ")}
                  </span>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* How we verify */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-[32px] sm:leading-tight">
                  How we verify
                </h2>
                <p className="mt-3 leading-relaxed text-muted">
                  Specs copied from forums and parts catalogues are how wrong numbers spread.
                  Ours come from owner manuals and official maker sources, and each page shows
                  where its numbers came from.
                </p>
                <Link href="/how-we-verify/" className="press mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-md bg-primary px-5 font-semibold text-white shadow-[0_8px_20px_rgba(11,95,165,0.25)] hover:bg-primary-dark">
                  Read the verification process <ArrowRight size={18} aria-hidden />
                </Link>
              </div>
              <ul className="grid gap-4 sm:grid-cols-3">
                {[
                  { icon: FileSearch, title: "Manual first", text: "Figures are taken from the owner's manual or official maker data for that exact year and engine." },
                  { icon: CalendarCheck2, title: "Source and date", text: "Every spec group names its source and the date it was last checked, right under the table." },
                  { icon: ShieldCheck, title: "No guessing", text: "Every number is checked against the owner's manual or official maker data. Anything the manual does not state says “Not verified yet” — never a guess dressed up as fact." },
                ].map((item) => (
                  <li key={item.title} data-stagger className="card-hover rounded-md border border-line bg-white p-5">
                    <item.icon size={24} strokeWidth={2} absoluteStrokeWidth aria-hidden className="text-primary" />
                    <h3 className="mt-3 font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Recently checked + guides */}
      <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading title="Recently checked" sub="Latest pages added or re-verified in the library." />
              <ul className="divide-y divide-line border-y border-line">
                {recent.map((veh) => (
                  <li key={`${veh.modelId}-${veh.year}`} data-stagger>
                    <Link href={vehiclePath(veh)} className="group flex min-h-[56px] items-center justify-between gap-3 px-2 py-3 transition-colors hover:bg-surface">
                      <span className="font-semibold text-ink group-hover:text-primary">{vehicleName(veh)}</span>
                      <span className="flex items-center gap-3">
                        <StatusBadge status={vehicleStatus(veh)} />
                        <ArrowRight size={18} aria-hidden className="text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading title="Guides" sub="Short, plain explanations of the numbers behind the specs." href="/guides/" linkLabel="All guides" />
              <ul className="space-y-3">
                {guides.map((guide) => (
                  <li key={guide.slug} data-stagger>
                    <Link href={`/guides/${guide.slug}/`} className="card-hover group flex gap-4 rounded-md border border-line bg-white p-5 hover:border-primary/50">
                      <BookOpen size={22} strokeWidth={2} absoluteStrokeWidth aria-hidden className="mt-0.5 shrink-0 text-primary" />
                      <span>
                        <span className="block font-bold text-ink group-hover:text-primary">{guide.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">{guide.description}</span>
                        <span className="tnum mt-2 block text-xs font-semibold uppercase tracking-wide text-muted">{guide.minutes} min read</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
