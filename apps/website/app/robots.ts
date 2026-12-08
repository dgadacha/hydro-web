import type { MetadataRoute } from "next";
import { isProduction } from "@/lib/deployment";
import { site } from "@/lib/site";

// Only the production site is indexed; previews and local builds are not.
export default function robots(): MetadataRoute.Robots {
  if (!isProduction()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
