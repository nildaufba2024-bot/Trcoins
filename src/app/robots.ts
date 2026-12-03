import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const enabled = process.env.NEXT_PUBLIC_ENABLE_INDEXING === "true";
  return enabled ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
}
