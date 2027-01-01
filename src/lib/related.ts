import { content } from "@/content";
import { guidesFor } from "@/content/guides";
import { getPlace, type Locale } from "@/content/places";
import { tours } from "@/content/tours";
import type { Entry } from "./search";
import { searchIndex } from "./search-index";

/** Pages that suit a service. Every other page finds its own through the cities it is about. */
const forService: Record<string, string[]> = {
  "umrah-transport": ["/tours/makkah-and-madinah/", "/tours/umrah-and-taif/", "/airport-transfers/jeddah/", "/guides/madinah/"],
  intercity: ["/services/return-and-multi-stop/", "/tours/riyadh-to-alula/", "/locations/riyadh/", "/compare-vehicles/"],
  "private-chauffeur": ["/vehicles/large-suv/", "/services/business-travel/", "/cross-border/saudi-bahrain/", "/airport-transfers/riyadh/"],
  "business-travel": ["/business/", "/services/private-chauffeur/", "/airport-transfers/riyadh/", "/cross-border/saudi-bahrain/"],
  "family-travel": ["/vehicles/family-van/", "/tours/asir-mountains/", "/guides/taif/", "/services/umrah-by-road/"],
  "group-transport": ["/vehicles/minibus/", "/vehicles/small-coach/", "/business/", "/services/umrah-transport/"],
  "umrah-by-road": ["/services/umrah-transport/", "/guides/madinah/", "/cross-border/saudi-kuwait/", "/vehicles/family-van/"],
  "travel-agencies": ["/services/umrah-transport/", "/services/group-transport/", "/airport-transfers/jeddah/", "/tours/makkah-and-madinah/"],
  weddings: ["/services/family-travel/", "/services/group-transport/", "/vehicles/family-van/", "/vehicles/small-coach/"],
  events: ["/services/return-and-multi-stop/", "/guides/bahrain/", "/locations/riyadh/", "/locations/jeddah/"],
  roadshows: ["/business/", "/services/business-travel/", "/multi-city-trip/", "/vehicles/large-suv/"],
  "return-and-multi-stop": ["/multi-city-trip/", "/tours/riyadh-to-alula/", "/tours/bahrain-weekend/", "/services/intercity/"],
};

/** Cities without an airport page, guide or tour of their own, and the pages next door that serve them. */
const nextDoor: Record<string, string[]> = {
  khobar: ["/airport-transfers/dammam/", "/cross-border/saudi-bahrain/", "/guides/bahrain/"], jubail: ["/airport-transfers/dammam/", "/locations/dammam/", "/cross-border/saudi-kuwait/"],
  alahsa: ["/airport-transfers/dammam/", "/cross-border/saudi-qatar/"], alkharj: ["/airport-transfers/riyadh/", "/locations/riyadh/", "/business/"], kaec: ["/airport-transfers/jeddah/", "/locations/jeddah/", "/locations/yanbu/"], najran: ["/guides/abha/", "/locations/abha/", "/locations/jazan/"],
};

/** Up to four pages of our own that a reader of this one is likely to need next. */
export function relatedTo(kind: "airport" | "city" | "service" | "tour", slug: string, locale: Locale): Entry[] {
  const c = content[locale], node = (id: string) => getPlace(id)!.node, want: string[] = [];
  const city = (id: string) => { const l = c.locations.find((x) => x.placeId === node(id)); if (l) want.push(`/locations/${l.slug}/`); };
  // A day of sights in this very city comes first.
  const trips = (id: string) => tours.filter((t) => t.see === node(id) || t.via.includes(node(id)) || node(t.start) === node(id)).sort((a, b) => Number(b.see === node(id)) - Number(a.see === node(id))).slice(0, 2).forEach((t) => want.push(`/tours/${t.slug}/`));
  const guide = (id: string) => { guidesFor(node(id)).slice(0, 2).forEach((g) => want.push(`/guides/${g.slug}/`)); };
  const border = (id: string) => c.corridors.filter((x) => x.from === node(id) || x.to === node(id)).slice(0, 2).forEach((x) => want.push(`/cross-border/${x.slug}/`));
  if (kind === "service") want.push(...(forService[slug] ?? []));
  if (kind === "airport") { const id = c.airport(slug)!.placeId; city(id); guide(id); trips(id); border(id);
    // Small airports have none of these, so the cities people drive on to fill the row.
    if (want.length < 4) c.airport(slug)!.to.forEach(city); }
  if (kind === "city") { const id = c.location(slug)!.placeId; guide(id); trips(id); c.airports.filter((a) => node(a.placeId) === id).forEach((a) => want.push(`/airport-transfers/${a.slug}/`)); border(id); want.push(...(nextDoor[id] ?? []));
    // Smaller cities have no guide or tour, so their own route pages fill the row.
    if (want.length < 4) want.push(...c.routes.filter((r) => node(r.from) === id || node(r.to) === id).map((r) => `/routes/${r.slug}/`)); }
  if (kind === "tour") { const t = tours.find((x) => x.slug === slug)!; [...new Set([...t.via, t.start].map(node))].forEach(city); }
  const index = searchIndex(locale);
  // The words used for matching stay on the server.
  return [...new Set(want)].map((p) => index.find((e) => e.p === p)).filter((e) => e !== undefined).slice(0, 4).map((e) => ({ ...e, w: "" }));
}
