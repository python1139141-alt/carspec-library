import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Flag, ClipboardCheck, CalendarCheck2, BookOpenCheck } from "lucide-react";
import {
  vehicles, modelBySlug, modelById, makeById, vehicleOf, vehicleName,
  vehiclePath, vehiclesOfModel, SITE_URL,
} from "@/data/cars";
import {
  specDefs, specBySlug, specRows, specStatus, specSource, answerLine,
  explanation, faqs, SpecSlug,
} from "@/lib/specs";
import { Breadcrumbs, CarImage, JsonLd, StatusBadge, breadcrumbJsonLd, SectionHeading } from "@/components/ui";
import { EngineTabs, Faq, Reveal, TabData } from "@/components/interactive";

export function generateStaticParams() {
  return vehicles.flatMap((veh) => {
    const model = modelById(veh.modelId)!;
    const make = makeById(model.makeId)!;
    return specDefs.map((spec) => ({
      make: make.slug, model: model.slug, year: String(veh.year), spec: spec.slug,
    }));
  });
}

async function resolve(params: Promise<{ make: string; model: string; year: string; spec: string }>) {
  const { make: makeSlug, model: modelSlug, year, spec: specSlug } = await params;
  const model = modelBySlug(makeSlug, modelSlug);
  const def = specBySlug(specSlug);
  if (!model || !def) return null;
  const veh = vehicleOf(model.id, Number(year));
  if (!veh) return null;
  return { model, veh, def, make: makeById(model.makeId)! };
}

export async function generateMetadata({ params }: { params: Promise<{ make: string; model: string; year: string; spec: string }> }): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const name = vehicleName(r.veh);
  const answers = r.veh.engines.map((e) => answerLine(e, r.def.slug)).join(" · ");
  return {
    title: `${name} ${r.def.titleName} — ${answers}`,
    description: `${name} ${r.def.name}: ${answers}. By engine, with source and last-checked date.`,
    alternates: { canonical: `${vehiclePath(r.veh)}${r.def.slug}/` },
    openGraph: {
      title: `${name} ${r.def.titleName}`,
      description: answers,
    },
  };
}

