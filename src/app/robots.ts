import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
// Trip pages are not listed: they carry a noindex header, which crawlers must be able to read.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/admin" }, sitemap: `${site.url}/sitemap.xml` };
}
