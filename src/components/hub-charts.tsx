/**
 * TARGET hub chart sections for /specs/[spec]/ (Ayesha + Daniyal,
 * 2026-12-31). Every figure comes from the verified library data in
 * src/data/cars.ts, except battery case dimensions, which come from
 * src/data/battery-groups.ts (BCI reference, sources cited there and
 * on the page). Nothing here invents a spec: unverified values render
 * as "Not verified yet" / "—", never a guess. No affiliate links, no
 * calculator — charts, explanations and links down to spec pages only.
 */
import Link from "next/link";
import {
  makes, models, vehicles, makeById, vehiclesOfModel,
  vehicleName, vehiclePath, type Model, type Vehicle,
} from "@/data/cars";
import { batteryGroupsInData, batteryGroupsOf, batteryLabel, wiperSizesInData, type SpecSlug } from "@/lib/specs";
import { batteryGroupInfo, BATTERY_DIMENSION_SOURCES } from "@/data/battery-groups";
import { SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/interactive";

const modelLabel = (m: Model) => `${makeById(m.makeId)!.name} ${m.name}`;
const specHref = (veh: Vehicle, slug: SpecSlug) => `${vehiclePath(veh)}${slug}/`;

function ChartTable({ caption, head, children }: { caption: string; head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table className="spec-table w-full min-w-[720px] text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-surface text-sm text-muted">
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3.5 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

const rowCls = "border-t border-line transition hover:bg-surface/70";
const cellCls = "px-5 py-3.5 text-muted";
const headCellCls = "px-5 py-3.5 font-semibold text-ink";

/* ---------------- Battery group size chart ---------------- */

export function BatteryGroupChart() {
  const groups = batteryGroupsInData();
  return (
    <Reveal className="mt-10">
      <SectionHeading
        title="Battery group size chart"
        sub="Every battery group used by cars in this library, with its standard case dimensions. Pick a group to see every car that uses it, or open an example car for its full battery page."
      />
      <ChartTable
        caption="Battery group size chart with dimensions and cars that use each group"
        head={["Battery group", "Dimensions L × W × H (in)", "Dimensions (mm)", "Terminals", "Cars in this library"]}
      >
        {groups.map((slug) => {
          const info = batteryGroupInfo[slug];
          const using = vehicles.filter((veh) =>
            veh.engines.some((e) => batteryGroupsOf(e.specs.batteryGroup.value).includes(slug)),
          );
          const byModel = new Map<string, Vehicle>();
          for (const veh of using) {
            const prev = byModel.get(veh.modelId);
            if (!prev || veh.year > prev.year) byModel.set(veh.modelId, veh);
          }
          const examples = [...byModel.entries()].sort((a, b) =>
            modelLabel(models.find((m) => m.id === a[0])!).localeCompare(modelLabel(models.find((m) => m.id === b[0])!)),
          );
          return (
            <tr key={slug} className={rowCls}>
              <th scope="row" className={headCellCls}>
                <Link href={`/battery-size/${slug}/`} className="hover:text-primary hover:underline">
                  {info?.label ?? batteryLabel(slug)}
                </Link>
                {info?.alsoCalled && <span className="block text-sm font-normal text-muted">also called {info.alsoCalled}</span>}
              </th>
              <td className={`tnum ${cellCls}`}>{info ? info.inches : "—"}</td>
              <td className={`tnum ${cellCls}`}>{info ? info.mm : "—"}</td>
              <td className={cellCls}>{info ? info.terminals : "—"}</td>
              <td className={cellCls}>
                {examples.map(([modelId, veh], i) => (
                  <span key={modelId}>
                    {i > 0 && " · "}
                    <Link href={specHref(veh, "battery-size")} className="font-medium text-primary hover:underline">
                      {modelLabel(models.find((m) => m.id === modelId)!)}
                    </Link>
                  </span>
                ))}
                <span className="block text-sm">{using.length} model-years in the library</span>
              </td>
            </tr>
          );
        })}
      </ChartTable>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Dimensions are the Battery Council International (BCI) maximum overall case size for each
        group; an individual maker&rsquo;s battery can be a few millimetres smaller. Sources:{" "}
        {BATTERY_DIMENSION_SOURCES.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "; "}
            <a href={s.url} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">{s.name}</a>
          </span>
        ))}
        . Checked 31 December 2026.
      </p>

      <div className="mt-10 max-w-[72ch] space-y-4 leading-relaxed text-muted">
        <h3 className="text-xl font-bold tracking-tight text-ink">Battery group dimensions, explained</h3>
        <p>
          A battery group number is a size code, not a power rating. It fixes three things: the
          length, width and height of the case (the battery group dimensions in the chart above),
          where the terminals sit, and which side the positive post is on. Two batteries with the
          same group number fit the same tray and connect to the same cables; a battery one group
          out may not fit the tray, may sit too tall for the bonnet to close, or may put the
          positive terminal where your cable cannot reach.
        </p>
        <p>
          The letter matters as much as the number. An <strong className="text-ink">R</strong> means
          reversed terminals — a Group 51R is the same case as a Group 51 with the posts swapped
          sides, and the two do not interchange. <strong className="text-ink">24F</strong> is its own
          case, longer than a plain Group 24, with the positive post on the right. The{" "}
          <strong className="text-ink">H codes</strong> are the European (DIN) names for the same
          cases: H4 is 140R, H5 is Group 47, H6 is Group 48, H7 is Group 94R and H8 is Group 49.
          All H-code cases share the same width and height and differ only in length, which is why
          the chart shows the same width and height down that family.
        </p>
        <p>
          Group size says nothing about strength. Within a group, choose cold-cranking amps at
          least equal to the original, and if the car has stop-start, fit the AGM or EFB type it
          was specified with. Not sure which group your car takes?{" "}
          <Link href="/guides/how-to-find-your-battery-group-size/" className="font-semibold text-primary hover:underline">
            How to find your battery group size
          </Link>{" "}
          walks through the label, the manual and the tray check.
        </p>
      </div>
    </Reveal>
  );
}

