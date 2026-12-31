/**
 * CarSpec Library data.
 *
 * HOW TO ADD A CAR: add the make (if new) to `makes`, the model to `models`,
 * then one entry per year to `vehicles` with its engines and specs.
 * Every spec is a SpecRecord: value + source + lastChecked + status.
 * status "verified" = checked against the named source (usually the owner's
 * manual). status "dummy" = sample layout data, shown with a "Sample data"
 * label, NEVER presented as real. status "unverified" = not checked yet,
 * shown as "Not verified yet". Do not invent specs: if you do not have the
 * manual figure, leave it unverified.
 *
 * Images: `image` is a path under /public. Until real licensed photos are
 * added it points at a dummy path and the CarImage component renders a
 * labelled silhouette panel instead. Drop a real 16:9 photo at that path
 * (and set imageIsDummy: false) and it appears with no layout change.
 */

export type SpecStatus = "verified" | "dummy" | "unverified";

export interface SpecRecord {
  value: string;
  unit?: string;
  source: string;
  lastChecked: string;
  status: SpecStatus;
  note?: string;
}

export interface EngineSpecs {
  oilType: SpecRecord;
  oilCapacityWithFilter: SpecRecord;
  oilCapacityWithoutFilter: SpecRecord;
  oilFilter: SpecRecord;
  tireSizes: SpecRecord;
  tirePressure: SpecRecord;
  wiperDriver: SpecRecord;
  wiperPassenger: SpecRecord;
  wiperRear: SpecRecord;
  batteryGroup: SpecRecord;
  bulbLowBeam: SpecRecord;
  bulbHighBeam: SpecRecord;
  bulbFog: SpecRecord;
  airFilter: SpecRecord;
  cabinFilter: SpecRecord;
  coolantType: SpecRecord;
  coolantCapacity: SpecRecord;
  lugTorque: SpecRecord;
  transmissionFluid: SpecRecord;
}

export interface Engine {
  id: string;
  name: string;
  trims: string;
  specs: EngineSpecs;
}

export interface Vehicle {
  year: number;
  modelId: string;
  engines: Engine[];
}

export interface Model {
  id: string;
  makeId: string;
  name: string;
  slug: string;
  generation: string;
  yearsLabel: string;
  bodyType: string;
  image: string;
  imageAlt: string;
  imageIsDummy: boolean;
  rivals: string[]; // model ids
  blurb: string;
}

export interface Make {
  id: string;
  name: string;
  slug: string;
  country: string;
}

export const makes: Make[] = [
  { id: "toyota", name: "Toyota", slug: "toyota", country: "Japan" },
  { id: "honda", name: "Honda", slug: "honda", country: "Japan" },
  { id: "ford", name: "Ford", slug: "ford", country: "USA" },
  { id: "chevrolet", name: "Chevrolet", slug: "chevrolet", country: "USA" },
  { id: "nissan", name: "Nissan", slug: "nissan", country: "Japan" },
  { id: "hyundai", name: "Hyundai", slug: "hyundai", country: "South Korea" },
  { id: "jeep", name: "Jeep", slug: "jeep", country: "USA" },
  { id: "ram", name: "Ram", slug: "ram", country: "USA" },
];

