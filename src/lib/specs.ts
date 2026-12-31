import {
  Engine, Model, SpecRecord, Vehicle, makeById, modelById, vehicleName,
} from "@/data/cars";

export type SpecSlug =
  | "oil-capacity" | "tire-size" | "wiper-size" | "battery-size"
  | "bulb-type" | "filters" | "coolant" | "lug-nut-torque";

export interface SpecDef {
  slug: SpecSlug;
  name: string;          // "Oil capacity"
  titleName: string;     // "Oil Capacity"
  hubPath: string;
  hubIntro: string[];
  doubleCheck: string;
}

export const specDefs: SpecDef[] = [
  {
    slug: "oil-capacity", name: "Oil capacity", titleName: "Oil Capacity",
    hubPath: "/specs/oil-capacity/",
    hubIntro: [
      "Oil capacity is how much engine oil the engine holds when you drain it and fit a new filter. It is always quoted two ways: with a filter change and without, because the filter itself holds a few hundred millilitres. Use the with-filter figure for a normal oil change.",
      "Capacity and oil type go together. The right amount of the wrong viscosity is still the wrong oil, and modern engines that call for 0W-16 or 0W-20 are built with tighter clearances than engines from twenty years ago. Every figure below is per engine, because the same model with a different engine often takes a different amount.",
    ],
    doubleCheck: "After filling, run the engine for a minute, switch it off, wait five minutes, then check the dipstick on level ground. The level should sit between the two marks, ideally near the top one. Top up in small amounts — a quarter of a quart at a time — rather than pouring in the whole difference at once.",
  },
  {
    slug: "tire-size", name: "Tire size", titleName: "Tire Size",
    hubPath: "/specs/tire-size/",
    hubIntro: [
      "Most models were sold with two or three wheel sizes depending on trim, so there is rarely one single tire size for a car. The size that matters is the one fitted to your car, printed on the tire sidewall and on the sticker in the driver's door jamb.",
      "Pressure matters as much as size. The correct pressure is the car maker's figure on the door jamb sticker, not the maximum pressure moulded into the tire sidewall. Check pressures cold, before driving, and do not forget the spare — space-saver spares usually run much higher pressure than the road tires.",
    ],
    doubleCheck: "Read the size straight off your current tire's sidewall (for example 215/55R17) and compare it with the door jamb sticker. If a previous owner fitted different wheels, the sticker and the sidewall will disagree — trust the sidewall for size and the sticker for pressure, and ask a tire shop before changing sizes.",
  },
  {
    slug: "wiper-size", name: "Wiper size", titleName: "Wiper Blade Size",
    hubPath: "/specs/wiper-size/",
    hubIntro: [
      "Wiper blades are measured by length in inches, and the driver and passenger sides are usually different sizes. Fitting a blade that is too long makes it hit the windscreen frame or the other blade; too short leaves an unwiped band right where you look.",
      "Length is only half the job — the fitting type matters too. Most modern cars use a pinch-tab or push-button fitting rather than the old hook. Match both the length below and the connector on your wiper arm.",
    ],
    doubleCheck: "Measure the rubber part of the blade already on the car, end to end, in inches. If it matches the figure below, you have the right size. If it differs by an inch, a previous owner may have fitted the wrong blade — go by the manual figure.",
  },
  {
    slug: "battery-size", name: "Battery size", titleName: "Battery Size",
    hubPath: "/specs/battery-size/",
    hubIntro: [
      "Car batteries are sized by group number, which describes the physical case size and where the terminals sit. A battery that is the wrong group may not fit the tray, may sit too tall for the bonnet to close, or may put the positive terminal on the wrong side for your cables to reach.",
      "Group size says nothing about strength. Within a group, choose a cold-cranking-amp rating at least as high as the original, especially if the car has stop-start — those need an AGM or EFB battery, not a standard flooded one.",
    ],
    doubleCheck: "The group size is printed on the label of the battery already in the car, usually near the top. Compare it with the figure below, and check which side the positive terminal is on before ordering — reversed terminals are the most common reason a new battery does not fit.",
  },
  {
    slug: "bulb-type", name: "Bulb type", titleName: "Headlight Bulb Type",
    hubPath: "/specs/bulb-type/",
    hubIntro: [
      "Headlight bulbs are identified by a code — H11, 9005, D3S and so on — which describes the base fitting and the filament or arc position. A bulb with the wrong code will not lock into the housing, and a bulb that sits at the wrong depth will scatter light instead of putting it on the road.",
      "Many newer cars have sealed LED headlight units with no replaceable bulb at all. If your car is one of those, the honest answer is that the whole unit is replaced, and any site selling you a bulb for it is guessing.",
    ],
    doubleCheck: "Pull the old bulb and read the code printed on its metal base. It takes two minutes and settles the question completely. Handle halogen bulbs by the base only — skin oil on the glass shortens their life.",
  },
  {
    slug: "filters", name: "Filters", titleName: "Air & Cabin Filters",
    hubPath: "/specs/filters/",
    hubIntro: [
      "Two filters get changed on a schedule: the engine air filter, which cleans the air going into the engine, and the cabin filter, which cleans the air coming into the car. They are different shapes, live in different places, and are not interchangeable.",
      "Part numbers vary by engine more often than owners expect, because airbox designs change between engines in the same model. Match the number for your engine, and compare the old filter's shape and size before fitting the new one.",
    ],
    doubleCheck: "Take the old filter out and compare its outline and thickness with the new one side by side. If the new one needs forcing, it is the wrong part, whatever the box says. Note the airflow arrow on cabin filters — it points toward the cabin.",
  },
  {
    slug: "coolant", name: "Coolant", titleName: "Coolant Type & Capacity",
    hubPath: "/specs/coolant/",
    hubIntro: [
      "Coolant is not just coloured water. Each maker specifies a chemistry — OAT, HOAT, P-HOAT and others — and mixing types can gel, corrode, or shorten the life of the whole system. Colour alone does not tell you the type, because makers dye similar chemistries differently.",
      "Capacity figures are for a full drain and refill of the system, which is more than you will get out by opening the radiator drain alone. For a top-up, what matters is using the same type that is already in there.",
    ],
    doubleCheck: "Check the colour and level in the expansion tank when the engine is cold, and read the coolant specification in the owner's manual before adding anything. Never open a hot radiator cap. If the coolant looks rusty or oily, that is a fault to diagnose, not just a fluid to change.",
  },
  {
    slug: "lug-nut-torque", name: "Lug nut torque", titleName: "Lug Nut Torque",
    hubPath: "/specs/lug-nut-torque/",
    hubIntro: [
      "Lug nut torque is how tight the wheel nuts must be, measured with a torque wrench. Too loose and the wheel can work itself free; too tight and you can stretch studs, warp brake discs, or make the nuts impossible to remove at the roadside.",
      "The figure is per model and sometimes per wheel type — steel and alloy wheels on the same car can have different settings. Tighten in a star pattern, in stages, with the wheel off the ground for the first pass and the car's weight on it for the final torque.",
    ],
    doubleCheck: "Re-check the torque after 50–100 miles of driving following any wheel removal; nuts settle slightly against the wheel face. A clicking torque wrench set to the figure below is the only reliable way to know — 'tight with a breaker bar' is not a measurement.",
  },
];

