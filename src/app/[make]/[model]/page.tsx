import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  makes, models, modelBySlug, makeById, vehiclesOfModel, vehiclePath, vehicleStatus, SITE_URL,
} from "@/data/cars";
import { specsByTargetPriority, specLinkText, isElectricNoOil } from "@/lib/specs";
import { Breadcrumbs, CarImage, JsonLd, PhotoCredit, StatusBadge, breadcrumbJsonLd, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/interactive";

export function generateStaticParams() {
  return models.map((m) => ({ make: makeById(m.makeId)!.slug, model: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ make: string; model: string }> }): Promise<Metadata> {
  const { make: makeSlug, model: modelSlug } = await params;
  const model = modelBySlug(makeSlug, modelSlug);
  if (!model) return {};
  const make = makeById(model.makeId)!;
  const electric = vehiclesOfModel(model.id).every((v) => isElectricNoOil(v));
  return {
    title: electric
      ? `${make.name} ${model.name} Specs by Year — Tire Size, Battery & Torque`
      : `${make.name} ${model.name} Specs by Year — Oil Type & Tire Size`,
    description: electric
      ? `${make.name} ${model.name} specs by year: tire size and pressure, wiper blade size, low-voltage battery, coolant and lug nut torque specs, with sources. No engine oil — it is electric.`
      : `${make.name} ${model.name} specs by year and engine: oil type and capacity, tire size and pressure, wiper blade size, battery group size, coolant type and lug nut torque, with sources.`,
    alternates: { canonical: `/${make.slug}/${model.slug}/` },
  };
}

export default async function ModelPage({ params }: { params: Promise<{ make: string; model: string }> }) {
  const { make: makeSlug, model: modelSlug } = await params;
  const model = modelBySlug(makeSlug, modelSlug);
  if (!model) notFound();
  const make = makeById(model.makeId)!;
  const years = vehiclesOfModel(model.id);
  const latest = years[0];
  const crumbs = [
    { label: "Home", href: "/" },
    { label: make.name, href: `/make/${make.slug}/` },
    { label: model.name },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <Breadcrumbs items={crumbs} />
      <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
            {make.name} {model.name} specs by year
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{model.blurb}</p>
          <dl className="mt-6 grid max-w-lg grid-cols-2 gap-4 text-sm">
            <div className="rounded-md bg-surface p-4">
              <dt className="font-semibold text-muted">Generation</dt>
              <dd className="mt-1 font-bold text-ink">{model.generation}</dd>
            </div>
            <div className="rounded-md bg-surface p-4">
              <dt className="font-semibold text-muted">Body type</dt>
              <dd className="mt-1 font-bold text-ink">{model.bodyType}</dd>
            </div>
          </dl>
          <h2 className="mt-8 text-xl font-bold text-ink">Choose your year</h2>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {years.map((veh) => (
              <Link
                key={veh.year}
                href={vehiclePath(veh)}
                className="tnum inline-flex min-h-[52px] items-center gap-2 rounded-md border border-line bg-white px-5 text-lg font-bold text-ink transition hover:border-primary hover:text-primary active:scale-[0.97]"
              >
                {veh.year}
                <StatusBadge status={vehicleStatus(veh)} />
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="group overflow-hidden rounded-lg border border-line">
            <CarImage model={model} />
          </div>
          <PhotoCredit model={model} />
        </div>
      </div>

      <Reveal className="mt-14">
        <SectionHeading
          title={`Quick spec links — ${latest.year} ${make.name} ${model.name}`}
          sub="Oil type, tire size and pressure first — jump straight to the answer for the newest year in the library. Other years are on each spec page."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {specsByTargetPriority().map((spec) => (
            <Link
              key={spec.slug}
              href={`${vehiclePath(latest)}${spec.slug}/`}
              className="group flex min-h-[56px] items-center justify-between gap-3 rounded-md border border-line bg-white px-4 py-3 font-semibold text-ink transition hover:border-primary/50 hover:text-primary"
            >
              {specLinkText(latest, spec.slug)}
              <ArrowRight size={18} aria-hidden className="shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-14">
        <SectionHeading
          title="Charts & guides"
          sub={`Comparing the ${model.name} with other cars, or checking a figure before you buy parts?`}
        />
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {[
            { href: "/specs/battery-size/", text: "the full battery group size chart" },
            { href: "/specs/wiper-size/", text: "our wiper blade size chart" },
            { href: "/specs/lug-nut-torque/", text: "lug nut torque specs for other models" },
            { href: "/guides/how-to-read-your-tire-size/", text: "how to read your tire size, explained" },
            { href: "/specs/tire-size/", text: "the tire size hub for every model" },
          ].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-primary hover:underline">
                {link.text} <ArrowRight size={16} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-14">
        <SectionHeading title="All years in the library" />
        <ul className="divide-y divide-line border-y border-line">
          {years.map((veh) => (
            <li key={veh.year}>
              <Link href={vehiclePath(veh)} className="group flex min-h-[60px] flex-wrap items-center justify-between gap-3 py-3">
                <span className="font-semibold text-ink group-hover:text-primary">
                  {veh.year} {make.name} {model.name}
                  <span className="ml-3 font-normal text-muted">
                    {veh.engines.map((e) => e.name).join(" · ")}
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <StatusBadge status={vehicleStatus(veh)} />
                  <ArrowRight size={18} aria-hidden className="text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