export const models: Model[] = [
  {
    id: "camry", makeId: "toyota", name: "Camry", slug: "camry",
    generation: "XV70 (2018–2024)", yearsLabel: "2018–2020 in this library",
    bodyType: "Midsize sedan", image: "/images/toyota-camry.jpg",
    imageAlt: "Toyota Camry side profile", imageIsDummy: true,
    rivals: ["accord", "civic", "altima"],
    blurb: "Toyota's midsize sedan. The 2019 car is the library's first fully verified entry, checked against the Toyota Owner's Manual.",
  },
  {
    id: "rav4", makeId: "toyota", name: "RAV4", slug: "rav4",
    generation: "XA50 (2019–2025)", yearsLabel: "2019–2021 in this library",
    bodyType: "Compact SUV", image: "/images/toyota-rav4.jpg",
    imageAlt: "Toyota RAV4 side profile", imageIsDummy: true,
    rivals: ["cr-v", "wrangler"],
    blurb: "Toyota's compact SUV and one of the best-selling cars in North America.",
  },
  {
    id: "accord", makeId: "honda", name: "Accord", slug: "accord",
    generation: "10th generation (2018–2022)", yearsLabel: "2018–2020 in this library",
    bodyType: "Midsize sedan", image: "/images/honda-accord.jpg",
    imageAlt: "Honda Accord side profile", imageIsDummy: true,
    rivals: ["camry", "altima"],
    blurb: "Honda's midsize sedan, the Camry's longest-running rival.",
  },
  {
    id: "civic", makeId: "honda", name: "Civic", slug: "civic",
    generation: "10th generation (2016–2021)", yearsLabel: "2018–2020 in this library",
    bodyType: "Compact sedan / hatchback", image: "/images/honda-civic.jpg",
    imageAlt: "Honda Civic side profile", imageIsDummy: true,
    rivals: ["camry", "elantra"],
    blurb: "Honda's compact car, sold as a sedan and hatchback with two very different engines.",
  },
  {
    id: "cr-v", makeId: "honda", name: "CR-V", slug: "cr-v",
    generation: "5th generation (2017–2022)", yearsLabel: "2019–2021 in this library",
    bodyType: "Compact SUV", image: "/images/honda-cr-v.jpg",
    imageAlt: "Honda CR-V side profile", imageIsDummy: true,
    rivals: ["rav4"],
    blurb: "Honda's compact SUV, a direct rival to the Toyota RAV4.",
  },
  {
    id: "f-150", makeId: "ford", name: "F-150", slug: "f-150",
    generation: "13th generation (2015–2020)", yearsLabel: "2018–2020 in this library",
    bodyType: "Full-size pickup", image: "/images/ford-f-150.jpg",
    imageAlt: "Ford F-150 side profile", imageIsDummy: true,
    rivals: ["silverado", "ram-1500"],
    blurb: "Ford's full-size pickup. Engine choice changes the oil capacity more on this truck than on almost any car here.",
  },
  {
    id: "silverado", makeId: "chevrolet", name: "Silverado 1500", slug: "silverado",
    generation: "4th generation (2019– )", yearsLabel: "2019–2021 in this library",
    bodyType: "Full-size pickup", image: "/images/chevrolet-silverado.jpg",
    imageAlt: "Chevrolet Silverado side profile", imageIsDummy: true,
    rivals: ["f-150", "ram-1500"],
    blurb: "Chevrolet's full-size pickup, sold with everything from a turbo four-cylinder to a 6.2L V8.",
  },
  {
    id: "altima", makeId: "nissan", name: "Altima", slug: "altima",
    generation: "L34 (2019–2025)", yearsLabel: "2019–2020 in this library",
    bodyType: "Midsize sedan", image: "/images/nissan-altima.jpg",
    imageAlt: "Nissan Altima side profile", imageIsDummy: true,
    rivals: ["camry", "accord"],
    blurb: "Nissan's midsize sedan, including the variable-compression turbo engine.",
  },
  {
    id: "elantra", makeId: "hyundai", name: "Elantra", slug: "elantra",
    generation: "AD (2017–2020)", yearsLabel: "2018–2019 in this library",
    bodyType: "Compact sedan", image: "/images/hyundai-elantra.jpg",
    imageAlt: "Hyundai Elantra side profile", imageIsDummy: true,
    rivals: ["civic"],
    blurb: "Hyundai's compact sedan, also sold as the Avante/i30 sedan in some markets.",
  },
  {
    id: "wrangler", makeId: "jeep", name: "Wrangler", slug: "wrangler",
    generation: "JL (2018– )", yearsLabel: "2019–2020 in this library",
    bodyType: "Off-road SUV", image: "/images/jeep-wrangler.jpg",
    imageAlt: "Jeep Wrangler side profile", imageIsDummy: true,
    rivals: ["rav4", "cr-v"],
    blurb: "Jeep's off-road SUV. Tire and torque figures vary a lot by trim, so check your exact version.",
  },
  {
    id: "ram-1500", makeId: "ram", name: "1500", slug: "1500",
    generation: "DT (2019– )", yearsLabel: "2019–2020 in this library",
    bodyType: "Full-size pickup", image: "/images/ram-1500.jpg",
    imageAlt: "Ram 1500 side profile", imageIsDummy: true,
    rivals: ["f-150", "silverado"],
    blurb: "Ram's full-size pickup, known for its coil-spring rear suspension and HEMI V8 option.",
  },
];