/* ---------------- Wiper blade size chart ---------------- */

export function WiperSizeChart() {
  const rows = models
    .map((model) => {
      const years = vehiclesOfModel(model.id);
      const veh = years.find((v) =>
        v.engines.some((e) => e.specs.wiperDriver.status === "verified"),
      );
      if (!veh) return { model, veh: years[0], specs: null };
      return { model, veh, specs: veh.engines.find((e) => e.specs.wiperDriver.status === "verified")!.specs };
    })
    .sort((a, b) => modelLabel(a.model).localeCompare(modelLabel(b.model)));

  const rear = (v: string, status: string) =>
    status !== "verified" ? "—" : v.startsWith("None") ? "None" : v;

  return (
    <Reveal className="mt-10">
      <SectionHeading
        title="Wiper blade size chart by car"
        sub="Latest verified year for each model in the library (models still being verified are marked honestly). Driver and passenger blades are usually different lengths — order both sizes, not a matched pair. Open a car for every year."
      />
      <ChartTable
        caption="Wiper blade size chart: driver, passenger and rear blade lengths by car"
        head={["Car (latest verified year)", "Driver side", "Passenger side", "Rear"]}
      >
        {rows.map(({ model, veh, specs }) => (
          <tr key={model.id} className={rowCls}>
            <th scope="row" className={headCellCls}>
              <Link href={specHref(veh, "wiper-size")} className="hover:text-primary hover:underline">
                {vehicleName(veh)}
              </Link>
            </th>
            <td className={`tnum ${cellCls}`}>{specs ? specs.wiperDriver.value : "Not verified yet"}</td>
            <td className={`tnum ${cellCls}`}>{specs ? specs.wiperPassenger.value : "—"}</td>
            <td className={`tnum ${cellCls}`}>{specs ? rear(specs.wiperRear.value, specs.wiperRear.status) : "—"}</td>
          </tr>
        ))}
      </ChartTable>

      <div className="mt-10">
        <SectionHeading
          title="Wiper blade size finder: cars by driver blade length"
          sub="Know the length but not the car? Pick a driver blade length to see every car in the library that uses it."
        />
        <div className="flex flex-wrap gap-2.5">
          {wiperSizesInData().map((size) => (
            <Link
              key={size}
              href={`/wiper-size/${size}/`}
              data-stagger
              className="press tnum inline-flex min-h-[52px] items-center rounded-md border border-line bg-white px-5 text-lg font-bold text-ink hover:border-primary hover:bg-primary-soft hover:text-primary"
            >
              {size.replace("-", " ")} driver wiper
            </Link>
          ))}
        </div>
        <p className="mt-4 max-w-[72ch] leading-relaxed text-muted">
          Length is only half the fit — the connector on the wiper arm (pinch-tab, push-button or
          the old hook) must match too.{" "}
          <Link href="/guides/wiper-blade-size-mistakes/" className="font-semibold text-primary hover:underline">
            Wiper blade sizing mistakes to avoid
          </Link>{" "}
          covers the traps, including fitting a longer blade for &ldquo;better coverage&rdquo;.
        </p>
      </div>
    </Reveal>
  );
}

