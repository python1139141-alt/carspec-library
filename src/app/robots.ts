import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/cars";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // The GitHub Pages preview build sets NEXT_PUBLIC_NOINDEX=1 so search
  // engines do not index the sample-data preview. The real launch build
  // leaves it unset and allows crawling.
  if (process.env.NEXT_PUBLIC_NOINDEX === "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
