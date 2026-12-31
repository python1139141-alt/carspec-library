import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { vehicles, vehicleName, vehiclePath, SITE_URL } from "@/data/cars";
import { specDefs, specBySlug, answerLine, specStatus, wiperSizesInData, batteryGroupsInData, batteryLabel } from "@/lib/specs";
import { Breadcrumbs, JsonLd, StatusBadge, breadcrumbJsonLd, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { SpecIcon, SpecIconBadge } from "@/components/spec-icon";

export function generateStaticParams() {
  return specDefs.map((s) => ({ spec: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ spec: string }> }): Promise<Metadata> {
  const { spec: slug } = await params;
  const def = specBySlug(slug);
  if (!def) return {};
  return {
    title: `${def.titleName} by Car — Every Model in the Library`,
    description: `${def.titleName} for popular cars by year and engine, with sources. ${def.hubIntro[0].slice(0, 120)}…`,
    alternates: { canonical: def.hubPath },
  };
}

export default async function SpecHubPage({ params }: { params: Promise<{ spec: string }> }) {
  const { spec: slug } = await params;
  const def = specBySlug(slug);
  if (!def) notFound();
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Specs", href: "/#specs" },
    { label: def.titleName },
  ];
  const rows = [...vehicles].sort((a, b) => vehicleName(a).localeCompare(vehicleName(b)));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <Breadcrumbs items={crumbs} />
      <div className="flex items-center gap-4">
        <SpecIconBadge slug={def.slug} size={26} className="h-14 w-14 rounded-lg" />
        <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
          {def.titleName} by car
        </h1>
      </div>
      <div className="mt-4 max-w-[72ch] space-y-4 text-lg leading-relaxed text-muted">
        {def.hubIntro.map((para, i) => <p key={i}>{para}</p>)}
      </div>

      {def.slug === "wiper-size" && (
        <Reveal className="mt-10">
          <SectionHeading title="Cars by driver wiper length" sub="Reverse lookup: pick a blade length and see every car in the library that uses it." />
          <div className="flex flex-wrap gap-2.5">
            {wiperSizesInData().map((size) => (
              <Link
                key={size}
                href={`/wiper-size/${size}/`}
                data-stagger className="press tnum inline-flex min-h-[52px] items-center rounded-md border border-line bg-white px-5 text-lg font-bold text-ink hover:border-primary hover:bg-primary-soft hover:text-primary"
              >
                {size.replace("-", " ")} driver wiper
              </Link>
            ))}
          </div>
        </Reveal>
      )}

      {def.slug === "battery-size" && (
        <Reveal className="mt-10">
          <SectionHeading title="Cars by battery group" sub="Reverse lookup: pick a group size and see every car in the library that uses it." />
          <div className="flex flex-wrap gap-2.5">
            {batteryGroupsInData().map((group) => (
              <Link
                key={group}
                href={`/battery-size/${group}/`}
                data-stagger className="press inline-flex min-h-[52px] items-center rounded-md border border-line bg-white px-5 text-lg font-bold text-ink hover:border-primary hover:bg-primary-soft hover:text-primary"
              >
                {batteryLabel(group)}
              </Link>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal className="mt-12">
        <SectionHeading title={`Popular cars — ${def.name.toLowerCase()}`} />
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="spec-table w-full min-w-[640px] text-left">
            <caption className="sr-only">{def.titleName} for every car in the library</caption>
            <thead>
              <tr className="bg-surface text-sm text-muted">
                <th scope="col" className="px-5 py-3.5 font-semibold">Car</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">{def.titleName}</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">Status</th>
                <th scope="col" className="px-5 py-3.5"><span className="sr-only">Open</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((veh) => (
                <tr key={`${veh.modelId}-${veh.year}`} className="border-t border-line transition hover:bg-surface/70">
                  <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                    <Link href={`${vehiclePath(veh)}${def.slug}/`} className="hover:text-primary hover:underline">
                      {vehicleName(veh)}
                    </Link>
                  </th>
                  <td className="tnum px-5 py-3.5 text-muted">
                    {veh.engines.map((e) => answerLine(e, def.slug)).join(" · ")}
                  </td>
                  <td className="px-5 py-3.5"><StatusBadge status={specStatus(veh, def.slug)} /></td>
                  <td className="px-5 py-3.5">
                    <Link href={`${vehiclePath(veh)}${def.slug}/`} aria-label={`${vehicleName(veh)} ${def.name}`} className="text-primary">
                      <ArrowRight size={18} aria-hidden />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <SectionHeading title="Other specs" />
        <div className="flex flex-wrap gap-2.5">
          {specDefs.filter((s) => s.slug !== def.slug).map((s) => (
            <Link
              key={s.slug}
              href={s.hubPath}
              className="inline-flex min-h-[48px] items-center rounded-full border border-line bg-white px-4 font-semibold text-ink transition hover:border-primary hover:text-primary"
            >
              {s.titleName}
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