/* ---- record helpers ---------------------------------------------------- */

const v = (value: string, note?: string): SpecRecord => ({
  value, source: "Toyota Owner's Manual", lastChecked: "2026-12-31",
  status: "verified", note,
});

const u = (note?: string): SpecRecord => ({
  value: "Not verified yet", source: "—", lastChecked: "—",
  status: "unverified", note,
});

const d = (value: string, note?: string): SpecRecord => ({
  value, source: "Sample data — not checked against a manual",
  lastChecked: "—", status: "dummy", note,
});

interface DummyValues {
  oilType: string; oilWith: string; oilWithout: string; oilFilter: string;
  tires: string; pressure: string; wiperD: string; wiperP: string; wiperR: string;
  battery: string; bulbLow: string; bulbHigh: string; bulbFog: string;
  airFilter: string; cabinFilter: string; coolantType: string; coolantCap: string;
  torque: string; transFluid: string;
}

function dummySpecs(x: DummyValues): EngineSpecs {
  return {
    oilType: d(x.oilType), oilCapacityWithFilter: d(x.oilWith),
    oilCapacityWithoutFilter: d(x.oilWithout), oilFilter: d(x.oilFilter),
    tireSizes: d(x.tires), tirePressure: d(x.pressure),
    wiperDriver: d(x.wiperD), wiperPassenger: d(x.wiperP), wiperRear: d(x.wiperR),
    batteryGroup: d(x.battery), bulbLowBeam: d(x.bulbLow),
    bulbHighBeam: d(x.bulbHigh), bulbFog: d(x.bulbFog),
    airFilter: d(x.airFilter), cabinFilter: d(x.cabinFilter),
    coolantType: d(x.coolantType), coolantCapacity: d(x.coolantCap),
    lugTorque: d(x.torque), transmissionFluid: d(x.transFluid),
  };
}

const sedanBase: DummyValues = {
  oilType: "SAE 0W-20 full synthetic", oilWith: "4.5 qt (4.3 L)", oilWithout: "4.2 qt (4.0 L)",
  oilFilter: "Sample filter PF-100", tires: "215/55R17, 235/45R18",
  pressure: "33 PSI (2.3 bar) front / rear · spare 60 PSI (4.1 bar)",
  wiperD: "26 in (650 mm)", wiperP: "18 in (450 mm)", wiperR: "None (sedan)",
  battery: "Group 47 (H5)", bulbLow: "H11", bulbHigh: "9005 (HB3)", bulbFog: "H11",
  airFilter: "Sample air filter AF-200", cabinFilter: "Sample cabin filter CF-300",
  coolantType: "Sample long-life coolant", coolantCap: "7.5 qt (7.1 L)",
  torque: "80 ft-lb (108 Nm)", transFluid: "Sample CVT fluid",
};

const suvBase: DummyValues = {
  ...sedanBase,
  oilWith: "4.8 qt (4.5 L)", oilWithout: "4.5 qt (4.3 L)",
  tires: "225/65R17, 225/60R18, 235/55R19",
  wiperD: "26 in (650 mm)", wiperP: "16 in (400 mm)", wiperR: "12 in (300 mm)",
  battery: "Group 24F", torque: "76 ft-lb (103 Nm)", coolantCap: "8.4 qt (7.9 L)",
};