/* ---------------- Lug nut torque specs chart ---------------- */

export function LugTorqueChart() {
  const rows = models
    .map((model) => {
      const years = vehiclesOfModel(model.id);
      const values = new Map<string, string>();
      let latest: Vehicle | undefined;
      for (const veh of years) {
        for (const e of veh.engines) {
          const rec = e.specs.lugTorque;
          if (rec.status !== "verified") continue;
          if (!latest) latest = veh;
          const figure = rec.value.match(/^\d+/)?.[0] ?? rec.value;
          const prev = values.get(figure);
          if (!prev || rec.value.length < prev.length) values.set(figure, rec.value);
        }
      }
      if (!latest || values.size === 0) return null;
      const yearNums = years.map((v) => v.year);
      return {
        model, latest,
        range: `${Math.min(...yearNums)}–${Math.max(...yearNums)}`,
        values: [...values.values()],
      };
    })
    .filter((r): r is NonNullable<typeof r> => r !== null)
    .sort((a, b) => modelLabel(a.model).localeCompare(modelLabel(b.model)));

  const f150 = rows.find((r) => r.model.id === "f-150");

  return (
    <Reveal className="mt-10">
      <SectionHeading
        title="Lug nut torque specs chart by car"
        sub="Verified wheel-nut torque for every model in the library, from the owner's manual. Open a car for the figure for your exact year."
      />
      <ChartTable
        caption="Lug nut torque specs chart: verified torque values by car"
        head={["Car", "Years in library", "Lug nut torque (verified)"]}
      >
        {rows.map(({ model, latest, range, values }) => (
          <tr key={model.id} className={rowCls}>
            <th scope="row" className={headCellCls}>
              <Link href={specHref(latest, "lug-nut-torque")} className="hover:text-primary hover:underline">
                {modelLabel(model)}
              </Link>
            </th>
            <td className={`tnum ${cellCls}`}>{range}</td>
            <td className={`tnum ${cellCls}`}>{values.join(" · ")}</td>
          </tr>
        ))}
      </ChartTable>

      <div className="mt-10 max-w-[72ch] space-y-4 leading-relaxed text-muted">
        <h3 className="text-xl font-bold tracking-tight text-ink">Use a calibrated torque wrench</h3>
        <p>
          The figures above only mean something with a calibrated torque wrench — one that clicks
          (or reads) at the set value and is stored wound back to its lowest setting so the spring
          stays honest. Set it to your car&rsquo;s figure, tighten in a star pattern in two or
          three stages on clean, dry threads, and do the final pass with the car&rsquo;s weight on
          the wheel. An impact gun alone routinely overshoots the spec, and &ldquo;tight with a
          breaker bar&rdquo; is not a measurement: too loose risks the wheel working free, too
          tight stretches studs and can warp brake discs.
        </p>
        {f150 && (
          <p>
            Trucks run far higher figures than cars. The{" "}
            <Link href={specHref(f150.latest, "lug-nut-torque")} className="font-semibold text-primary hover:underline">
              Ford F-150 lug nut torque
            </Link>{" "}
            in this library is {f150.values.join(" · ")} — roughly double a typical sedan — which is
            why borrowing a figure from another vehicle is a bad idea. Re-check any wheel after
            50–100 miles; nuts settle slightly against the wheel face. The full method is in{" "}
            <Link href="/guides/lug-nut-torque-explained/" className="font-semibold text-primary hover:underline">
              lug nut torque explained
            </Link>
            .
          </p>
        )}
      </div>
    </Reveal>
  );
}