export const specBySlug = (slug: string) => specDefs.find((s) => s.slug === slug);

export interface SpecRow { label: string; record: SpecRecord }

export function specRows(engine: Engine, slug: SpecSlug): SpecRow[] {
  const s = engine.specs;
  switch (slug) {
    case "oil-capacity":
      return [
        { label: "Oil type", record: s.oilType },
        { label: "Capacity with filter", record: s.oilCapacityWithFilter },
        { label: "Capacity without filter", record: s.oilCapacityWithoutFilter },
        { label: "Oil filter", record: s.oilFilter },
      ];
    case "tire-size":
      return [
        { label: "Tire sizes by trim", record: s.tireSizes },
        { label: "Tire pressure", record: s.tirePressure },
      ];
    case "wiper-size":
      return [
        { label: "Driver side", record: s.wiperDriver },
        { label: "Passenger side", record: s.wiperPassenger },
        { label: "Rear", record: s.wiperRear },
      ];
    case "battery-size":
      return [{ label: "Battery group size", record: s.batteryGroup }];
    case "bulb-type":
      return [
        { label: "Low beam", record: s.bulbLowBeam },
        { label: "High beam", record: s.bulbHighBeam },
        { label: "Fog light", record: s.bulbFog },
      ];
    case "filters":
      return [
        { label: "Engine air filter", record: s.airFilter },
        { label: "Cabin air filter", record: s.cabinFilter },
        { label: "Oil filter", record: s.oilFilter },
      ];
    case "coolant":
      return [
        { label: "Coolant type", record: s.coolantType },
        { label: "Coolant capacity", record: s.coolantCapacity },
        { label: "Transmission fluid", record: s.transmissionFluid },
      ];
    case "lug-nut-torque":
      return [{ label: "Lug nut torque", record: s.lugTorque }];
  }
}

/** One-line direct answer per engine, for the answer box. */
export function answerLine(engine: Engine, slug: SpecSlug): string {
  const s = engine.specs;
  const short = engine.name.replace(/\s*\(.*\)\s*/, "");
  const rows = specRows(engine, slug).map((r) => r.record);
  if (rows.every((r) => r.status === "unverified")) {
    return `${short}: not verified yet — see the note below`;
  }
  switch (slug) {
    case "oil-capacity":
      return `${short}: ${s.oilCapacityWithFilter.value} of ${s.oilType.value.replace(" full synthetic", "")}`;
    case "tire-size":
      return `${short}: ${s.tireSizes.value.split("·")[0].split(",")[0].trim()} (by trim) · ${s.tirePressure.value.split("·")[0].trim()}`;
    case "wiper-size":
      return `${short}: ${s.wiperDriver.value} driver · ${s.wiperPassenger.value} passenger`;
    case "battery-size":
      return `${short}: ${s.batteryGroup.value}`;
    case "bulb-type":
      return `${short}: low beam ${s.bulbLowBeam.value} · high beam ${s.bulbHighBeam.value}`;
    case "filters":
      return `${short}: air ${s.airFilter.value} · cabin ${s.cabinFilter.value}`;
    case "coolant":
      return `${short}: ${s.coolantCapacity.value} of ${s.coolantType.value}`;
    case "lug-nut-torque":
      return `${short}: ${s.lugTorque.value}`;
  }
}

export function specStatus(veh: Vehicle, slug: SpecSlug) {
  const rows = veh.engines.flatMap((e) => specRows(e, slug).map((r) => r.record));
  return rows.some((r) => r.status === "verified")
    ? ("verified" as const)
    : ("unverified" as const);
}

export function specSource(veh: Vehicle, slug: SpecSlug): SpecRecord {
  const rows = veh.engines.flatMap((e) => specRows(e, slug).map((r) => r.record));
  return rows.find((r) => r.status === "verified") ?? rows[0];
}