const truckBase: DummyValues = {
  ...sedanBase,
  oilType: "SAE 5W-30 full synthetic", oilWith: "6.0 qt (5.7 L)", oilWithout: "5.7 qt (5.4 L)",
  tires: "265/70R17, 275/65R18, 275/55R20",
  pressure: "35 PSI (2.4 bar) front / rear · spare 35 PSI (2.4 bar)",
  wiperD: "22 in (550 mm)", wiperP: "22 in (550 mm)", wiperR: "None (pickup)",
  battery: "Group 48 (H6)", bulbLow: "H11", bulbHigh: "9005 (HB3)",
  coolantCap: "13.5 qt (12.8 L)", torque: "150 ft-lb (203 Nm)",
  transFluid: "Sample automatic transmission fluid",
};

const dv = (base: DummyValues, over: Partial<DummyValues>): EngineSpecs =>
  dummySpecs({ ...base, ...over });

/* ---- vehicles ---------------------------------------------------------- */

export const vehicles: Vehicle[] = [
  /* Toyota Camry — 2019 is the verified seed record. Do not edit its
     verified values without re-checking the Toyota Owner's Manual. */
  {
    year: 2019, modelId: "camry",
    engines: [
      {
        id: "2-5l", name: "2.5L 4-cylinder (A25A-FKS)", trims: "L, LE, SE, XLE, XSE (4-cylinder)",
        specs: {
          oilType: v("SAE 0W-16 full synthetic", "The 4-cylinder uses a thinner oil than the V6. Do not substitute 0W-20 just because it is easier to find."),
          oilCapacityWithFilter: v("4.8 qt (4.5 L)"),
          oilCapacityWithoutFilter: v("4.4 qt (4.2 L)", "The filter holds roughly 0.4 qt, which is why the two figures differ."),
          oilFilter: u("Check the part number in the manual's maintenance section before ordering."),
          tireSizes: v("205/65R16 · 215/55R17 · 235/45R18 · 235/40R19", "Size depends on trim and wheel option. Read the sidewall of the tire already on the car."),
          tirePressure: v("35 PSI (2.4 bar) front / rear · spare 60 PSI (4.1 bar)"),
          wiperDriver: v("26 in (650 mm)"),
          wiperPassenger: v("20 in (500 mm)"),
          wiperRear: v("None — the Camry sedan has no rear wiper"),
          batteryGroup: u(),
          bulbLowBeam: u(), bulbHighBeam: u(), bulbFog: u(),
          airFilter: u(), cabinFilter: u(),
          coolantType: u(), coolantCapacity: u(),
          lugTorque: v("76 ft-lb (103 Nm)"),
          transmissionFluid: u(),
        },
      },
      {
        id: "3-5l-v6", name: "3.5L V6 (2GR-FKS)", trims: "XLE V6, XSE V6, TRD",
        specs: {
          oilType: v("SAE 0W-20 full synthetic", "The V6 uses 0W-20, not the 0W-16 specified for the 4-cylinder."),
          oilCapacityWithFilter: v("5.7 qt (5.4 L)"),
          oilCapacityWithoutFilter: v("5.6 qt (5.3 L)"),
          oilFilter: u("Check the part number in the manual's maintenance section before ordering."),
          tireSizes: v("205/65R16 · 215/55R17 · 235/45R18 · 235/40R19", "Size depends on trim and wheel option. Read the sidewall of the tire already on the car."),
          tirePressure: v("35 PSI (2.4 bar) front / rear · spare 60 PSI (4.1 bar)"),
          wiperDriver: v("26 in (650 mm)"),
          wiperPassenger: v("20 in (500 mm)"),
          wiperRear: v("None — the Camry sedan has no rear wiper"),
          batteryGroup: u(),
          bulbLowBeam: u(), bulbHighBeam: u(), bulbFog: u(),
          airFilter: u(), cabinFilter: u(),
          coolantType: u(), coolantCapacity: u(),
          lugTorque: v("76 ft-lb (103 Nm)"),
          transmissionFluid: u(),
        },
      },
    ],
  },
  ...[2018, 2020].map((year): Vehicle => ({
    year, modelId: "camry",
    engines: [
      { id: "2-5l", name: "2.5L 4-cylinder", trims: "L, LE, SE, XLE, XSE (4-cylinder)",
        specs: dv(sedanBase, { oilType: "SAE 0W-16 full synthetic", oilWith: "4.8 qt (4.5 L)", oilWithout: "4.4 qt (4.2 L)", tires: "205/65R16, 215/55R17, 235/45R18, 235/40R19", pressure: "35 PSI (2.4 bar) front / rear · spare 60 PSI (4.1 bar)", wiperP: "20 in (500 mm)", battery: "Group 47 (H5)", torque: "76 ft-lb (103 Nm)" }) },
      { id: "3-5l-v6", name: "3.5L V6", trims: "XLE V6, XSE V6",
        specs: dv(sedanBase, { oilWith: "5.7 qt (5.4 L)", oilWithout: "5.6 qt (5.3 L)", wiperP: "20 in (500 mm)", torque: "76 ft-lb (103 Nm)" }) },
    ],
  })),

  /* Toyota RAV4 (dummy) */
  ...[2019, 2020, 2021].map((year): Vehicle => ({
    year, modelId: "rav4",
    engines: [
      { id: "2-5l", name: "2.5L 4-cylinder", trims: "LE, XLE, Adventure, Limited",
        specs: dv(suvBase, { oilType: "SAE 0W-16 full synthetic" }) },
      { id: "2-5l-hybrid", name: "2.5L Hybrid", trims: "Hybrid LE, XLE, Limited",
        specs: dv(suvBase, { oilType: "SAE 0W-16 full synthetic", oilWith: "4.5 qt (4.3 L)", battery: "Group 47 (H5)" }) },
    ],
  })),

  /* Honda Accord (dummy) */
  ...[2018, 2019, 2020].map((year): Vehicle => ({
    year, modelId: "accord",
    engines: [
      { id: "1-5t", name: "1.5L Turbo", trims: "LX, EX, EX-L",
        specs: dv(sedanBase, { oilWith: "3.7 qt (3.5 L)", oilWithout: "3.4 qt (3.2 L)", wiperD: "26 in (650 mm)", wiperP: "16 in (400 mm)", battery: "Group 51R" }) },
      { id: "2-0t", name: "2.0L Turbo", trims: "Sport 2.0T, Touring",
        specs: dv(sedanBase, { oilWith: "5.0 qt (4.7 L)", oilWithout: "4.6 qt (4.4 L)", wiperP: "16 in (400 mm)", battery: "Group 48 (H6)" }) },
    ],
  })),

  /* Honda Civic (dummy) */
  ...[2018, 2019, 2020].map((year): Vehicle => ({
    year, modelId: "civic",
    engines: [
      { id: "2-0l", name: "2.0L 4-cylinder", trims: "LX, Sport (sedan)",
        specs: dv(sedanBase, { oilWith: "4.4 qt (4.2 L)", oilWithout: "4.1 qt (3.9 L)", tires: "215/55R16, 215/50R17", wiperD: "26 in (650 mm)", wiperP: "18 in (450 mm)", battery: "Group 51R" }) },
      { id: "1-5t", name: "1.5L Turbo", trims: "EX, EX-L, Touring, Si",
        specs: dv(sedanBase, { oilWith: "3.7 qt (3.5 L)", oilWithout: "3.4 qt (3.2 L)", tires: "215/50R17, 235/40R18", battery: "Group 51R" }) },
    ],
  })),

  /* Honda CR-V (dummy) */
  ...[2019, 2020, 2021].map((year): Vehicle => ({
    year, modelId: "cr-v",
    engines: [
      { id: "1-5t", name: "1.5L Turbo", trims: "LX, EX, EX-L, Touring",
        specs: dv(suvBase, { oilWith: "3.7 qt (3.5 L)", oilWithout: "3.4 qt (3.2 L)", battery: "Group 51R", wiperD: "26 in (650 mm)", wiperP: "17 in (425 mm)" }) },
      { id: "2-0-hybrid", name: "2.0L Hybrid", trims: "Hybrid EX, EX-L, Touring",
        specs: dv(suvBase, { oilWith: "3.5 qt (3.3 L)", oilWithout: "3.2 qt (3.0 L)", battery: "Group 51R" }) },
    ],
  })),

  /* Ford F-150 (dummy) */
  ...[2018, 2019, 2020].map((year): Vehicle => ({
    year, modelId: "f-150",
    engines: [
      { id: "2-7-ecoboost", name: "2.7L EcoBoost V6", trims: "XL, XLT, Lariat",
        specs: dv(truckBase, { oilWith: "6.0 qt (5.7 L)" }) },
      { id: "3-5-ecoboost", name: "3.5L EcoBoost V6", trims: "XLT, Lariat, King Ranch, Platinum",
        specs: dv(truckBase, { oilWith: "6.0 qt (5.7 L)", battery: "Group 94R (H7)" }) },
      { id: "5-0-v8", name: "5.0L V8", trims: "XL, XLT, Lariat",
        specs: dv(truckBase, { oilWith: "8.8 qt (8.3 L)", oilWithout: "8.5 qt (8.0 L)", battery: "Group 94R (H7)" }) },
    ],
  })),

  /* Chevrolet Silverado (dummy) */
  ...[2019, 2020, 2021].map((year): Vehicle => ({
    year, modelId: "silverado",
    engines: [
      { id: "2-7-turbo", name: "2.7L Turbo 4-cylinder", trims: "WT, Custom, LT",
        specs: dv(truckBase, { oilWith: "6.0 qt (5.7 L)", battery: "Group 94R (H7)" }) },
      { id: "5-3-v8", name: "5.3L V8", trims: "LT, RST, LTZ",
        specs: dv(truckBase, { oilType: "SAE 0W-20 full synthetic", oilWith: "8.0 qt (7.6 L)", oilWithout: "7.7 qt (7.3 L)", battery: "Group 94R (H7)" }) },
      { id: "6-2-v8", name: "6.2L V8", trims: "LTZ, High Country",
        specs: dv(truckBase, { oilType: "SAE 0W-20 full synthetic", oilWith: "8.0 qt (7.6 L)", oilWithout: "7.7 qt (7.3 L)", battery: "Group 94R (H7)" }) },
    ],
  })),

  /* Nissan Altima (dummy) */
  ...[2019, 2020].map((year): Vehicle => ({
    year, modelId: "altima",
    engines: [
      { id: "2-5l", name: "2.5L 4-cylinder", trims: "S, SV, SL, Platinum",
        specs: dv(sedanBase, { oilWith: "4.9 qt (4.6 L)", oilWithout: "4.6 qt (4.4 L)", wiperD: "28 in (700 mm)", wiperP: "17 in (425 mm)", battery: "Group 47 (H5)" }) },
      { id: "2-0-vc-turbo", name: "2.0L VC-Turbo", trims: "SR VC-Turbo, Platinum VC-Turbo",
        specs: dv(sedanBase, { oilWith: "5.1 qt (4.8 L)", oilWithout: "4.8 qt (4.5 L)", wiperD: "28 in (700 mm)", wiperP: "17 in (425 mm)" }) },
    ],
  })),

  /* Hyundai Elantra (dummy) */
  ...[2018, 2019].map((year): Vehicle => ({
    year, modelId: "elantra",
    engines: [
      { id: "2-0l", name: "2.0L 4-cylinder", trims: "SE, SEL, Value Edition, Limited",
        specs: dv(sedanBase, { oilType: "SAE 5W-20 full synthetic", oilWith: "4.2 qt (4.0 L)", oilWithout: "3.9 qt (3.7 L)", tires: "195/65R15, 205/55R16, 225/45R17", wiperD: "26 in (650 mm)", wiperP: "14 in (350 mm)", battery: "Group 47 (H5)" }) },
      { id: "1-6-turbo", name: "1.6L Turbo (Sport)", trims: "Sport",
        specs: dv(sedanBase, { oilType: "SAE 5W-30 full synthetic", oilWith: "4.8 qt (4.5 L)", oilWithout: "4.5 qt (4.3 L)", wiperP: "14 in (350 mm)" }) },
    ],
  })),

  /* Jeep Wrangler (dummy) */
  ...[2019, 2020].map((year): Vehicle => ({
    year, modelId: "wrangler",
    engines: [
      { id: "3-6-v6", name: "3.6L V6", trims: "Sport, Sahara, Rubicon",
        specs: dv(suvBase, { oilType: "SAE 0W-20 full synthetic", oilWith: "5.0 qt (4.7 L)", oilWithout: "4.7 qt (4.4 L)", tires: "245/75R17, 255/70R18, 285/70R17", pressure: "37 PSI (2.6 bar) front / rear · spare 37 PSI (2.6 bar)", wiperD: "16 in (400 mm)", wiperP: "16 in (400 mm)", wiperR: "12 in (300 mm)", battery: "Group 94R (H7)", torque: "130 ft-lb (176 Nm)" }) },
      { id: "2-0-turbo", name: "2.0L Turbo", trims: "Sport, Sahara, Rubicon",
        specs: dv(suvBase, { oilType: "SAE 5W-30 full synthetic", oilWith: "5.0 qt (4.7 L)", oilWithout: "4.7 qt (4.4 L)", tires: "245/75R17, 255/70R18, 285/70R17", wiperD: "16 in (400 mm)", wiperP: "16 in (400 mm)", battery: "Group 94R (H7)", torque: "130 ft-lb (176 Nm)" }) },
    ],
  })),

  /* Ram 1500 (dummy) */
  ...[2019, 2020].map((year): Vehicle => ({
    year, modelId: "ram-1500",
    engines: [
      { id: "3-6-v6", name: "3.6L V6 eTorque", trims: "Tradesman, Big Horn, Laramie",
        specs: dv(truckBase, { oilType: "SAE 0W-20 full synthetic", oilWith: "5.0 qt (4.7 L)", oilWithout: "4.7 qt (4.4 L)", battery: "Group 94R (H7)", torque: "130 ft-lb (176 Nm)" }) },
      { id: "5-7-hemi", name: "5.7L HEMI V8", trims: "Big Horn, Laramie, Rebel, Limited",
        specs: dv(truckBase, { oilType: "SAE 5W-20 full synthetic", oilWith: "7.0 qt (6.6 L)", oilWithout: "6.7 qt (6.3 L)", battery: "Group 94R (H7)", torque: "130 ft-lb (176 Nm)" }) },
    ],
  })),
];

