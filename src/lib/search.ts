import { makes, models, vehicles, makeById, modelById, vehicleName, vehiclePath } from "@/data/cars";
import { specDefs } from "@/lib/specs";
import { guides } from "@/data/guides";

export interface SearchEntry {
  title: string;
  path: string;
  kind: string;
  keywords: string;
  /** Spec slug when the entry is a spec page / spec hub (for icons). */
  specSlug?: string;
  year?: number;
  modelId?: string;
}

/** Extra words owners actually type for each spec. */
const SPEC_ALIASES: Record<string, string> = {
  "oil-capacity": "oil engine oil motor oil quarts litres liters capacity type viscosity grade",
  "tire-size": "tire tyre tires tyres pressure psi wheel size",
  "wiper-size": "wiper wipers blade blades windshield length inch",
  "battery-size": "battery group cca size replacement",
  "bulb-type": "bulb bulbs headlight headlamp lamp light type",
  filters: "filter filters air filter cabin filter engine air",
  coolant: "coolant antifreeze capacity type radiator",
  "lug-nut-torque": "torque lug nut lugnut wheel nut ft lb tightening",
};

/** Spellings owners use for models ("f150", "crv", "rav 4"). */
const MODEL_ALIASES: Record<string, string> = {
  "f-150": "f150 f 150 ford truck pickup",
  silverado: "silverado 1500 chevy chevrolet truck pickup",
  rav4: "rav 4 rav4",
  "cr-v": "crv cr v",
  "ram-1500": "ram 1500 ram truck pickup",
  camry: "camry",
  civic: "civic",
  corolla: "corolla",
  equinox: "equinox",
  tacoma: "tacoma truck pickup",
};

let cachedIndex: SearchEntry[] | null = null;

export function buildSearchIndex(): SearchEntry[] {
  if (cachedIndex) return cachedIndex;
  const entries: SearchEntry[] = [];
  for (const veh of vehicles) {
    const model = modelById(veh.modelId)!;
    const make = makeById(model.makeId)!;
    const name = vehicleName(veh);
    const modelWords = `${make.name} ${model.name} ${MODEL_ALIASES[model.id] ?? ""}`;
    entries.push({
      title: `${name} — all specs`, path: vehiclePath(veh), kind: "Vehicle",
      year: veh.year, modelId: model.id,
      keywords: `${name} ${modelWords} ${veh.year} specs maintenance all`.toLowerCase(),
    });
    for (const spec of specDefs) {
      entries.push({
        title: `${name} ${spec.titleName}`,
        path: `${vehiclePath(veh)}${spec.slug}/`, kind: spec.name,
        specSlug: spec.slug, year: veh.year, modelId: model.id,
        keywords: `${name} ${modelWords} ${veh.year} ${spec.name} ${spec.titleName} ${spec.slug.replace(/-/g, " ")} ${SPEC_ALIASES[spec.slug] ?? ""}`.toLowerCase(),
      });
    }
  }
  for (const make of makes) {
    entries.push({ title: `${make.name} models`, path: `/make/${make.slug}/`, kind: "Make", keywords: `${make.name} models cars`.toLowerCase() });
  }
  for (const model of models) {
    const make = makeById(model.makeId)!;
    entries.push({
      title: `${make.name} ${model.name}`, path: `/${make.slug}/${model.slug}/`, kind: "Model",
      modelId: model.id,
      keywords: `${make.name} ${model.name} ${MODEL_ALIASES[model.id] ?? ""} years specs`.toLowerCase(),
    });
  }
  for (const spec of specDefs) {
    entries.push({
      title: `${spec.titleName} by car`, path: spec.hubPath, kind: "Spec guide",
      specSlug: spec.slug,
      keywords: `${spec.name} ${spec.titleName} ${spec.slug.replace(/-/g, " ")} ${SPEC_ALIASES[spec.slug] ?? ""} all cars by car`.toLowerCase(),
    });
  }
  for (const guide of guides) {
    entries.push({ title: guide.title, path: `/guides/${guide.slug}/`, kind: "Guide", keywords: `${guide.title} ${guide.description}`.toLowerCase() });
  }
  cachedIndex = entries;
  return entries;
}

/** Lowercase, drop punctuation, collapse spaces: "F-150!" -> "f 150". */
function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

/** Tokens plus the joined form, so "f 150" also matches "f150". */
function tokensOf(text: string): string[] {
  const parts = normalize(text).split(" ").filter(Boolean);
  return parts.length > 1 ? [...parts, parts.join("")] : parts;
}

/** Small Levenshtein distance, capped early for speed. */
function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