/** Specific explanation paragraphs for a vehicle + spec. */
export function explanation(veh: Vehicle, slug: SpecSlug): string[] {
  const model = modelById(veh.modelId)!;
  const make = makeById(model.makeId)!;
  const name = vehicleName(veh);
  const engines = veh.engines;
  const multi = engines.length > 1;
  const first = engines[0].specs;

  switch (slug) {
    case "oil-capacity": {
      if (first.oilCapacityWithFilter.status === "unverified") {
        return [
          `We have not verified the oil capacity for the ${name} against the owner's manual yet, so this page does not guess. The capacity and oil grade are printed in the manual's specifications section and usually on the filler cap.`,
          `When you do change the oil, fill to about half a quart under the manual figure, run the engine briefly to fill the filter, then top up to the dipstick's top mark. The dipstick is the final word, not the bottle count.`,
        ];
      }
      const lines = multi
        ? `The ${name} was sold with ${engines.length} engines, and they do not take the same oil. ${engines.map((e) => `The ${e.name} takes ${e.specs.oilCapacityWithFilter.value} of ${e.specs.oilType.value}`).join("; ")}. Check which engine is in your car before you buy oil — the badge on the boot and the VIN plate both tell you, and the filler cap usually states the viscosity.`
        : `The ${name} takes ${first.oilCapacityWithFilter.value} of ${first.oilType.value} when you change the filter, which is the figure to use for a normal oil change.`;
      return [
        lines,
        `The two capacity figures exist because the oil filter holds oil too. Drain the sump and leave the old filter on, and roughly the difference between the two numbers stays in the engine. That is why the without-filter figure is smaller, and why filling to the with-filter amount without changing the filter overfills the engine.`,
        `Overfilling is the most common mistake on this job. Too much oil gets whipped into foam by the crankshaft, and foam does not lubricate. Fill to about half a quart under the figure, run the engine briefly to fill the filter, then top up to the dipstick's top mark. The dipstick is the final word, not the bottle count.`,
        `Wrong viscosity is the second mistake. ${first.oilType.note ?? `Stick to the grade in the table above; a thicker oil is not extra protection on an engine designed for a thin one, it is slower to reach the top of the engine on a cold start.`}`,
      ];
    }
    case "tire-size":
      if (first.tireSizes.status === "unverified") {
        return [
          `The ${name} was sold on more than one wheel size depending on trim, and we have not verified the factory list against the owner's manual yet, so this page does not guess. Your size is printed on the tire sidewall and on the driver's door jamb sticker, which also gives the correct pressures.`,
          `Use the door jamb pressure figure, measured cold — not the maximum pressure moulded into the tire sidewall. Check pressures monthly, including the spare.`,
        ];
      }
      return [
        `The ${name} left the factory on more than one wheel size, depending on trim: ${first.tireSizes.value}. All of them keep roughly the same overall diameter, so the speedometer stays honest, but they are not interchangeable on the same wheels. Your size is printed on the sidewall and on the driver's door jamb sticker.`,
        `Pressure for this car is ${first.tirePressure.value}. That is the maker's figure for the car, measured cold. The number moulded into the tire sidewall is the maximum the tire can take, not what your car needs — inflating to the sidewall figure makes the ride harsh and wears the centre of the tread.`,
        `Check pressures monthly and before long trips, including the spare. A space-saver spare at half its required pressure is a common roadside surprise, and it is the one tire nobody checks until they need it.`,
      ];
    case "wiper-size":
      if (first.wiperDriver.status === "unverified") {
        return [
          `We have not verified the wiper blade lengths for the ${name} against an official source yet, so this page does not guess. Measure the rubber part of the blade already on the car, end to end, in inches — driver and passenger sides are usually different lengths.`,
          `Length is only half the fit. Check the connector on your wiper arm — most ${make.name} models of this age use a pinch-tab or push-button fitting, not the old hook. A blade with the right length and the wrong fitting will not lock on.`,
          `Replace blades when they streak, chatter or leave unwiped bands, typically every 6–12 months.`,
        ];
      }
      return [
        `The ${name} uses a ${first.wiperDriver.value} blade on the driver side and a ${first.wiperPassenger.value} blade on the passenger side${first.wiperRear.value.startsWith("None") ? ", and has no rear wiper" : `, with a ${first.wiperRear.value} blade at the rear`}. The two front blades are different lengths, so a matched pair of the same size is wrong for this car.`,
        `Length is only half the fit. Check the connector on your wiper arm — most ${make.name} models of this age use a pinch-tab or push-button fitting, not the old hook. A blade with the right length and the wrong fitting will not lock on, and one that is forced on can come off at motorway speed.`,
        `Replace blades when they streak, chatter or leave unwiped bands, typically every 6–12 months. Cleaning the rubber edge and the windscreen first sometimes cures streaking that looks like a worn blade.`,
      ];
    case "battery-size":
      return [
        first.batteryGroup.status === "unverified"
          ? `We have not verified the battery group size for the ${name} against the owner's manual yet, so this page does not guess. The group size is printed on the label of the battery already in the car — that label is the reliable source until this entry is checked.`
          : `The ${name} takes a ${first.batteryGroup.value} battery. The group number fixes the case size and terminal layout, so it is the first thing to match; a battery one group out may not fit the tray or may put the positive terminal where your cable cannot reach.`,
        `Within the group, match or exceed the original cold-cranking amps, and if your ${model.name} has stop-start, fit an AGM or EFB battery as specified. A standard flooded battery in a stop-start car usually fails within a year or two.`,
        `Before removing the old battery, note any radio codes or window reset procedures in the manual. Disconnect the negative terminal first and reconnect it last.`,
      ];
    case "bulb-type":
      return [
        first.bulbLowBeam.status === "unverified"
          ? `We have not verified the bulb types for the ${name} against the owner's manual yet. Many ${model.name} trims of this year have LED headlight units with no replaceable bulb, so check what is fitted to your car before ordering anything.`
          : `The ${name} uses ${first.bulbLowBeam.value} bulbs for low beam and ${first.bulbHighBeam.value} for high beam${first.bulbFog.value !== "Not verified yet" ? `, with ${first.bulbFog.value} in the fog lights where fitted` : ""}. The code describes the base fitting, so it must match exactly.`,
        `Replace headlight bulbs in pairs. The second bulb has done the same hours as the one that failed and is usually close behind, and a new bulb beside an old one gives noticeably uneven light.`,
        `Handle halogen bulbs by the base, never the glass. Skin oil creates a hot spot that shortens bulb life, sometimes to a few weeks.`,
      ];
    case "filters":
      if (first.airFilter.status === "unverified" && first.cabinFilter.status === "unverified") {
        return [
          `We have not verified the filter part numbers for the ${name} against an official parts source yet, so this page does not guess. The engine air filter, cabin filter and oil filter are three different parts; compare the old filter's shape and size before fitting a new one.`,
          `A clogged engine air filter costs performance and fuel; a clogged cabin filter makes the heater and air conditioning feel weak and can mist the windows. Both are cheap, and both are often skipped because they are out of sight.`,
        ];
      }
      return [
        `The ${name} has three filters on the maintenance schedule: engine air (${first.airFilter.value}), cabin air (${first.cabinFilter.value}) and oil (${first.oilFilter.value}). Air and cabin filters look similar in a catalogue photo and are completely different parts.`,
        multi
          ? `Filter part numbers can differ between the ${engines.map((e) => e.name).join(" and ")} engines because the airboxes differ. Use the tab for your engine above, and compare the old filter's shape before fitting.`
          : `Compare the old filter's shape and thickness with the new one before fitting. If it needs forcing, it is the wrong part.`,
        `A clogged engine air filter costs performance and fuel; a clogged cabin filter makes the heater and air conditioning feel weak and can mist the windows. Both are cheap, and both are often skipped because they are out of sight.`,
      ];
    case "coolant":
      return [
        first.coolantType.status === "unverified"
          ? `We have not verified the coolant type and capacity for the ${name} against the owner's manual yet, so this page does not guess. Coolant chemistry matters — mixing types can damage the system — so use the specification printed in your manual.`
          : `The ${name} uses ${first.coolantType.value}, and the system holds ${first.coolantCapacity.value} in total. That total is for a full drain and refill; opening the radiator drain alone gets out noticeably less, because coolant stays in the block and heater matrix.`,
        `Colour does not identify coolant type. Makers dye different chemistries similar colours, and the same chemistry different colours. Go by the specification in the manual, not by matching the colour in the expansion tank.`,
        `Top up only with the same type, mixed as directed, and only when the engine is cold. A level that keeps dropping is a leak to find, not a top-up routine.`,
      ];
    case "lug-nut-torque":
      if (first.lugTorque.status === "unverified") {
        return [
          `We have not verified the lug nut torque for the ${name} against the owner's manual yet, so this page does not guess. The figure is printed in the manual's wheel-changing section; use a torque wrench set to that figure, on clean dry threads, tightened in a star pattern in stages.`,
          `Re-check after 50–100 miles following any wheel removal; nuts settle slightly against the wheel face.`,
        ];
      }
      return [
        `Wheel nuts on the ${name} are torqued to ${first.lugTorque.value}. That figure assumes clean, dry threads — no oil or anti-seize on the studs, which changes the clamping force for the same wrench reading.`,
        `Tighten in a star pattern, in two or three stages, so the wheel seats flat against the hub. Final torque is done with the car's weight on the wheel. A torque wrench is the only way to hit the figure; an impact gun alone routinely overshoots it by half again.`,
        `Re-check after 50–100 miles. Nuts settle slightly against the wheel face after the first drives, and a quick re-torque is cheap insurance, especially on alloy wheels.`,
      ];
  }
}