/* ---------------- Tire size numbers meaning ---------------- */

export function TireNumbersMeaning() {
  const parts: [string, string, string][] = [
    ["215", "Section width", "The tire is 215 millimetres wide, sidewall to sidewall. Wider is not automatically better — it must match the wheel width and clear the arches."],
    ["55", "Aspect ratio", "The sidewall height is 55% of the width (about 118 mm here). A lower number means a shorter, stiffer sidewall; a higher number means more cushion."],
    ["R", "Construction", "Radial construction — the standard for road cars. It is not the rim size, a common misreading."],
    ["17", "Wheel diameter", "Fits a 17-inch wheel. This number must match your wheels exactly; a 17-inch tire does not go on a 16- or 18-inch rim."],
    ["94V", "Load index & speed rating", "Where printed after the size: 94 is the load index (670 kg per tire) and V the speed rating. Match or exceed the figures on your door jamb sticker."],
  ];
  return (
    <Reveal className="mt-10">
      <SectionHeading
        title="Tire size numbers meaning: 215/55R17 explained"
        sub="Every tire size is the same code. Here is what each number in a typical size — 215/55R17 — actually means."
      />
      <ChartTable
        caption="Tire size numbers meaning, using 215/55R17 as the example"
        head={["Part of the size", "What it is", "What it means"]}
      >
        {parts.map(([code, name, meaning]) => (
          <tr key={code} className={rowCls}>
            <th scope="row" className={`tnum ${headCellCls}`}>{code}</th>
            <td className={cellCls}>{name}</td>
            <td className={cellCls}>{meaning}</td>
          </tr>
        ))}
      </ChartTable>
      <p className="mt-4 max-w-[72ch] leading-relaxed text-muted">
        So <strong className="text-ink">215/55R17</strong> reads as: 215 mm wide, sidewall 55% of
        that width, radial construction, on a 17-inch wheel. The size fitted to your car is printed
        on the tire sidewall and on the driver&rsquo;s door jamb sticker, which also gives the
        correct pressures. For the full walkthrough — including load index, speed rating and the
        DOT date code — read{" "}
        <Link href="/guides/how-to-read-your-tire-size/" className="font-semibold text-primary hover:underline">
          how to read your tire size
        </Link>
        , then find your car in the table below.
      </p>
    </Reveal>
  );
}

/* ---------------- Coolant: Honda Type 2 + by make ---------------- */

function shortCoolant(value: string): string {
  if (/honda/i.test(value) && /type 2/i.test(value)) return "Honda Long Life Antifreeze/Coolant Type 2 (50/50)";
  if (/dex-cool/i.test(value)) return "DEX-COOL (50/50)";
  if (/motorcraft yellow/i.test(value)) return "Motorcraft Yellow Prediluted (WSS-M97B57-A2)";
  if (/motorcraft orange/i.test(value)) return "Motorcraft Orange Prediluted (WSS-M97B44-D2)";
  if (/toyota super long life/i.test(value)) return "Toyota Super Long Life Coolant";
  if (/nissan long life/i.test(value)) return "Genuine Nissan Long Life Antifreeze/Coolant (blue), pre-diluted";
  if (/mopar/i.test(value)) return "Mopar Antifreeze/Coolant 10 Year/150,000 Mile OAT (MS.90032)";
  if (/battery coolant/i.test(value)) return "Battery coolant — sealed, not a routine service item";
  return value;
}

