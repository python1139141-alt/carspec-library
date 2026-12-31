/**
 * CarSpec Library data.
 *
 * Verified spec data lives in src/data/extract/<model>.json, extracted
 * 2026-12-31 from owner manuals / official maker sources. Every value
 * carries its source, source URL and last-checked date. A null in the
 * JSON means the figure could not be verified from an official source;
 * the site shows "Not verified yet" and never guesses. There is NO
 * sample/dummy data in this library.
 *
 * HOW TO ADD A CAR: add an extract JSON in the same shape, register the
 * model below, and add it to `extracts`. Pages, sitemap, search and
 * reverse lookups are generated from the data.
 *
 * Images: real, freely-licensed photos (Wikimedia Commons) under
 * /public/images, licence + attribution in docs/photo-credits.md and
 * `photoCredit` below, shown on the model page.
 */

import camryExtract from "./extract/camry.json";
import rav4Extract from "./extract/rav4.json";
import civicExtract from "./extract/civic.json";
import f150Extract from "./extract/f-150.json";
import silveradoExtract from "./extract/silverado.json";
import crvExtract from "./extract/cr-v.json";
import ram1500Extract from "./extract/ram-1500.json";
import corollaExtract from "./extract/corolla.json";
import equinoxExtract from "./extract/equinox.json";
import tacomaExtract from "./extract/tacoma.json";
import rogueExtract from "./extract/extra-rogue.json";
import altimaExtract from "./extract/extra-altima.json";
import accordExtract from "./extract/extra-accord.json";
import modelYExtract from "./extract/extra-model-y.json";
import wranglerExtract from "./extract/extra-wrangler.json";
import olderSilveradoExtract from "./extract/older-silverado.json";
import olderEquinoxExtract from "./extract/older-equinox.json";
import olderRamExtract from "./extract/older-ram-1500.json";

export type SpecStatus = "verified" | "unverified";

export interface SpecRecord {
  value: string;
  unit?: string;
  source: string;
  sourceUrl?: string;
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
  photoCredit: { author: string; commonsUrl: string; licence: string; licenceUrl: string };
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
  { id: "ram", name: "Ram", slug: "ram", country: "USA" },
  { id: "nissan", name: "Nissan", slug: "nissan", country: "Japan" },
  { id: "tesla", name: "Tesla", slug: "tesla", country: "USA" },
  { id: "jeep", name: "Jeep", slug: "jeep", country: "USA" },
];

