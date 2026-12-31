import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Flag } from "lucide-react";
import {
  vehicles, modelBySlug, modelById, makeById, vehicleOf, vehicleName, vehiclePath,
  vehiclesOfModel, SITE_URL,
} from "@/data/cars";
import { specDefs, specRows, specStatus, specSource, SpecSlug } from "@/lib/specs";
import { Breadcrumbs, CarImage, JsonLd, StatusBadge, breadcrumbJsonLd, SectionHeading } from "@/components/ui";
import { EngineTabs, Reveal, TabData } from "@/components/interactive";

export function generateStaticParams() {
  return vehicles.map((veh) => {
    const model = modelById(veh.modelId)!;
    const make = makeById(model.makeId)!;
    return { make: make.slug, model: model.slug, year: String(veh.year) };
  });
}

async function resolve(params: Promise<{ make: string; model: string; year: string }>) {
  const { make: makeSlug, model: modelSlug, year } = await params;
  const model = modelBySlug(makeSlug, modelSlug);
  if (!model) return null;
  const veh = vehicleOf(model.id, Number(year));
  if (!veh) return null;
  return { model, veh, make: makeById(model.makeId)! };
}

export async function generateMetadata({ params }: { params: Promise<{ make: string; model: string; year: string }> }): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const name = vehicleName(r.veh);
  return {
    title: `${name} Specs — Oil, Tires, Wipers, Battery & More`,
    description: `Full maintenance spec sheet for the ${name}: oil type and capacity, tire size and pressure, wiper sizes, battery group, bulbs, filters, coolant and lug nut torque, by engine, with sources.`,
    alternates: { canonical: vehiclePath(r.veh) },
    openGraph: { title: `${name} Specs`, description: `Every maintenance spec for the ${name}, by engine, with sources.` },
  };
}

const groups: { title: string; spec: SpecSlug }[] = [
  { title: "Engine oil", spec: "oil-capacity" },
  { title: "Tires", spec: "tire-size" },
  { title: "Wipers", spec: "wiper-size" },
  { title: "Battery", spec: "battery-size" },
  { title: "Bulbs", spec: "bulb-type" },
  { title: "Filters", spec: "filters" },
  { title: "Fluids", spec: "coolant" },
  { title: "Wheel torque", spec: "lug-nut-torque" },
];

export default async function VehiclePage({ params }: { params: Promise<{ make: string; model: string; year: string }> }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { model, veh, make } = r;
  const name = vehicleName(veh);
  const otherYears = vehiclesOfModel(model.id).filter((v) => v.year !== veh.year);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: make.name, href: `/make/${make.slug}/` },
    { label: model.name, href: `/${make.slug}/${model.slug}/` },
    { label: String(veh.year) },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <Breadcrumbs items={crumbs} />
      <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
            {name} specs
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
            The full maintenance spec sheet for the {name}, split by engine where the figures
            differ. Each group links to its own page with the direct answer at the top.
          </p>
          <p className="mt-4 flex flex-wrap gap-2">
            {veh.engines.map((e) => (
              <span key={e.id} className="rounded-full bg-primary-soft px-3 py-1.5 text-sm font-semibold text-primary-dark">
                {e.name} · {e.trims}
              </span>
            ))}
          </p>
          {otherYears.length > 0 && (
            <p className="mt-5 text-muted">
              Other years:{" "}
              {otherYears.map((v, i) => (
                <span key={v.year}>
                  {i > 0 && " · "}
                  <Link href={vehiclePath(v)} className="tnum font-semibold text-primary hover:underline">
                    {v.year} {model.name}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </div>
        <div className="group overflow-hidden rounded-lg border border-line">
          <CarImage model={model} label={name} />
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {groups.map((group) => {
          const def = specDefs.find((s) => s.slug === group.spec)!;
          const status = specStatus(veh, group.spec);
          const source = specSource(veh, group.spec);
          const tabs: TabData[] = veh.engines.map((engine) => ({
            id: engine.id,
            label: engine.name,
            sub: engine.trims,
            rows: specRows(engine, group.spec).map((row) => ({
              label: row.label, value: row.record.value, note: row.record.note, status: row.record.status,
            })),
          }));
          return (
            <Reveal key={group.spec}>
              <section aria-labelledby={`group-${group.spec}`}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 id={`group-${group.spec}`} className="text-xl font-bold text-ink">{group.title}</h2>
                  <StatusBadge status={status} />
                </div>
                <EngineTabs tabs={tabs} caption={`${name} ${def.name}`} />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
                  <p>
                    {status === "verified"
                      ? <>Source: <span className="font-semibold text-ink">{source.source}</span> · Last checked {source.lastChecked}</>
                      : status === "dummy"
                        ? "Sample data for layout — not checked against a manual yet."
                        : "Not verified against the manual yet."}
                  </p>
                  <Link
                    href={`${vehiclePath(veh)}${group.spec}/`}
                    className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    {def.titleName} page <ArrowRight size={16} aria-hidden />
                  </Link>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-14 rounded-lg border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-bold text-ink">Spot a mistake?</h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted">
          Specs are checked against owner manuals, but manuals have revisions and trims vary.
          If a figure here disagrees with your manual, tell us the page and the manual figure
          and we will re-check it.
        </p>
        <Link
          href={`/contact/?page=${encodeURIComponent(vehiclePath(veh))}`}
          className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-md border border-line bg-white px-5 font-semibold text-primary transition hover:border-primary active:scale-[0.97]"
        >
          <Flag size={18} aria-hidden /> Report a mistake
        </Link>
      </div>
    </div>
  );
}
