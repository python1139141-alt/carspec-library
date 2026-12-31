import { makes, models, vehicles, makeById, modelById, vehicleName, vehiclePath } from "@/data/cars";
import { specDefs } from "@/lib/specs";
import { guides } from "@/data/guides";

export interface SearchEntry {
  title: string;
  path: string;
  kind: string;
  keywords: string;
}

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  for (const veh of vehicles) {
    const model = modelById(veh.modelId)!;
    const make = makeById(model.makeId)!;
    const name = vehicleName(veh);
    entries.push({
      title: `${name} — all specs`, path: vehiclePath(veh), kind: "Vehicle",
      keywords: `${name} ${make.name} ${model.name} ${veh.year} specs maintenance`.toLowerCase(),
    });
    for (const spec of specDefs) {
      entries.push({
        title: `${name} ${spec.titleName}`,
        path: `${vehiclePath(veh)}${spec.slug}/`, kind: spec.name,
        keywords: `${name} ${model.name} ${spec.name} ${spec.slug.replace(/-/g, " ")}`.toLowerCase(),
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
      keywords: `${make.name} ${model.name} years specs`.toLowerCase(),
    });
  }
  for (const spec of specDefs) {
    entries.push({ title: `${spec.titleName} by car`, path: spec.hubPath, kind: "Spec guide", keywords: `${spec.name} all cars`.toLowerCase() });
  }
  for (const guide of guides) {
    entries.push({ title: guide.title, path: `/guides/${guide.slug}/`, kind: "Guide", keywords: `${guide.title} ${guide.description}`.toLowerCase() });
  }
  return entries;
}

export function searchEntries(query: string, limit = 8): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const terms = q.split(/\s+/);
  const index = buildSearchIndex();
  const scored = index
    .map((entry) => {
      const hay = `${entry.title.toLowerCase()} ${entry.keywords}`;
      let score = 0;
      for (const term of terms) {
        if (entry.title.toLowerCase().includes(term)) score += 3;
        else if (hay.includes(term)) score += 1;
        else return null;
      }
      if (entry.kind !== "Vehicle" && entry.kind !== "Model" && entry.kind !== "Make") score += 1;
      return { entry, score };
    })
    .filter((x): x is { entry: SearchEntry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.entry);
}