export default async function SpecPage({ params }: { params: Promise<{ make: string; model: string; year: string; spec: string }> }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { model, veh, def, make } = r;
  const name = vehicleName(veh);
  const status = specStatus(veh, def.slug);
  const source = specSource(veh, def.slug);
  const faqItems = faqs(veh, def.slug);
  const otherYears = vehiclesOfModel(model.id).filter((v) => v.year !== veh.year);
  const rivals = model.rivals
    .map((id) => modelById(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m))
    .map((rival) => {
      const rivalYears = vehiclesOfModel(rival.id);
      const sameYear = rivalYears.find((v) => v.year === veh.year) ?? rivalYears[0];
      return { rival, veh: sameYear };
    })
    .filter((x) => x.veh);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: make.name, href: `/make/${make.slug}/` },
    { label: model.name, href: `/${make.slug}/${model.slug}/` },
    { label: String(veh.year), href: vehiclePath(veh) },
    { label: def.titleName },
  ];
  const tabs: TabData[] = veh.engines.map((engine) => ({
    id: engine.id,
    label: engine.name,
    sub: engine.trims,
    rows: specRows(engine, def.slug).map((row) => ({
      label: row.label, value: row.record.value, note: row.record.note, status: row.record.status,
    })),
  }));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <Breadcrumbs items={crumbs} />
      <h1 className="max-w-3xl text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
        {name} {def.titleName}
      </h1>

      {/* Signature answer box */}
      <section
        aria-label="Direct answer"
        className="mt-6 rounded-lg border-2 border-primary/25 bg-surface p-5 shadow-[0_10px_28px_rgba(20,32,43,0.07)] sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold uppercase tracking-wide text-primary">Direct answer</p>
          <StatusBadge status={status} />
        </div>
        <ul className="mt-3 space-y-2">
          {veh.engines.map((engine) => (
            <li key={engine.id} className="tnum text-[24px] font-extrabold leading-snug tracking-tight text-ink sm:text-[32px]">
              {answerLine(engine, def.slug)}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4 text-sm text-muted">
          <p className="inline-flex items-center gap-1.5">
            <BookOpenCheck size={16} aria-hidden className="text-primary" />
            Source:{" "}
            <span className="font-semibold text-ink">
              {status === "verified" ? source.source : status === "dummy" ? "Sample data — not checked yet" : "Not verified yet"}
            </span>
          </p>
          <p className="inline-flex items-center gap-1.5">
            <CalendarCheck2 size={16} aria-hidden className="text-primary" />
            Last checked: <span className="tnum font-semibold text-ink">{source.lastChecked}</span>
          </p>
          <Link
            href={`/contact/?page=${encodeURIComponent(`${vehiclePath(veh)}${def.slug}/`)}`}
            className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
          >
            <Flag size={16} aria-hidden /> Report a mistake
          </Link>
        </div>
      </section>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h2 className="mb-3 text-xl font-bold text-ink">
            {def.titleName} by engine
          </h2>
          <EngineTabs tabs={tabs} caption={`${name} ${def.name}`} />

          <div className="mt-10 space-y-4 leading-[1.75] text-ink/90">
            {explanation(veh, def.slug).map((para, i) => (
              <p key={i} className="max-w-[72ch]">{para}</p>
            ))}
          </div>

          <section aria-label="Double-check on your car" className="mt-10 rounded-lg border border-line bg-surface p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
              <ClipboardCheck size={22} aria-hidden className="text-primary" />
              Double-check on your own car
            </h2>
            <p className="mt-2 max-w-[72ch] leading-relaxed text-muted">{def.doubleCheck}</p>
          </section>

          <section aria-label="Source" className="mt-6 rounded-lg border border-line bg-white p-6">
            <h2 className="text-lg font-bold text-ink">Source</h2>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="font-semibold text-muted">Source</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {status === "verified" ? source.source : status === "dummy" ? "Sample data" : "Not verified yet"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-muted">Last checked</dt>
                <dd className="tnum mt-0.5 font-semibold text-ink">{source.lastChecked}</dd>
              </div>
              <div>
                <dt className="font-semibold text-muted">Status</dt>
                <dd className="mt-0.5"><StatusBadge status={status} /></dd>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {status === "verified"
                ? "Checked against the source above. Manuals are revised between printings, so if your copy differs, your manual wins — and please tell us."
                : status === "dummy"
                  ? "This entry is sample data used to build the library layout. It has not been checked against a manual and must not be used to service a real car."
                  : "This figure has not been checked against the owner's manual yet, so the page shows “Not verified yet” instead of guessing."}
            </p>
          </section>
        </div>

        <aside className="space-y-8">
          <div className="group overflow-hidden rounded-lg border border-line">
            <CarImage model={model} label={name} />
          </div>

          <nav aria-label="Related specs" className="rounded-lg border border-line bg-white p-5">
            <h2 className="font-bold text-ink">More {name} specs</h2>
            <ul className="mt-3 divide-y divide-line">
              {specDefs.filter((s) => s.slug !== def.slug).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`${vehiclePath(veh)}${s.slug}/`}
                    className="group flex min-h-[48px] items-center justify-between gap-3 py-2 font-medium text-ink transition hover:text-primary"
                  >
                    {s.titleName}
                    <ArrowRight size={17} aria-hidden className="text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href={vehiclePath(veh)} className="group flex min-h-[48px] items-center justify-between gap-3 py-2 font-semibold text-primary">
                  Full {veh.year} {model.name} spec sheet
                  <ArrowRight size={17} aria-hidden className="transition group-hover:translate-x-1" />
                </Link>
              </li>
            </ul>
          </nav>

          {otherYears.length > 0 && (
            <nav aria-label="Other years" className="rounded-lg border border-line bg-white p-5">
              <h2 className="font-bold text-ink">{def.titleName} for other years</h2>
              <ul className="mt-3 space-y-1">
                {otherYears.map((v) => (
                  <li key={v.year}>
                    <Link href={`${vehiclePath(v)}${def.slug}/`} className="tnum inline-block py-1.5 font-medium text-primary hover:underline">
                      {v.year} {make.name} {model.name} {def.name.toLowerCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {rivals.length > 0 && (
            <nav aria-label="Rival models" className="rounded-lg border border-line bg-white p-5">
              <h2 className="font-bold text-ink">Compare rival models</h2>
              <ul className="mt-3 space-y-1">
                {rivals.map(({ rival, veh: rivalVeh }) => (
                  <li key={rival.id}>
                    <Link href={`${vehiclePath(rivalVeh)}${def.slug}/`} className="inline-block py-1.5 font-medium text-primary hover:underline">
                      {vehicleName(rivalVeh)} {def.name.toLowerCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <p className="text-sm leading-relaxed text-muted">
            Looking at {def.name.toLowerCase()} across many cars?{" "}
            <Link href={def.hubPath} className="font-semibold text-primary hover:underline">
              Browse the {def.name.toLowerCase()} hub
            </Link>
            .
          </p>
        </aside>
      </div>

      <Reveal className="mt-14 max-w-3xl">
        <SectionHeading title={`${name} ${def.name} — questions`} />
        <Faq items={faqItems} />
      </Reveal>
    </div>
  );
}