export function faqs(veh: Vehicle, slug: SpecSlug): { q: string; a: string }[] {
  const name = vehicleName(veh);
  const first = veh.engines[0].specs;
  const multi = veh.engines.length > 1;
  switch (slug) {
    case "oil-capacity":
      return [
        { q: `How much oil does a ${name} take?`, a: first.oilCapacityWithFilter.status === "unverified" ? "Not verified yet on this page. The capacity is printed in the owner's manual specifications section; fill to just under that figure and finish to the dipstick mark." : veh.engines.map((e) => `${e.name}: ${e.specs.oilCapacityWithFilter.value} with a filter change (${e.specs.oilCapacityWithoutFilter.value} without).`).join(" ") },
        { q: `What oil type does a ${name} use?`, a: veh.engines.map((e) => `${e.name}: ${e.specs.oilType.value}.`).join(" ") + " Use the grade for your engine; the filler cap usually repeats it." },
        { q: "What happens if I put in slightly too much oil?", a: "A small amount over the top dipstick mark is usually harmless, but well over it the crankshaft whips the oil into foam, which lubricates badly and can push oil past seals. If the level is clearly above the top mark, drain the excess." },
        ...(multi ? [{ q: "How do I know which engine my car has?", a: "Check the badge on the boot, the VIN plate at the base of the windscreen, or the engine cover under the bonnet. The trims listed under each engine tab above also narrow it down." }] : []),
        { q: "Should I change the filter every oil change?", a: "Yes. The filter holds old oil and the dirt it trapped; leaving it on puts that straight back into fresh oil, and it is the cheapest part of the job." },
      ];
    case "tire-size":
      return [
        { q: `What tire size does a ${name} have?`, a: first.tireSizes.status === "unverified" ? "Not verified yet on this page. Your car's size is on the tire sidewall and the driver's door jamb sticker." : `Depending on trim: ${first.tireSizes.value}. Your car's size is on the tire sidewall and the driver's door jamb sticker.` },
        { q: `What tire pressure should a ${name} run?`, a: first.tirePressure.status === "unverified" ? "Use the figure on the driver's door jamb sticker, measured cold — not the maximum pressure moulded into the tire." : `${first.tirePressure.value}, measured cold. Use the door jamb figure, not the maximum pressure moulded into the tire.` },
        { q: "Can I fit a different tire size?", a: "Only within the sizes the maker offered, or with proper advice. Changing overall diameter affects the speedometer, gearing and clearance. A tire shop can confirm what fits your wheels." },
        { q: "How often should I check tire pressure?", a: "Monthly, and before long trips. Tires lose roughly 1 PSI a month naturally, and a slow puncture shows up in the gauge long before it shows in the handling." },
      ];
    case "wiper-size":
      return [
        { q: `What size wiper blades does a ${name} take?`, a: first.wiperDriver.status === "unverified" ? "Not verified yet on this page. Measure the blade already on the car, end to end in inches; driver and passenger sides usually differ." : `${first.wiperDriver.value} on the driver side and ${first.wiperPassenger.value} on the passenger side${first.wiperRear.value.startsWith("None") ? ". There is no rear wiper." : `, plus ${first.wiperRear.value} at the rear.`}` },
        { q: "Can I fit a longer blade for better coverage?", a: "No. An over-long blade hits the windscreen frame or the other blade and lifts at speed. The specified lengths are the largest that sweep cleanly." },
        { q: "How often should wiper blades be replaced?", a: "Every 6–12 months, or as soon as they streak, chatter or leave bands. Sun and frost age the rubber even on a little-used car." },
      ];
    case "battery-size":
      return [
        { q: `What battery does a ${name} take?`, a: first.batteryGroup.status === "unverified" ? "Not verified yet on this page. The group size is printed on the label of the battery already in the car." : `A ${first.batteryGroup.value} battery. Match the group size and terminal layout first, then choose cold-cranking amps at least equal to the original.` },
        { q: "Does my car need an AGM battery?", a: "If it has stop-start, almost certainly yes — AGM or EFB as specified. Fitting a standard battery to a stop-start car usually kills it early." },
        { q: "How long does a car battery last?", a: "Typically 4–6 years. Short trips, heat and long periods parked all shorten that. Slow cranking on a cold morning is the usual first warning." },
      ];
    case "bulb-type":
      return [
        { q: `What headlight bulbs does a ${name} use?`, a: first.bulbLowBeam.status === "unverified" ? "Not verified yet on this page. Some trims have sealed LED units with no replaceable bulb — check what is fitted to your car." : `Low beam ${first.bulbLowBeam.value}, high beam ${first.bulbHighBeam.value}.` },
        { q: "Should I replace both bulbs at once?", a: "Yes. Both have done the same hours, and a new bulb beside an old one gives uneven light. Keep the working old one as a spare." },
        { q: "Can I fit LED bulbs in a halogen housing?", a: "Often not legally, and usually not well — the reflector is shaped around a halogen filament, so LED retrofits can scatter glare. Check local rules and beam pattern before considering it." },
      ];
    case "filters":
      return [
        { q: `What filters does a ${name} have?`, a: first.airFilter.status === "unverified" && first.cabinFilter.status === "unverified" ? "Part numbers not verified yet on this page. Compare the old filter's shape and size before fitting a new one." : `Engine air filter ${first.airFilter.value}, cabin filter ${first.cabinFilter.value}, oil filter ${first.oilFilter.value}.` },
        { q: "How often should the cabin filter be changed?", a: "Typically every 15,000–25,000 miles or once a year. Weak airflow from the vents and windows that mist easily are signs it is due." },
        { q: "Can I clean and reuse an air filter?", a: "Paper filters are replace-only; tapping out loose dust is a stopgap, not a service. Washable filters are a different product with their own oiling procedure." },
      ];
    case "coolant":
      return [
        { q: `What coolant does a ${name} use?`, a: first.coolantType.status === "unverified" ? "Not verified yet on this page. Use the specification in your owner's manual — colour alone does not identify coolant type." : `${first.coolantType.value}, with a total system capacity of ${first.coolantCapacity.value}.` },
        { q: "Can I mix coolant types?", a: "Avoid it. Mixing chemistries can gel or reduce corrosion protection. If you do not know what is in the car, a full drain and refill with the specified type is the safe route." },
        { q: "Why does my coolant level keep dropping?", a: "A sealed system should not consume coolant. A dropping level means a leak — hose, radiator, water pump or worse — and needs finding, not just topping up." },
      ];
    case "lug-nut-torque":
      return [
        { q: `What is the lug nut torque for a ${name}?`, a: first.lugTorque.status === "unverified" ? "Not verified yet on this page. The figure is in the owner's manual wheel-changing section; use a torque wrench, clean dry threads, star pattern, in stages." : `${first.lugTorque.value}, on clean dry threads, tightened in a star pattern in stages.` },
        { q: "Do I need a torque wrench?", a: "Yes, to hit the figure reliably. Impact guns overshoot easily, and 'tight by feel' varies wildly between people. A basic click-type wrench costs less than one broken stud." },
        { q: "Should I re-check torque after driving?", a: "Yes, after 50–100 miles following any wheel removal. Nuts settle slightly against the wheel face, and a quick re-check catches it." },
      ];
  }
}