export const models: Model[] = [
  {
    id: "f-150", makeId: "ford", name: "F-150", slug: "f-150",
    generation: "13th (2015–2020) & 14th (2021– )", yearsLabel: "2018–2024 in this library",
    bodyType: "Full-size pickup", image: "/images/ford-f-150.jpg",
    imageAlt: "Ford F-150 pickup truck", imageIsDummy: false,
    photoCredit: { author: "Kevauto", commonsUrl: "https://commons.wikimedia.org/wiki/File:2021_Ford_F-150_SuperCrew,_front_4.28.21.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["silverado", "ram-1500"],
    blurb: "Ford's full-size pickup and America's best-selling vehicle line. Engine and year change the oil capacity more on this truck than on almost anything else here — the 5.0 V8 alone changed from 8.8 to 7.75 quarts for 2021.",
  },
  {
    id: "silverado", makeId: "chevrolet", name: "Silverado 1500", slug: "silverado",
    generation: "K2XX (2014–2018) & 4th (2019– )", yearsLabel: "2016, 2018–2024 in this library",
    bodyType: "Full-size pickup", image: "/images/chevrolet-silverado.jpg",
    imageAlt: "Chevrolet Silverado 1500 pickup truck", imageIsDummy: false,
    photoCredit: { author: "Kevauto", commonsUrl: "https://commons.wikimedia.org/wiki/File:2020_Chevrolet_Silverado_1500_High_Country,_front_10.25.20.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["f-150", "ram-1500"],
    blurb: "Chevrolet's full-size pickup, sold with a turbo four-cylinder, two V8s and a diesel — each with its own oil grade, capacity and filter.",
  },
  {
    id: "rav4", makeId: "toyota", name: "RAV4", slug: "rav4",
    generation: "XA50 (2019–2025)", yearsLabel: "2019–2025 in this library",
    bodyType: "Compact SUV", image: "/images/toyota-rav4.jpg",
    imageAlt: "Toyota RAV4 compact SUV", imageIsDummy: false,
    photoCredit: { author: "Mr.choppers", commonsUrl: "https://commons.wikimedia.org/wiki/File:2024_Toyota_RAV4_Prime_XSE_Premium_in_Silver_Sky_with_Midnight_Black_roof,_front_left.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["cr-v", "equinox"],
    blurb: "Toyota's compact SUV and the best-selling non-truck in America. Gas, hybrid and Prime versions take different oil amounts, coolant and batteries — the year matters too, capacities dropped for 2024.",
  },
  {
    id: "cr-v", makeId: "honda", name: "CR-V", slug: "cr-v",
    generation: "5th (2017–2022) & 6th (2023– )", yearsLabel: "2017–2025 in this library",
    bodyType: "Compact SUV", image: "/images/honda-cr-v.jpg",
    imageAlt: "Honda CR-V compact SUV", imageIsDummy: false,
    photoCredit: { author: "© M 93", commonsUrl: "https://commons.wikimedia.org/wiki/File:Honda_CR-V_e-HEV_Elegance_AWD_(VI)_%E2%80%93_f_14072024.jpg", licence: "CC BY-SA 3.0 de", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en" },
    rivals: ["rav4", "rogue"],
    blurb: "Honda's compact SUV. The 1.5 turbo, the older 2.4 and the hybrid each have their own oil capacity and transmission fluid.",
  },
  {
    id: "ram-1500", makeId: "ram", name: "1500", slug: "1500",
    generation: "DS (to 2018) & DT (2019– )", yearsLabel: "2018–2024 in this library",
    bodyType: "Full-size pickup", image: "/images/ram-1500.jpg",
    imageAlt: "Ram 1500 pickup truck", imageIsDummy: false,
    photoCredit: { author: "Kevauto", commonsUrl: "https://commons.wikimedia.org/wiki/File:2019_Ram_1500_Laramie,_front_2.28.20.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["f-150", "silverado"],
    blurb: "Ram's full-size pickup. The HEMI V8 changed oil grade for 2022, and the manual never states a battery group size — so this library shows that gap instead of guessing.",
  },
  {
    id: "camry", makeId: "toyota", name: "Camry", slug: "camry",
    generation: "XV70 (2018–2024)", yearsLabel: "2018–2024 in this library",
    bodyType: "Midsize sedan", image: "/images/toyota-camry.jpg",
    imageAlt: "Toyota Camry midsize sedan", imageIsDummy: false,
    photoCredit: { author: "EurovisionNim", commonsUrl: "https://commons.wikimedia.org/wiki/File:2018_Toyota_Camry_(ASV70R)_Ascent_sedan_(2018-11-02)_01.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["accord", "altima"],
    blurb: "Toyota's midsize sedan and America's best-selling car. The 4-cylinder takes 0W-16, the V6 takes 0W-20, and the hybrid differs again — checked engine by engine against the owner's manual.",
  },
  {
    id: "civic", makeId: "honda", name: "Civic", slug: "civic",
    generation: "10th (2016–2021) & 11th (2022– )", yearsLabel: "2016–2025 in this library",
    bodyType: "Compact sedan", image: "/images/honda-civic.jpg",
    imageAlt: "Honda Civic compact sedan", imageIsDummy: false,
    photoCredit: { author: "Elise240SX", commonsUrl: "https://commons.wikimedia.org/wiki/File:2022_Honda_Civic_Touring_in_Lunar_Silver_Metallic,_Front_Left,_05-10-2022.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["corolla", "camry"],
    blurb: "Honda's compact car. Tire size is decided by trim — one nameplate wears 16, 17 and 18-inch wheels — and the 2.0 and 1.5 turbo take different oil amounts.",
  },
  {
    id: "corolla", makeId: "toyota", name: "Corolla", slug: "corolla",
    generation: "E210 sedan (2020– )", yearsLabel: "2019–2025 in this library",
    bodyType: "Compact sedan", image: "/images/toyota-corolla.jpg",
    imageAlt: "Toyota Corolla compact sedan", imageIsDummy: false,
    photoCredit: { author: "Kevauto", commonsUrl: "https://commons.wikimedia.org/wiki/File:2020_Toyota_Corolla_SE,_front_2.29.20.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["civic", "camry"],
    blurb: "Toyota's compact sedan with a huge, long-lived owner base. Oil grade splits by engine and even by production date — the 2.0 changed to 0W-8 during 2023.",
  },
  {
    id: "equinox", makeId: "chevrolet", name: "Equinox", slug: "equinox",
    generation: "2nd (2010–2017) & 3rd (2018–2024)", yearsLabel: "2016–2024 in this library",
    bodyType: "Compact SUV", image: "/images/chevrolet-equinox.jpg",
    imageAlt: "Chevrolet Equinox compact SUV", imageIsDummy: false,
    photoCredit: { author: "© M 93", commonsUrl: "https://commons.wikimedia.org/wiki/File:Chevrolet_Equinox_LT_(III,_Facelift)_%E2%80%93_f_05102022.jpg", licence: "CC BY-SA 3.0 de", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en" },
    rivals: ["rav4", "cr-v"],
    blurb: "Chevrolet's compact SUV. Oil capacity differs between front- and all-wheel drive, and the 2.0 turbo and diesel only ran for the early years.",
  },
  {
    id: "tacoma", makeId: "toyota", name: "Tacoma", slug: "tacoma",
    generation: "3rd (2016–2023) & 4th (2024– )", yearsLabel: "2016–2024 in this library",
    bodyType: "Midsize pickup", image: "/images/toyota-tacoma.jpg",
    imageAlt: "Toyota Tacoma midsize pickup truck", imageIsDummy: false,
    photoCredit: { author: "Alexander-93", commonsUrl: "https://commons.wikimedia.org/wiki/File:Toyota_Tacoma_(N300)_TRD_1X7A2438.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["f-150", "silverado"],
    blurb: "Toyota's midsize pickup. The long-running 3.5 V6 gave way to a turbo four-cylinder and hybrid for 2024, with a new lug torque figure to match.",
  },
  {
    id: "rogue", makeId: "nissan", name: "Rogue", slug: "rogue",
    generation: "T33 (2021– )", yearsLabel: "2021–2025 in this library",
    bodyType: "Compact SUV", image: "/images/nissan-rogue.jpg",
    imageAlt: "Nissan Rogue compact SUV", imageIsDummy: false,
    photoCredit: { author: "OWS Photography", commonsUrl: "https://commons.wikimedia.org/wiki/File:Nissan_Rogue_(T33)_Washington_DC_Metro_Area,_USA.jpg", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0" },
    rivals: ["rav4", "cr-v", "equinox"],
    blurb: "Nissan's compact SUV. The 2.5-litre engine ran for 2021 only; from 2022 a 1.5-litre VC-Turbo three-cylinder took over, with its own oil grade wording each year.",
  },
  {
    id: "altima", makeId: "nissan", name: "Altima", slug: "altima",
    generation: "L34 (2019– )", yearsLabel: "2019–2025 in this library",
    bodyType: "Midsize sedan", image: "/images/nissan-altima.jpg",
    imageAlt: "Nissan Altima midsize sedan", imageIsDummy: false,
    photoCredit: { author: "Dinkun Chen", commonsUrl: "https://commons.wikimedia.org/wiki/File:NISSAN_ALTIMA_(L34)_China_(5).jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["camry", "accord"],
    blurb: "Nissan's midsize sedan. The 2.0 VC-Turbo ran alongside the 2.5 until 2024, and the 2.5 oil capacity changed for 2025 — year matters here.",
  },
  {
    id: "accord", makeId: "honda", name: "Accord", slug: "accord",
    generation: "11th generation (2023– )", yearsLabel: "2023–2025 in this library",
    bodyType: "Midsize sedan", image: "/images/honda-accord.jpg",
    imageAlt: "Honda Accord midsize sedan", imageIsDummy: false,
    photoCredit: { author: "MercurySable99", commonsUrl: "https://commons.wikimedia.org/wiki/File:2024_Honda_Accord_EX,_front_left,_03-21-2026.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["camry", "altima"],
    blurb: "Honda's midsize sedan, sold as a 1.5 turbo and a 2.0 hybrid. The two powertrains take different oil amounts and transmission fluids.",
  },
  {
    id: "model-y", makeId: "tesla", name: "Model Y", slug: "model-y",
    generation: "2020–2024 manual edition", yearsLabel: "2020–2024 in this library",
    bodyType: "Electric compact SUV", image: "/images/tesla-model-y.jpg",
    imageAlt: "Tesla Model Y electric compact SUV", imageIsDummy: false,
    photoCredit: { author: "Alexander-93", commonsUrl: "https://commons.wikimedia.org/wiki/File:Tesla_Model_Y_1X7A7391.jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["rav4", "cr-v"],
    blurb: "Tesla's electric compact SUV. No engine oil at all — the specs that matter are tire sizes and pressure, the low-voltage battery, coolant and lug torque, straight from Tesla's manual.",
  },
  {
    id: "wrangler", makeId: "jeep", name: "Wrangler", slug: "wrangler",
    generation: "JL (2018– )", yearsLabel: "2022–2023 in this library",
    bodyType: "Off-road SUV", image: "/images/jeep-wrangler.jpg",
    imageAlt: "Jeep Wrangler off-road SUV", imageIsDummy: false,
    photoCredit: { author: "Matti Blume", commonsUrl: "https://commons.wikimedia.org/wiki/File:Jeep_Wrangler_Rubicon,_GIMS_2018,_Le_Grand-Saconnex_(1X7A1811).jpg", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
    rivals: ["tacoma"],
    blurb: "Jeep's off-road SUV with a turbo four, a V6 and a diesel in these years — three very different oil grades and capacities under one nameplate.",
  },
];

/* ---- extract loading ---------------------------------------------------- */

type ExtractValue = {
  value: string;
  source: string;
  sourceUrl: string;
  lastChecked: string;
} | null;

interface Extract {
  years: {
    year: number;
    engines: {
      id: string;
      name: string;
      trims: string | string[];
      specs: Record<string, ExtractValue>;
    }[];
  }[];
}

function mergeExtracts(...parts: Extract[]): Extract {
  const years = parts.flatMap((part) => part.years);
  years.sort((a, b) => a.year - b.year);
  return { years };
}

const extracts: Record<string, Extract> = {
  camry: camryExtract as Extract,
  rav4: rav4Extract as Extract,
  civic: civicExtract as Extract,
  "f-150": f150Extract as Extract,
  silverado: mergeExtracts(olderSilveradoExtract as Extract, silveradoExtract as Extract),
  "cr-v": crvExtract as Extract,
  "ram-1500": mergeExtracts(olderRamExtract as Extract, ram1500Extract as Extract),
  corolla: corollaExtract as Extract,
  equinox: mergeExtracts(olderEquinoxExtract as Extract, equinoxExtract as Extract),
  tacoma: tacomaExtract as Extract,
  rogue: rogueExtract as Extract,
  altima: altimaExtract as Extract,
  accord: accordExtract as Extract,
  "model-y": modelYExtract as Extract,
  wrangler: wranglerExtract as Extract,
};

const SPEC_FIELDS: (keyof EngineSpecs)[] = [
  "oilType", "oilCapacityWithFilter", "oilCapacityWithoutFilter", "oilFilter",
  "tireSizes", "tirePressure", "wiperDriver", "wiperPassenger", "wiperRear",
  "batteryGroup", "bulbLowBeam", "bulbHighBeam", "bulbFog", "airFilter",
  "cabinFilter", "coolantType", "coolantCapacity", "lugTorque",
  "transmissionFluid",
];

function toRecord(v: ExtractValue): SpecRecord {
  if (!v) {
    return {
      value: "Not verified yet",
      source: "—",
      lastChecked: "—",
      status: "unverified",
      note: "Not stated in the owner's manual or official maker data we checked, so this page shows the gap instead of guessing.",
    };
  }
  return {
    value: v.value,
    source: v.source,
    sourceUrl: v.sourceUrl,
    lastChecked: v.lastChecked,
    status: "verified",
  };
}

export const vehicles: Vehicle[] = models.flatMap((model) => {
  const extract = extracts[model.id];
  if (!extract) return [];
  return extract.years.map((y) => ({
    year: y.year,
    modelId: model.id,
    engines: y.engines.map((e) => ({
      id: e.id.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: e.name,
      trims: Array.isArray(e.trims) ? e.trims.join(", ") : e.trims,
      specs: Object.fromEntries(
        SPEC_FIELDS.map((f) => [f, toRecord(e.specs[f] ?? null)]),
      ) as unknown as EngineSpecs,
    })),
  }));
});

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
  return all.some((s) => s.status === "verified") ? "verified" : "unverified";
}

export const SITE_NAME = "CarSpec Library";
// Deployments set NEXT_PUBLIC_SITE_URL (the GitHub Pages workflow sets the
// preview URL automatically). The placeholder is only for local builds.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://carspec-library.example.com";
