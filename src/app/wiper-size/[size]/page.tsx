import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { vehicles, vehicleName, vehiclePath, SITE_URL } from "@/data/cars";
import { wiperSizesInData, specStatus } from "@/lib/specs";
import { Breadcrumbs, JsonLd, StatusBadge, breadcrumbJsonLd } from "@/components/ui";

export function generateStaticParams() {
  return wiperSizesInData().map((size) => ({ size }));
}

export async function generateMetadata({ params }: { params: Promise<{ size: string }> }): Promise<Metadata> {
  const { size } = await params;
  const inches = size.replace("-inch", "");
  return {
    title: `Cars That Use a ${inches}-Inch Driver Wiper Blade`,
    description: `Every car in the library with a ${inches}-inch driver-side wiper blade, with passenger and rear sizes, by year and engine.`,
    alternates: { canonical: `/wiper-size/${size}/` },
  };
}

export default async function WiperReversePage({ params }: { params: Promise<{ size: string }> }) {
  const { size } = await params;
  if (!wiperSizesInData().includes(size)) notFound();
  const inches = size.replace("-inch", "");
  const matches = vehicles
    .map((veh) => ({
      veh,
      engines: veh.engines.filter((e) => e.specs.wiperDriver.value.startsWith(`${inches} in`)),
    }))
    .filter((x) => x.engines.length > 0)
    .sort((a, b) => vehicleName(a.veh).localeCompare(vehicleName(b.veh)));
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Wiper size", href: "/specs/wiper-size/" },
    { label: `${inches}-inch driver wiper` },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
        Cars that use a {inches}-inch driver wiper
      </h1>
      <p className="mt-3 max-w-[72ch] text-lg leading-relaxed text-muted">
        Generated from the library&apos;s spec data: every car below takes a {inches}-inch
        ({Math.round(Number(inches) * 25.4)} mm) blade on the driver side. Passenger and rear
        sizes differ by car, so check the row for yours before ordering a pair.
      </p>
      <div className="mt-8 overflow-x-auto rounded-lg border border-line">
        <table className="spec-table w-full min-w-[640px] text-left">
          <caption className="sr-only">Cars with a {inches}-inch driver wiper blade</caption>
          <thead>
            <tr className="bg-surface text-sm text-muted">
              <th scope="col" className="px-5 py-3.5 font-semibold">Car</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Driver</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Passenger</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Rear</th>
              <th scope="col" className="px-5 py-3.5 font-semibold">Status</th>
              <th scope="col" className="px-5 py-3.5"><span className="sr-only">Open</span></th>
            </tr>
          </thead>
          <tbody>
            {matches.map(({ veh, engines }) => (
              <tr key={`${veh.modelId}-${veh.year}`} className="border-t border-line transition hover:bg-surface/70">
                <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                  <Link href={`${vehiclePath(veh)}wiper-size/`} className="hover:text-primary hover:underline">
                    {vehicleName(veh)}
                  </Link>
                </th>
                <td className="tnum px-5 py-3.5">{engines[0].specs.wiperDriver.value}</td>
                <td className="tnum px-5 py-3.5 text-muted">{engines[0].specs.wiperPassenger.value}</td>
                <td className="tnum px-5 py-3.5 text-muted">{engines[0].specs.wiperRear.value}</td>
                <td className="px-5 py-3.5"><StatusBadge status={specStatus(veh, "wiper-size")} /></td>
                <td className="px-5 py-3.5">
                  <Link href={`${vehiclePath(veh)}wiper-size/`} aria-label={`${vehicleName(veh)} wiper size`} className="text-primary">
                    <ArrowRight size={18} aria-hidden />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-muted">
        Other lengths:{" "}
        {wiperSizesInData().filter((s) => s !== size).map((s, i) => (
          <span key={s}>
            {i > 0 && " · "}
            <Link href={`/wiper-size/${s}/`} className="tnum font-semibold text-primary hover:underline">
              {s.replace("-", " ")}
            </Link>
          </span>
        ))}
      </p>
    </div>
  );
}
