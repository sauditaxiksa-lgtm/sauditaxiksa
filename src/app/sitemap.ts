import type { MetadataRoute } from "next";
import { content } from "@/content";
import { guides } from "@/content/guides";
import { paths } from "@/content/pages";
import { tours } from "@/content/tours";
import { href } from "@/lib/links";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const c = content.en;
  const all = [
    ...Object.values(paths), ...c.corridors.map((x) => `/cross-border/${x.slug}`), ...c.routes.map((x) => `/routes/${x.slug}`), ...c.airports.map((x) => `/airport-transfers/${x.slug}`),
    ...c.services.map((x) => `/services/${x.slug}`), ...c.vehiclePages.map((x) => `/vehicles/${x.slug}`), ...c.locations.map((x) => `/locations/${x.slug}`), ...guides.map((x) => `/guides/${x.slug}`), ...tours.map((x) => `/tours/${x.slug}`),
  ];
  return all.flatMap((p) => {
    const languages = { en: site.url + href("en", p), ar: site.url + href("ar", p) };
    return [languages.en, languages.ar].map((url) => ({ url, alternates: { languages } }));
  });
}