/** Reverse lookups derived from data. */
export function wiperSizesInData(): string[] {
  const set = new Set<string>();
  for (const veh of allVehicles()) for (const e of veh.engines) {
    const m = e.specs.wiperDriver.value.match(/^(\d+)\s*in/);
    if (m) set.add(`${m[1]}-inch`);
  }
  return [...set].sort((a, b) => parseInt(a) - parseInt(b));
}

/** Clean group slugs mentioned in a battery value, e.g. "Group 48 standard;
 *  Group 94R optional" -> ["group-48", "group-94r"]. Values that state no
 *  BCI group (LN case only, or not verified) produce no reverse page. */
export function batteryGroupsOf(value: string): string[] {
  const slugs = new Set<string>();
  for (const m of value.matchAll(/Group\s+([0-9]{2}[A-Z]?|H[0-9])\b/gi)) {
    slugs.add(`group-${m[1].toLowerCase()}`);
  }
  return [...slugs];
}

export function batteryGroupsInData(): string[] {
  const set = new Set<string>();
  for (const veh of allVehicles()) for (const e of veh.engines) {
    for (const slug of batteryGroupsOf(e.specs.batteryGroup.value)) set.add(slug);
  }
  return [...set].sort();
}

export function batteryLabel(slug: string): string {
  return slug.replace(/^group-/, "Group ").toUpperCase().replace("GROUP", "Group");
}