/**
 * How well one query term matches a set of words.
 * exact 10 · prefix 7 · substring 5 · typo (edit distance 1-2) 3 · no match 0.
 */
function termScore(term: string, words: string[]): number {
  let best = 0;
  for (const word of words) {
    if (word === term) return 10;
    if (term.length >= 2 && word.startsWith(term)) best = Math.max(best, 7);
    else if (term.length >= 3 && word.includes(term)) best = Math.max(best, 5);
    else if (term.length >= 4) {
      const allowed = term.length >= 7 ? 2 : 1;
      if (editDistance(term, word) <= allowed) best = Math.max(best, 3);
    }
  }
  return best;
}

export function searchEntries(query: string, limit = 8): SearchEntry[] {
  const q = normalize(query);
  if (q.length < 2) return [];
  const terms = q.split(" ");
  const joined = terms.length > 1 ? terms.join("") : null; // "f 150" -> "f150"
  // A 4-digit year in the query is a strong signal, not just another word.
  const yearTerm = terms.find((t) => /^(19|20)\d{2}$/.test(t));
  const year = yearTerm ? parseInt(yearTerm, 10) : null;
  const wordTerms = terms.filter((t) => t !== yearTerm);

  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of buildSearchIndex()) {
    const titleWords = tokensOf(entry.title);
    const keywordWords = [...new Set(tokensOf(entry.keywords))];
    let score = 0;
    let matched = 0;
    for (const term of wordTerms) {
      const inTitle = termScore(term, titleWords);
      const inKeywords = inTitle === 10 ? 10 : termScore(term, keywordWords);
      const best = Math.max(inTitle, inKeywords);
      if (best === 0) continue;
      matched++;
      // Title hits count double: "Camry" in the title beats a keyword mention.
      score += best + (inTitle > 0 ? best : 0);
    }
    if (wordTerms.length > 0 && matched === 0) continue;
    // Every term matching matters more than one term matching perfectly.
    score += matched * 6;
    if (matched < wordTerms.length) score -= (wordTerms.length - matched) * 14;
    if (joined && (titleWords.includes(joined) || keywordWords.includes(joined))) score += 12;

    if (year !== null) {
      if (entry.year === year) score += 25;
      else if (entry.year !== undefined) score -= 10;
    }
    // Intent shaping: spec pages answer "camry oil"; the model page answers
    // "camry"; the spec hub answers "oil capacity". Vehicle "all specs"
    // pages only win when the query is just a car (and maybe a year).
    const specIntent = wordTerms.some((t) =>
      specDefs.some((s) => (SPEC_ALIASES[s.slug] ?? "").split(" ").includes(t) || s.slug.split("-").includes(t))
    );
    if (entry.specSlug && entry.year !== undefined) score += specIntent ? 8 : 0;
    if (entry.kind === "Spec guide") score += specIntent && matched === wordTerms.length ? 10 : 0;
    if (entry.kind === "Model") score += specIntent ? -4 : 6;
    if (entry.kind === "Make") score += wordTerms.length === 1 ? 12 : -2;
    if (entry.kind === "Vehicle") score += specIntent ? -6 : 3;
    if (entry.kind === "Guide") score -= 2;
    // Newer model years first when scores tie.
    if (entry.year) score += (entry.year - 2015) * 0.1;

    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));

  // Diversify: without a year in the query, don't let one model+spec flood
  // the list with every model year ("camry oil" -> a few Camrys, then others).
  // A named model ("camry oil") wants that car's years; a spec-only query
  // ("oil capacity") wants one row per car, not seven years of one car.
  const modelTerms = new Set(models.flatMap((m) => tokensOf(`${m.name} ${MODEL_ALIASES[m.id] ?? ""}`)));
  const cap = wordTerms.some((t) => termScore(t, [...modelTerms]) >= 3) ? 5 : 1;
  const perGroup = new Map<string, number>();
  const result: SearchEntry[] = [];
  const deferred: SearchEntry[] = [];
  for (const { entry } of scored) {
    if (result.length >= limit) break;
    const group = entry.modelId ? `${entry.modelId}:${entry.specSlug ?? entry.kind}` : entry.path;
    const count = perGroup.get(group) ?? 0;
    if (year === null && count >= cap) { deferred.push(entry); continue; }
    perGroup.set(group, count + 1);
    result.push(entry);
  }
  for (const entry of deferred) {
    if (result.length >= limit) break;
    result.push(entry);
  }
  return result;
}

/** Shown when the search box is empty or a query finds nothing. */
export const POPULAR_SEARCHES = [
  "Camry oil capacity",
  "F-150 battery size",
  "Civic wiper size",
  "RAV4 tire size",
  "Silverado lug nut torque",
  "CR-V coolant",
];
