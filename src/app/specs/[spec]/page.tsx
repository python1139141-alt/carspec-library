import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { vehicles, vehicleName, vehiclePath, SITE_URL } from "@/data/cars";
import { specDefs, specBySlug, answerLine, specStatus, type SpecSlug } from "@/lib/specs";
import { Breadcrumbs, JsonLd, StatusBadge, breadcrumbJsonLd, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/interactive";
import { SpecIconBadge } from "@/components/spec-icon";
import {
  BatteryGroupChart, WiperSizeChart, LugTorqueChart, TireNumbersMeaning,
  CoolantSections, HubFaqSection, hubFaqs,
} from "@/components/hub-charts";

/**
 * TARGET hub configuration (Sir's rule, Semrush 2026-12-31: only good
 * ranked keywords, volume ≥390 & KD <30, lead every title/H1/meta).
 * Slugs without an entry keep the generic hub treatment.
 */
interface HubConfig {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Answer-first intro paragraphs; falls back to def.hubIntro. */
  intro?: string[];
  /** Cross-links to related TARGET hubs/guides, TARGET anchor text. */
  related: { href: string; anchor: string }[];
}

const HUBS: Partial<Record<SpecSlug, HubConfig>> = {
  "battery-size": {
    metaTitle: "Battery Group Size Chart — Dimensions & Cars by Group",
    metaDescription:
      "Battery group size chart with BCI dimensions in inches and mm for Groups 24F, 35, 47 (H5), 48 (H6), 49, 51, 51R, 94R and H4 — plus which cars use each group, verified by year.",
    h1: "Battery group size chart",
    intro: [
      "A battery group size is the standard code for a car battery's case dimensions and terminal layout. This chart lists every group used by cars in the library — 24F, 35, 47 (H5), 48 (H6), 49 (H8), 51, 51R, 94R (H7) and H4 — with its length × width × height in inches and millimetres, which side the positive post sits on, and the cars that use it.",
      "Match the group first: a battery one group out may not fit the tray, may sit too tall for the bonnet to close, or may put the positive terminal where your cable cannot reach. Then choose cold-cranking amps at least equal to the original — and an AGM or EFB battery if your car has stop-start.",
    ],
    related: [
      { href: "/guides/how-to-find-your-battery-group-size/", anchor: "How to find your battery group size" },
      { href: "/specs/wiper-size/", anchor: "Wiper blade size chart" },
      { href: "/specs/lug-nut-torque/", anchor: "Lug nut torque specs chart" },
      { href: "/specs/coolant/", anchor: "Coolant type by car" },
    ],
  },
  "wiper-size": {
    metaTitle: "Wiper Blade Size Chart & Finder — Blade Sizes by Car",
    metaDescription:
      "Wiper blade size chart by car: driver, passenger and rear blade lengths for popular models, verified by year — plus a finder by driver blade length. What size wiper blades do you need? Start here.",
    h1: "Wiper blade size chart",
    intro: [
      "What size wiper blades do you need? The driver and passenger lengths specified for your exact car — they are usually different sizes, so a matched pair is wrong for most cars. The chart below gives the latest verified year for every model in the library (a few are still being verified and are marked as such); open your car for every year, or use the finder to see which cars take a given driver blade length.",
      "Too long a blade hits the windscreen frame or the other blade; too short leaves an unwiped band right where you look. Length is only half the fit — the connector on the wiper arm (pinch-tab, push-button or hook) must match too.",
    ],
    related: [
      { href: "/guides/wiper-blade-size-mistakes/", anchor: "Wiper blade sizing mistakes to avoid" },
      { href: "/specs/battery-size/", anchor: "Battery group size chart" },
      { href: "/specs/tire-size/", anchor: "Tire size by car & tire size numbers meaning" },
      { href: "/specs/filters/", anchor: "Air & cabin filters by car" },
    ],
  },
  "lug-nut-torque": {
    metaTitle: "Lug Nut Torque Specs Chart — Wheel Torque by Car",
    metaDescription:
      "Lug nut torque specs chart: verified wheel-nut torque for popular cars and trucks by model and year — from about 76 lb-ft on sedans to 150 lb-ft on the Ford F-150. Use a calibrated torque wrench.",
    h1: "Lug nut torque specs chart",
    intro: [
      "Lug nut torque is how tight your wheel nuts must be, and it is set per model: roughly 76–83 lb-ft on the sedans and crossovers in this library, 100–154 lb-ft on larger SUVs and trucks — 150 lb-ft on the Ford F-150 alone. The chart below lists the verified figure for every model; open your car for your exact year before you pick up a wrench.",
      "Too loose and the wheel can work itself free; too tight and you can stretch studs, warp brake discs, or make the nuts impossible to remove at the roadside. The figure only counts with a calibrated torque wrench, clean dry threads, and a star pattern tightened in stages.",
    ],
    related: [
      { href: "/guides/lug-nut-torque-explained/", anchor: "Lug nut torque explained" },
      { href: "/specs/tire-size/", anchor: "Tire size by car & tire size numbers meaning" },
      { href: "/guides/tire-pressure-door-jamb-vs-sidewall/", anchor: "Tire pressure: door jamb vs sidewall" },
      { href: "/specs/battery-size/", anchor: "Battery group size chart" },
    ],
  },
  "tire-size": {
    metaTitle: "Tire Size by Car — Tire Size Numbers Meaning",
    metaDescription:
      "Tire size by car for popular models, verified by year and trim, plus what the tire size numbers mean: 215/55R17 broken down — width, aspect ratio, radial, wheel diameter, load and speed rating.",
    h1: "Tire size by car & tire size numbers meaning",
    intro: [
      "Most models were sold with two or three wheel sizes depending on trim, so there is rarely one single tire size for a car. Find your model in the table below for its verified factory sizes, and confirm against the size printed on your tire sidewall and the sticker in the driver's door jamb.",
      "New to the code itself? 215/55R17 means 215 mm wide, a sidewall 55% as tall as the width, radial construction, on a 17-inch wheel. The breakdown below explains every number, and our guide on how to read your tire size covers load index, speed rating and the DOT date code.",
    ],
    related: [
      { href: "/guides/how-to-read-your-tire-size/", anchor: "How to read your tire size" },
      { href: "/guides/tire-pressure-door-jamb-vs-sidewall/", anchor: "Tire pressure: door jamb vs sidewall" },
      { href: "/specs/lug-nut-torque/", anchor: "Lug nut torque specs chart" },
      { href: "/specs/wiper-size/", anchor: "Wiper blade size chart" },
    ],
  },
  coolant: {
    metaTitle: "Coolant Type by Car — Honda Type 2 Coolant & More",
    metaDescription:
      "Coolant type by car, verified from owner's manuals: Honda Long Life Antifreeze/Coolant Type 2 for Civic, CR-V and Accord, plus Toyota Super Long Life, DEX-COOL, Motorcraft and more — with capacities.",
    h1: "Coolant type by car",
    intro: [
      "What type of coolant does your car need? The chemistry your maker specifies — not a colour. Hondas in this library take Honda Long Life Antifreeze/Coolant Type 2 (50/50 pre-mixed); Toyotas take Toyota Super Long Life; Chevrolets take DEX-COOL; Fords take Motorcraft Yellow or Orange depending on year. The sections below break it down by make, then by exact year and engine.",
      "Mixing coolant chemistries can gel, corrode, or shorten the life of the whole system, and makers dye different chemistries similar colours — so go by the specification for your car, never by matching the colour in the expansion tank.",
    ],
    related: [
      { href: "/guides/coolant-types-and-colours-not-to-mix/", anchor: "Coolant types and colours: what not to mix" },
      { href: "/specs/oil-capacity/", anchor: "Oil type & capacity by car" },
      { href: "/specs/battery-size/", anchor: "Battery group size chart" },
      { href: "/specs/filters/", anchor: "Air & cabin filters by car" },
    ],
  },
  "oil-capacity": {
    metaTitle: "Oil Type & Capacity by Car — Grades and Quarts by Engine",
    metaDescription:
      "Oil type and oil capacity by car, verified by year and engine: the right grade (0W-16, 0W-20, 5W-30 and more) and how many quarts with and without a filter change, for popular models.",
    h1: "Oil type & capacity by car",
    intro: [
      "Oil type and capacity go together, and both are set per engine: the same model with a different engine often takes a different grade and a different amount. Find your car below for its verified oil type and capacity — with a filter change, which is the figure for a normal oil change, and without.",
      "The right amount of the wrong viscosity is still the wrong oil. Modern engines specified for 0W-16 or 0W-20 are built with tighter clearances than engines from twenty years ago, so stick to the grade for your engine and finish the fill to the dipstick mark, not the bottle count.",
    ],
    related: [
      { href: "/guides/what-oil-viscosity-numbers-mean/", anchor: "What oil viscosity numbers mean" },
      { href: "/guides/overfilling-engine-oil-risks/", anchor: "Overfilling engine oil: risks and fixes" },
      { href: "/specs/coolant/", anchor: "Coolant type by car" },
      { href: "/specs/filters/", anchor: "Air & cabin filters by car" },
    ],
  },
};

export function generateStaticParams() {
  return specDefs.map((s) => ({ spec: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ spec: string }> }): Promise<Metadata> {
  const { spec: slug } = await params;
  const def = specBySlug(slug);
  if (!def) return {};
  const hub = HUBS[def.slug];
  return {
    title: hub?.metaTitle ?? `${def.titleName} by Car — Every Model in the Library`,
    description:
      hub?.metaDescription ??
      `${def.titleName} for popular cars by year and engine, with sources. ${def.hubIntro[0].slice(0, 120)}…`,
    alternates: { canonical: def.hubPath },
  };
}

export default async function SpecHubPage({ params }: { params: Promise<{ spec: string }> }) {
  const { spec: slug } = await params;
  const def = specBySlug(slug);
  if (!def) notFound();
  const hub = HUBS[def.slug];
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Specs", href: "/#specs" },
    { label: hub?.h1 ?? def.titleName },
  ];
  const rows = [...vehicles].sort((a, b) => vehicleName(a).localeCompare(vehicleName(b)));
  const faqs = hubFaqs(def.slug);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={breadcrumbJsonLd(crumbs, SITE_URL)} />
      {faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
      <Breadcrumbs items={crumbs} />
      <div className="flex items-center gap-4">
        <SpecIconBadge slug={def.slug} size={26} className="h-14 w-14 rounded-lg" />
        <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
          {hub?.h1 ?? `${def.titleName} by car`}
        </h1>
      </div>
      <div className="mt-4 max-w-[72ch] space-y-4 text-lg leading-relaxed text-muted">
        {(hub?.intro ?? def.hubIntro).map((para, i) => <p key={i}>{para}</p>)}
      </div>

      {def.slug === "battery-size" && <BatteryGroupChart />}
      {def.slug === "wiper-size" && <WiperSizeChart />}
      {def.slug === "lug-nut-torque" && <LugTorqueChart />}
      {def.slug === "tire-size" && <TireNumbersMeaning />}
      {def.slug === "coolant" && <CoolantSections />}

      <Reveal className="mt-12">
        <SectionHeading title={`Popular cars — ${def.name.toLowerCase()} by year`} />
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

      <HubFaqSection slug={def.slug} />

      {hub && (
        <Reveal className="mt-12">
          <SectionHeading title="Related charts and guides" />
          <div className="flex flex-wrap gap-2.5">
            {hub.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="inline-flex min-h-[48px] items-center rounded-full border border-line bg-white px-4 font-semibold text-ink transition hover:border-primary hover:text-primary"
              >
                {r.anchor}
              </Link>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal className="mt-12">
        <SectionHeading title="Other specs" />
        <div className="flex flex-wrap gap-2.5">
          {specDefs.filter((s) => s.slug !== def.slug).map((s) => (
            <Link
              key={s.slug}
              href={s.hubPath}
              className="inline-flex min-h-[48px] items-center rounded-full border border-line bg-white px-4 font-semibold text-ink transition hover:border-primary hover:text-primary"
            >
              {HUBS[s.slug]?.h1 ?? s.titleName}
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