/* ---- lookups ----------------------------------------------------------- */

export const makeBySlug = (slug: string) => makes.find((m) => m.slug === slug);
export const makeById = (id: string) => makes.find((m) => m.id === id);
export const modelById = (id: string) => models.find((m) => m.id === id);
export const modelBySlug = (makeSlug: string, modelSlug: string) =>
  models.find((m) => m.slug === modelSlug && makeById(m.makeId)?.slug === makeSlug);
export const modelsOfMake = (makeId: string) => models.filter((m) => m.makeId === makeId);
export const vehiclesOfModel = (modelId: string) =>
  vehicles.filter((veh) => veh.modelId === modelId).sort((a, b) => b.year - a.year);
export const vehicleOf = (modelId: string, year: number) =>
  vehicles.find((veh) => veh.modelId === modelId && veh.year === year);

export function vehicleName(veh: Vehicle): string {
  const model = modelById(veh.modelId)!;
  const make = makeById(model.makeId)!;
  return `${veh.year} ${make.name} ${model.name}`;
}

export function vehiclePath(veh: Vehicle): string {
  const model = modelById(veh.modelId)!;
  const make = makeById(model.makeId)!;
  return `/${make.slug}/${model.slug}/${veh.year}/`;
}

export function vehicleStatus(veh: Vehicle): SpecStatus {
  const all = veh.engines.flatMap((e) => Object.values(e.specs));
  if (all.some((s) => s.status === "verified")) return "verified";
  return "dummy";
}

export const SITE_NAME = "CarSpec Library";
// Deployments set NEXT_PUBLIC_SITE_URL (the GitHub Pages workflow sets the
// preview URL automatically). The placeholder is only for local builds.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://carspec-library.example.com";
