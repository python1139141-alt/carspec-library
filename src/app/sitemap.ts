import type { MetadataRoute } from "next";
import { makes, models, vehicles, makeById, modelById, vehiclePath, SITE_URL } from "@/data/cars";
import { specDefs, wiperSizesInData, batteryGroupsInData } from "@/lib/specs";
import { guides } from "@/data/guides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = new Set<string>([
    "/", "/guides/", "/about/", "/how-we-verify/", "/contact/",
    "/privacy-policy/", "/disclaimer/", "/search/",
  ]);
  for (const make of makes) urls.add(`/make/${make.slug}/`);
  for (const model of models) urls.add(`/${makeById(model.makeId)!.slug}/${model.slug}/`);
  for (const veh of vehicles) {
    urls.add(vehiclePath(veh));
    for (const spec of specDefs) urls.add(`${vehiclePath(veh)}${spec.slug}/`);
  }
  for (const spec of specDefs) urls.add(spec.hubPath);
  for (const size of wiperSizesInData()) urls.add(`/wiper-size/${size}/`);
  for (const group of batteryGroupsInData()) urls.add(`/battery-size/${group}/`);
  for (const guide of guides) urls.add(`/guides/${guide.slug}/`);
  void modelById;
  return [...urls].sort().map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : path.split("/").filter(Boolean).length >= 4 ? 0.8 : 0.6,
  }));
}