import { vehicles } from "@/data/cars";
export function allVehicles(): Vehicle[] { return vehicles; }

export function modelName(model: Model): string {
  return `${makeById(model.makeId)!.name} ${model.name}`;
}

/* ------------------------------------------------------------------ */
/* TARGET-keyword SEO helpers (Semrush research 2026-12-31).           */
/* TARGET = vol >= 390 & KD < 30: "[model] oil type", "[model] tire   */
/* size", "[model] tire pressure", lug nut torque specs, battery      */
/* group size chart, wiper blade size chart, how to read tire size.   */
/* Titles/H1s are built around those phrases; answer values are only  */
/* ever taken from verified records — unverified means no value.      */
/* ------------------------------------------------------------------ */

/** Spec order by search demand: TARGET phrases first. */
export const targetSpecOrder: SpecSlug[] = [
  "oil-capacity", "tire-size", "wiper-size", "battery-size",
  "lug-nut-torque", "coolant", "bulb-type", "filters",
];

export function specsByTargetPriority(): SpecDef[] {
  return targetSpecOrder
    .map((slug) => specBySlug(slug))
    .filter((s): s is SpecDef => Boolean(s));
}

/** TARGET phrasing per spec, title case for headings/labels. */
export function specLabel(slug: SpecSlug): string {
  switch (slug) {
    case "oil-capacity": return "Oil Type & Capacity";
    case "tire-size": return "Tire Size & Pressure";
    case "wiper-size": return "Wiper Blade Size";
    case "battery-size": return "Battery Size";
    case "bulb-type": return "Headlight Bulb Type";
    case "filters": return "Air & Cabin Filters";
    case "coolant": return "Coolant Type";
    case "lug-nut-torque": return "Lug Nut Torque Specs";
  }
}

/** TARGET phrasing per spec, lowercase for sentences/anchors. */
export function specPhrase(slug: SpecSlug): string {
  return specLabel(slug).toLowerCase();
}

/** Anchor text for linking UP from a spec page to its hub. */
export function specHubAnchor(slug: SpecSlug): string {
  switch (slug) {
    case "oil-capacity": return "oil type & capacity by car";
    case "tire-size": return "tire size & pressure by car";
    case "wiper-size": return "wiper blade size chart";
    case "battery-size": return "battery group size chart";
    case "bulb-type": return "headlight bulb type by car";
    case "filters": return "air & cabin filter part numbers by car";
    case "coolant": return "coolant type by car";
    case "lug-nut-torque": return "lug nut torque specs by car";
  }
}

/** Prominent TARGET hub/guide links (homepage). Anchors are the exact
 *  TARGET phrases from the Semrush research. */
export const targetHubLinks: { href: string; anchor: string; blurb: string }[] = [
  { href: "/specs/battery-size/", anchor: "Battery group size chart", blurb: "Group size for every car in the library, by year and engine." },
  { href: "/specs/wiper-size/", anchor: "Wiper blade size chart", blurb: "Driver and passenger blade lengths, so you buy the right pair first time." },
  { href: "/specs/lug-nut-torque/", anchor: "Lug nut torque specs", blurb: "Wheel nut torque in ft-lb for each model, from the manual." },
  { href: "/guides/how-to-read-your-tire-size/", anchor: "How to read your tire size", blurb: "What 215/55R17 actually means, number by number." },
  { href: "/specs/tire-size/", anchor: "Tire size by car", blurb: "Factory tire sizes and pressures by year, trim and engine." },
  { href: "/specs/oil-capacity/", anchor: "Oil type & capacity by car", blurb: "The right grade and how many quarts, per engine." },
];

