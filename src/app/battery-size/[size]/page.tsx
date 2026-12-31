import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { vehicles, vehicleName, vehiclePath, SITE_URL } from "@/data/cars";
import { batteryGroupsInData, batteryGroupsOf, batteryLabel, specStatus } from "@/lib/specs";
import { Breadcrumbs, JsonLd, StatusBadge, breadcrumbJsonLd } from "@/components/ui";

export function generateStaticParams() {
  return batteryGroupsInData().map((size) => ({ size }));
}

export async function generateMetadata({ params }: { params: Promise<{ size: string }> }): Promise<Metadata> {
  const { size } = await params;
  return {
    title: `Cars That Use a ${batteryLabel(size)} Battery`,
    description: `Every car in the library that takes a ${batteryLabel(size)} battery, by year and engine, with sources.`,
    alternates: { canonical: `/battery-size/${size}/` },
  };
}

export default async function BatteryReversePage({ params }: { params: Promise<{ size: string }> }) {
  const { size } = await params;
  if (!batteryGroupsInData().includes(size)) notFound();
  const label = batteryLabel(size);
  const matches = vehicles
    .map((veh) => ({
      veh,
      engines: veh.engines.filter((e) => batteryGroupsOf(e.specs.batteryGroup.value).includes(size)),
    }))
    .filter((x) => x.engines.length > 0)
    .sort((a, b) => vehicleName(a.veh).localeCompare(vehicleName(b.veh)));
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Battery size", href: "/specs/battery-size/" },
    { label: `${label} battery` },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
        Cars that use a {label} battery
      </h1>
      <p className="mt-3 max-w-[72ch] text-lg leading-relaxed text-muted">
        Generated from the library&apos;s spec data. Group size fixes the case dimensions and
        terminal layout; within the group, match or exceed the original cold-cranking amps, and
        fit an AGM or EFB battery if the car has stop-start.
      </p>
      <div className="mt-8 overflow-x-auto rounded-lg border border-line">
        <table className="spec-table w-full min-w-[560px] text-left">
          <caption className="sr-only">Cars with a {label} battery</caption>
          <thead>
            <tr className="bg-surface text-sm text-muted">
              <th scope="col" className="px-5 py-3.5 font-semibold">Car</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Engine</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Battery group</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Status</th>
              <th scope="col" className="px-5 py-3.5"><span className="sr-only">Open</span></th>
            </tr>
          </thead>
          <tbody>
            {matches.map(({ veh, engines }) => (
              <tr key={`${veh.modelId}-${veh.year}`} className="border-t border-line transition hover:bg-surface/70">
                <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                  <Link href={`${vehiclePath(veh)}battery-size/`} className="hover:text-primary hover:underline">
                    {vehicleName(veh)}
                  </Link>
                </th>
                <td className="px-5 py-3.5 text-muted">{engines.map((e) => e.name).join(" · ")}</td>
                <td className="tnum px-5 py-3.5 font-semibold">{engines[0].specs.batteryGroup.value}</td>
                <td className="px-5 py-3.5"><StatusBadge status={specStatus(veh, "battery-size")} /></td>
                <td className="px-5 py-3.5">
                  <Link href={`${vehiclePath(veh)}battery-size/`} aria-label={`${vehicleName(veh)} battery size`} className="text-primary">
                    <ArrowRight size={18} aria-hidden />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-muted">
        Other group sizes:{" "}
        {batteryGroupsInData().filter((s) => s !== size).map((s, i) => (
          <span key={s}>
            {i > 0 && " · "}
            <Link href={`/battery-size/${s}/`} className="font-semibold text-primary hover:underline">
              {batteryLabel(s)}
            </Link>
          </span>
        ))}
      </p>
    </div>
  );
}
