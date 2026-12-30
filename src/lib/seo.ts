import type { Metadata } from "next";
import { pages, paths, type PageKey } from "@/content/pages";
import type { Locale } from "@/content/places";
import { href } from "./links";
import { site } from "./site";

export const baseMeta: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "SaudiTaxiKSA", template: "%s | SaudiTaxiKSA" },
  openGraph: { siteName: site.name, type: "website" },
  verification: { google: "mTEbcNxO8VWwnWcZWa8OmidpOy6AO82690zv25izVtw", other: { "msvalidate.01": "B8DF3214C1FC0F956022AD985610E1BC" } },
};
/** Every public page exists in both languages at matching addresses, linked with hreflang. */
export function meta(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = href(locale, path), en = href("en", path);
  return {
    // The site name is left off where Google would cut the title.
    title: title.length > 46 ? { absolute: title } : title, description,
    alternates: { canonical: url, languages: { en, ar: href("ar", path), "x-default": en } },
    openGraph: { title, description, url, siteName: site.name, type: "website", locale: locale === "ar" ? "ar_SA" : "en_US", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  };
}
export const pageMeta = (locale: Locale, key: PageKey) => meta(locale, paths[key], pages[locale][key].title, pages[locale][key].description);