/** True for EVs with no engine oil (Tesla Model Y in this library). */
export function isElectricNoOil(veh: Vehicle): boolean {
  return veh.engines.every((e) =>
    /not applicable|no engine oil/i.test(e.specs.oilType.value),
  );
}

/** Internal-link text for a vehicle's spec page, TARGET phrasing. */
export function specLinkText(veh: Vehicle, slug: SpecSlug): string {
  const name = vehicleName(veh);
  if (slug === "oil-capacity" && isElectricNoOil(veh)) {
    return `${name}: no engine oil (electric)`;
  }
  return `${name} ${specPhrase(slug)}`;
}

const verified = (r: SpecRecord) => r.status === "verified";
const shortEngine = (e: Engine) =>
  e.name
    .replace(/\s*\(.*\)\s*/, "")
    .replace(/\s+(4-cylinder|gas|I4)\b/g, "")
    .trim();

/** Short verified answer snippet for one engine, or null. Only values
 *  present in the verified record text are ever returned. */
function engineSnippet(engine: Engine, slug: SpecSlug): string | null {
  const s = engine.specs;
  switch (slug) {
    case "oil-capacity": {
      const grade = verified(s.oilType) ? s.oilType.value.match(/\b(\d{1,2}W-\d{2})\b/)?.[1] : undefined;
      const qtValues = verified(s.oilCapacityWithFilter)
        ? [...new Set(
            [...s.oilCapacityWithFilter.value.matchAll(/(\d+(?:\.\d+)?(?:-\d+\/\d+)?)\s*(?:US\s*)?qt\b/gi)]
              .map((m) => m[1]),
          )]
        : [];
      // FWD/AWD-style split capacities: grade only, full split on the page.
      const qt = qtValues.length === 1 ? qtValues[0] : undefined;
      if (grade && qt) return `${grade}, ${qt} qt`;
      if (grade) return grade;
      if (qt) return `${qt} qt`;
      return null;
    }
    case "tire-size": {
      const sizes = verified(s.tireSizes)
        ? [...new Set([...s.tireSizes.value.matchAll(/(?:LT|P)?(\d{3}\/\d{2}R\d{2})\b/g)].map((m) => m[1]))]
        : [];
      // Pressure range across trims, spare excluded.
      const psi = verified(s.tirePressure)
        ? [...new Set(
            [...s.tirePressure.value.replace(/spare[^·;]*/gi, "").matchAll(/(\d+)\s*psi/gi)]
              .map((m) => Number(m[1])),
          )].sort((a, b) => a - b)
        : [];
      const pressure = psi.length === 0 ? null
        : psi.length === 1 ? `${psi[0]} PSI`
        : `${psi[0]}–${psi[psi.length - 1]} PSI`;
      const size = sizes.length === 0 ? null
        : sizes.length === 1 ? sizes[0]
        : `${sizes[0]} by trim`;
      if (size && pressure) return `${size}, ${pressure}`;
      return size ?? pressure;
    }
    case "wiper-size": {
      const d = verified(s.wiperDriver) ? s.wiperDriver.value.match(/^([\d.]+)\s*in\b/)?.[1] : undefined;
      const p = verified(s.wiperPassenger) ? s.wiperPassenger.value.match(/^([\d.]+)\s*in\b/)?.[1] : undefined;
      if (d && p) return `${d}-in driver, ${p}-in passenger`;
      if (d) return `${d}-in driver`;
      return null;
    }
    case "battery-size": {
      if (!verified(s.batteryGroup)) return null;
      const v = s.batteryGroup.value;
      const group = v.match(/Group\s+([0-9]{2}[A-Z]?|H[0-9])\b/i)?.[1];
      if (group) return `Group ${group.toUpperCase()}`;
      const ln = v.match(/\b(LN\d)\b/)?.[1];
      if (ln) return `${ln} case`;
      if (/12V/.test(v) && /15\.5V/.test(v)) return "12V / 15.5V low-voltage";
      const h = v.match(/\b(H[4-8])\b/)?.[1];
      if (h) return `Group ${h}`;
      return null;
    }
    case "bulb-type": {
      if (!verified(s.bulbLowBeam)) return null;
      const v = s.bulbLowBeam.value;
      const code = v.match(/\b(H\d{1,2}|900\d|HB\d|D\dS)\b/)?.[1];
      const led = /\bLED\b/.test(v);
      if (code && led) return `${code} or LED low beam by trim`;
      if (code) return `${code} low beam`;
      if (led) return /sealed|integrated|no replaceable/i.test(v)
        ? "LED low beam (sealed unit)"
        : "LED low beam";
      return null;
    }
    case "filters": {
      if (!verified(s.airFilter)) return null;
      const part = s.airFilter.value.match(/\b([A-Z0-9]{3,}-[A-Z0-9-]{3,}|[A-Z]{1,3}-?\d{4,})\b/)?.[1];
      return part ? `${part} air filter` : null;
    }
    case "coolant": {
      if (!verified(s.coolantType)) return null;
      const v = s.coolantType.value;
      if (/honda/i.test(v) && /type\s*2/i.test(v)) return "Honda Type 2";
      if (/toyota super long life/i.test(v)) return "Toyota Super Long Life";
      if (/dex-cool/i.test(v)) return "DEX-COOL";
      if (/motorcraft yellow/i.test(v)) return "Motorcraft Yellow";
      if (/motorcraft orange/i.test(v)) return "Motorcraft Orange";
      if (/mopar/i.test(v)) return "Mopar OAT (10-year)";
      if (/nissan long life/i.test(v)) return "Nissan Long Life (blue)";
      if (/battery coolant/i.test(v)) return "Battery coolant (lifetime)";
      return null;
    }
    case "lug-nut-torque": {
      if (!verified(s.lugTorque)) return null;
      const values = [...new Set(
        [...s.lugTorque.value.matchAll(/(\d+)\s*(?:ft-lb|lb-ft|lbf-ft|ft-lbf|ft·lbf|lbf·ft)/gi)]
          .map((m) => Number(m[1])),
      )].sort((a, b) => a - b);
      if (values.length === 0) return null;
      return values.length === 1
        ? `${values[0]} ft-lb`
        : `${values[0]}–${values[values.length - 1]} ft-lb by wheel`;
    }
  }
}

