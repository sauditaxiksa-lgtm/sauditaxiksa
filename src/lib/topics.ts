import { content } from "@/content";
import { getGuide } from "@/content/guides";
import type { Locale } from "@/content/places";
import { getTour } from "@/content/tours";

/** What a question is about, written as "route:riyadh-to-bahrain". Null when there is no such page. */
export function topic(about: string, locale: Locale): { label: string; path: string } | null {
  const [kind, slug = ""] = about.split(":"), c = content[locale];
  const found = kind === "route" ? [c.route(slug)?.short, "routes"] : kind === "location" ? [c.location(slug)?.name, "locations"]
    : kind === "guide" ? [getGuide(slug)?.[locale].h1, "guides"] : kind === "tour" ? [getTour(slug)?.[locale].name, "tours"] : [];
  return found[0] ? { label: found[0], path: `/${found[1]}/${slug}` } : null;
}