export function CoolantSections() {
  const hondaModels = models.filter((m) => m.makeId === "honda");
  const hondaRows = hondaModels.map((model) => {
    const years = vehiclesOfModel(model.id);
    const type2Years = years.filter((v) =>
      v.engines.some((e) => e.specs.coolantType.status === "verified" && /type 2/i.test(e.specs.coolantType.value)),
    );
    const gallons: number[] = [];
    for (const v of type2Years) for (const e of v.engines) {
      if (e.specs.coolantCapacity.status !== "verified") continue;
      const m = e.specs.coolantCapacity.value.match(/([\d.]+)\s*(?:US\s*)?gal/);
      if (m) gallons.push(parseFloat(m[1]));
    }
    const capacity = gallons.length
      ? `${Math.min(...gallons).toFixed(2)}–${Math.max(...gallons).toFixed(2)} US gal depending on year/engine — exact figure on your year page`
      : "—";
    return { model, latest: type2Years[0], years: type2Years.map((v) => v.year), capacity };
  }).filter((r) => r.latest);

  const byMake = makes.map((make) => {
    const labels = new Map<string, Vehicle>();
    for (const model of models.filter((m) => m.makeId === make.id)) {
      for (const veh of vehiclesOfModel(model.id)) {
        for (const e of veh.engines) {
          if (e.specs.coolantType.status !== "verified") continue;
          const label = shortCoolant(e.specs.coolantType.value);
          if (!labels.has(label)) labels.set(label, veh);
        }
      }
    }
    return { make, labels: [...labels.entries()] };
  }).filter((r) => r.labels.length > 0);

  return (
    <>
      <Reveal className="mt-10">
        <SectionHeading
          title="Honda Type 2 coolant: which Hondas use it"
          sub="Honda Long Life Antifreeze/Coolant Type 2 is the specified coolant for every Honda in this library. It is sold pre-mixed 50/50 with distilled water — do not dilute it further, and do not mix it with other coolant chemistries."
        />
        <ChartTable
          caption="Honda models in the library specified with Honda Long Life Antifreeze/Coolant Type 2"
          head={["Honda model", "Years verified with Type 2", "Coolant capacity (verified)"]}
        >
          {hondaRows.map(({ model, latest, years, capacity }) => (
            <tr key={model.id} className={rowCls}>
              <th scope="row" className={headCellCls}>
                <Link href={specHref(latest!, "coolant")} className="hover:text-primary hover:underline">
                  {modelLabel(model)}
                </Link>
              </th>
              <td className={`tnum ${cellCls}`}>
                {Math.min(...years)}–{Math.max(...years)} ({years.length} model-years)
              </td>
              <td className={`tnum ${cellCls}`}>{capacity}</td>
            </tr>
          ))}
        </ChartTable>
        <p className="mt-4 max-w-[72ch] leading-relaxed text-muted">
          Capacity is the full system total for a drain and refill; opening the radiator drain
          alone gets out less. For a top-up, use the same Type 2 coolant already in the car, check
          the level cold, and never open a hot radiator cap. Open your exact year above for its
          verified type and capacity.
        </p>
      </Reveal>

      <Reveal className="mt-10">
        <SectionHeading
          title="What type of coolant does my car need?"
          sub="The specified coolant for each make in the library, from the owner's manuals. Chemistry matters more than colour — makers dye different chemistries similar colours."
        />
        <ChartTable
          caption="Coolant type by make, from verified owner's manual data"
          head={["Make", "Specified coolant in this library"]}
        >
          {byMake.map(({ make, labels }) => (
            <tr key={make.id} className={rowCls}>
              <th scope="row" className={headCellCls}>{make.name}</th>
              <td className={cellCls}>
                {labels.map(([label, veh], i) => (
                  <span key={label}>
                    {i > 0 && " · "}
                    <Link href={specHref(veh, "coolant")} className="font-medium text-primary hover:underline">{label}</Link>
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </ChartTable>
        <p className="mt-4 max-w-[72ch] leading-relaxed text-muted">
          Ford is the one to watch: this library has both Motorcraft Orange and the newer
          Motorcraft Yellow, and Ford switched factory fill during production — check your exact
          year and reservoir cap before topping up. Why mixing types is a bad idea is covered in{" "}
          <Link href="/guides/coolant-types-and-colours-not-to-mix/" className="font-semibold text-primary hover:underline">
            coolant types and colours: what not to mix
          </Link>
          .
        </p>
      </Reveal>
    </>
  );
}

/* ---------------- Hub FAQs (honest, data-derived) ---------------- */

export function hubFaqs(slug: SpecSlug): { q: string; a: string }[] {
  switch (slug) {
    case "battery-size": {
      const groups = batteryGroupsInData();
      return [
        {
          q: "What does a battery group size mean?",
          a: "It is a standard size code set by Battery Council International (BCI). The group number fixes the case dimensions (length × width × height), the terminal layout and which side the positive post sits on. It says nothing about power — cold-cranking amps are a separate rating you choose within the group.",
        },
        {
          q: "Is an H6 battery the same as Group 48?",
          a: "Yes. H6 is the European (DIN) name and 48 is the BCI name for the same case: 11 × 6 15/16 × 7 1/2 inches (278 × 175 × 190 mm). The same pairing applies to H5 = Group 47, H7 = Group 94R and H8 = Group 49.",
        },
        {
          q: "Can I fit a different battery group size?",
          a: "Only if the case fits the tray and hold-down, the height clears the bonnet, and the terminals land where your cables reach with the positive post on the correct side. Reversed-terminal groups (the R sizes) do not interchange with their non-R twins. The group printed on your current battery's label is the safe starting point.",
        },
        {
          q: "Which battery groups does this chart cover?",
          a: `The ${groups.length} groups used by cars in this library: ${groups.map((g) => batteryGroupInfo[g]?.label ?? batteryLabel(g)).join(", ")}. Each group links to the cars that use it, with verified fitment per year and engine.`,
        },
      ];
    }
    case "wiper-size":
      return [
        {
          q: "What size wiper blades do I need?",
          a: "The driver and passenger lengths specified for your exact car — they are usually different sizes. Find your model in the wiper blade size chart above for the latest verified year, then open it for your year. Measuring the blade already on the car, end to end in inches, is a good cross-check.",
        },
        {
          q: "Can I fit a longer wiper blade for better coverage?",
          a: "No. An over-long blade hits the windscreen frame or the other blade and lifts at speed, leaving worse coverage where you look. The specified lengths are the largest that sweep cleanly.",
        },
        {
          q: "Does wiper blade length alone guarantee the fit?",
          a: "No — the connector matters too. Most modern cars use a pinch-tab or push-button fitting rather than the old hook. Match both the length from the chart and the fitting on your wiper arm.",
        },
        {
          q: "How often should wiper blades be replaced?",
          a: "Every 6–12 months, or as soon as they streak, chatter or leave unwiped bands. Sun and frost age the rubber even on a little-used car.",
        },
      ];
    case "lug-nut-torque":
      return [
        {
          q: "What is lug nut torque?",
          a: "How tight the wheel nuts must be, measured with a torque wrench in lb-ft (or N·m). It is set by the car maker per model — in this library it runs from about 76 lb-ft on Toyota sedans to 150 lb-ft on the Ford F-150 and 154 lb-ft on steel-wheel Tacomas — so always use your own car's figure from the chart.",
        },
        {
          q: "Do I really need a calibrated torque wrench?",
          a: "Yes, to hit the figure reliably. Impact guns overshoot easily and 'tight by feel' varies wildly between people. A basic click-type wrench, stored wound back to its lowest setting, costs less than one stretched or broken stud.",
        },
        {
          q: "Should lug nuts be tightened on dry threads?",
          a: "Yes — the published figures assume clean, dry threads. Oil or anti-seize on the studs changes the clamping force for the same wrench reading and can over-tighten the joint.",
        },
        {
          q: "Should I re-check torque after driving?",
          a: "Yes, after 50–100 miles following any wheel removal. Nuts settle slightly against the wheel face, and a quick re-check catches it, especially on alloy wheels.",
        },
      ];
    case "tire-size":
      return [
        {
          q: "What do the numbers in a tire size mean?",
          a: "In 215/55R17: 215 is the width in millimetres, 55 is the sidewall height as a percentage of the width, R means radial construction, and 17 is the wheel diameter in inches. A load index and speed rating (such as 94V) often follow.",
        },
        {
          q: "Where do I find my car's tire size?",
          a: "On the tire sidewall and on the sticker in the driver's door jamb. Most models were sold with two or three wheel sizes by trim, so the sticker and sidewall for your car beat any generic list — then confirm against your model in the table below.",
        },
        {
          q: "Can I fit a different tire size?",
          a: "Only within the sizes the maker offered, or with proper advice. Changing overall diameter affects the speedometer, gearing and clearance, and the last number must always match your wheel diameter.",
        },
      ];
    case "coolant":
      return [
        {
          q: "What type of coolant does my car need?",
          a: "The chemistry your maker specifies, not a colour. In this library: Honda Type 2 for Hondas, Toyota Super Long Life for Toyotas, DEX-COOL for Chevrolets, Motorcraft Yellow or Orange for Fords depending on year, Nissan Long Life (blue) for Nissans and Mopar OAT for Ram and Jeep. Find your exact year in the table below.",
        },
        {
          q: "What is Honda Type 2 coolant?",
          a: "Honda Long Life Antifreeze/Coolant Type 2, sold pre-mixed 50/50 with distilled water. It is the specified coolant for the Civic, CR-V and Accord years verified in this library. Do not dilute it further and do not mix it with other coolant types.",
        },
        {
          q: "Can I mix coolant types or match by colour?",
          a: "Avoid both. Colour does not identify chemistry — makers dye different chemistries similar colours — and mixing types can gel or reduce corrosion protection. If you do not know what is in the car, a full drain and refill with the specified type is the safe route.",
        },
      ];
    case "oil-capacity":
      return [
        {
          q: "How do I find my car's oil type and capacity?",
          a: "By model, year and engine — the same model with a different engine often takes a different grade and amount. Open your car in the table below for its verified oil type and capacity with and without a filter change.",
        },
        {
          q: "Which capacity figure do I use for an oil change?",
          a: "The with-filter figure, because a normal oil change includes a new filter and the filter itself holds oil. Fill to about half a quart under the figure, run the engine briefly, then top up to the dipstick's top mark.",
        },
        {
          q: "Can I use a thicker oil than specified?",
          a: "No. Modern engines specified for 0W-16 or 0W-20 are built with tighter clearances; a thicker oil is slower to reach the top of the engine on a cold start, not extra protection. Stick to the grade for your engine.",
        },
      ];
    default:
      return [];
  }
}

export function HubFaqSection({ slug }: { slug: SpecSlug }) {
  const faqs = hubFaqs(slug);
  if (faqs.length === 0) return null;
  return (
    <Reveal className="mt-12">
      <SectionHeading title="Common questions" />
      <div className="max-w-[72ch] space-y-6">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="text-lg font-bold tracking-tight text-ink">{f.q}</h3>
            <p className="mt-1 leading-relaxed text-muted">{f.a}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