/** Distinct verified snippets across engines (nulls dropped). */
function distinctSnippets(veh: Vehicle, slug: SpecSlug): (string | null)[] {
  return veh.engines.map((e) => engineSnippet(e, slug));
}

function shortSource(record: SpecRecord, makeName: string): string {
  const src = record.source;
  if (/owner'?s? manual/i.test(src)) return `the ${makeName} owner's manual`;
  if (/catalog|fitment/i.test(src)) return `the ${makeName} parts catalog`;
  if (/newsroom/i.test(src)) return `the ${makeName} Newsroom`;
  if (/technical specifications/i.test(src)) return `${makeName} technical specifications`;
  const head = src.split(/[:,(]/)[0].trim();
  return head.length > 40 ? `${head.slice(0, 40).trim()}…` : head;
}

export interface SpecSeo {
  title: string;
  h1: string;
  description: string;
  hubAnchor: string;
}

/**
 * Title / H1 / meta description for a spec page, built around the
 * TARGET phrase for that spec. Single shared verified answer goes in
 * the title for CTR; differing per-engine answers keep the title clean
 * and are spelled out in the description instead.
 */
export function specSeo(veh: Vehicle, slug: SpecSlug): SpecSeo {
  const model = modelById(veh.modelId)!;
  const make = makeById(model.makeId)!;
  const name = vehicleName(veh);
  const label = specLabel(slug);
  const phrase = specPhrase(slug);
  const source = specSource(veh, slug);
  const trust = source.status === "verified"
    ? `Checked ${source.lastChecked} against ${shortSource(source, make.name)}.`
    : "We show the gap instead of guessing.";

  // Tesla Model Y: no fake oil keyword focus. Honest title that points
  // at the TARGET specs an EV owner actually looks up.
  if (slug === "oil-capacity" && isElectricNoOil(veh)) {
    return {
      title: `${name}: No Engine Oil — See Tire Size & Battery`,
      h1: `${name} has no engine oil`,
      description:
        `The ${name} is electric — no engine oil to change. ` +
        `See its tire size & pressure, battery and torque specs instead. ${trust}`,
      hubAnchor: specHubAnchor(slug),
    };
  }

  const snippets = distinctSnippets(veh, slug);
  const unique = [...new Set(snippets.filter((x): x is string => Boolean(x)))];
  const shared = unique.length === 1 && snippets.every(Boolean) ? unique[0] : null;

  const base = slug === "battery-size" && shared?.startsWith("Group ")
    ? `${name} Battery Size (${shared})`
    : `${name} ${label}`;
  let title = base;
  if (shared && !(slug === "battery-size" && shared.startsWith("Group "))) {
    const candidate = `${base}: ${shared}`;
    // Keep titles reasonably short; drop the "by trim" qualifier first,
    // then the value itself, rather than publishing a truncated title.
    if (candidate.length <= 72) title = candidate;
    else if (shared.includes(" by trim, ") && `${base}: ${shared.split(", ")[0]}`.length <= 72) {
      title = `${base}: ${shared.split(", ")[0]}`;
    } else if (candidate.replace(" by trim", "").length <= 72) {
      title = candidate.replace(" by trim", "");
    }
  }

  // Answer-first description with the TARGET phrase used naturally.
  let answer: string;
  if (unique.length === 0) {
    answer = specStatus(veh, slug) === "verified"
      ? `${name} ${phrase} by engine and trim — verified figures and sources on the page.`
      : `${name} ${phrase}: not verified yet. Check your owner's manual for the figure for your exact trim.`;
  } else if (shared) {
    answer = slug === "battery-size" && shared.startsWith("Group ")
      ? `The ${name} takes a ${shared} battery. Match the group size and terminal layout first.`
      : `${name} ${phrase}: ${shared}.`;
  } else {
    const entries = veh.engines
      .map((e, i) => (snippets[i] ? `${shortEngine(e)}: ${snippets[i]}` : null))
      .filter((x): x is string => Boolean(x));
    const head = `${name} ${phrase} by engine — `;
    const included: string[] = [];
    for (const entry of entries) {
      const restAfter = entries.length - included.length - 1;
      const suffix = restAfter > 0 ? `; +${restAfter} more engine${restAfter === 1 ? "" : "s"} on the page` : "";
      const trial = `${head}${[...included, entry].join("; ")}${suffix}. ${trust}`;
      if (included.length > 0 && trial.length > 168) break;
      included.push(entry);
    }
    const rest = entries.length - included.length;
    answer = rest > 0
      ? `${head}${included.join("; ")}; +${rest} more engine${rest === 1 ? "" : "s"} on the page.`
      : `${head}${included.join("; ")}.`;
  }
  const description = `${answer} ${trust}`;

  return { title, h1: base, description, hubAnchor: specHubAnchor(slug) };
}
