import type { MetadataRoute } from "next";
import routes from "@/data/audited-routes.json";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.NEXT_PUBLIC_ENABLE_INDEXING !== "true" || !process.env.NEXT_PUBLIC_SITE_URL) return [];
  return routes.map((route) => ({ url: `${process.env.NEXT_PUBLIC_SITE_URL}${route === "/" ? "" : route}`, changeFrequency: "weekly", priority: route === "/" ? 1 : route === "/dmes" ? 0.8 : 0.6 }));
}
