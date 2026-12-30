import { airports, type Airport } from "./airports";
import { airportsAr } from "./ar/airports";
import { corridorsAr } from "./ar/corridors";
import { locationsAr } from "./ar/locations";
import { routesAr } from "./ar/routes";
import { servicesAr } from "./ar/services";
import type { Qa, Sec } from "./ar/types";
import { vehiclePagesAr } from "./ar/vehicle-pages";
import { corridors, type Corridor } from "./corridors";
import { locations, type Location } from "./locations";
import type { PhotoId } from "./photos";
import type { Locale } from "./places";
import { routePages, type RoutePage } from "./routes";
import { services, type Service } from "./services";
import { vehiclePages, type VehiclePage } from "./vehicle-pages";

/** Lays the Arabic text over the shared data. A missing translation stops the build rather than showing English. */
function arabic<T extends { slug: string }, A extends { sections: Sec[]; faqs: Qa[] }>(list: T[], texts: Record<string, A>, rest: (x: T, a: A) => Partial<T> = () => ({})): T[] {
  return list.map((x) => {
    const a = texts[x.slug];
    if (!a) throw new Error(`No Arabic text for "${x.slug}"`);
    return { ...x, ...a, sections: a.sections.map(([h, ...p]) => ({ h, p })), faqs: a.faqs.map(([q, answer]) => ({ q, a: answer })), ...rest(x, a) };
  });
}
type Card = { path: string; name: string; short: string; photo: PhotoId };

function make(routes: RoutePage[], locs: Location[], air: Airport[], cors: Corridor[], vehs: VehiclePage[], servs: Service[], cards: { airport: string[]; cross: string[] }) {
  const by = <T extends { slug: string }>(l: T[]) => (slug: string) => l.find((x) => x.slug === slug);
  const card = (s: Service): Card => ({ path: `/services/${s.slug}/`, name: s.name, short: s.short, photo: s.photo });
  const serviceCards: Card[] = [
    { path: "/airport-transfers/", name: cards.airport[0], short: cards.airport[1], photo: "jeddah-airport" }, ...servs.slice(0, 2).map(card),
    { path: "/cross-border/", name: cards.cross[0], short: cards.cross[1], photo: "causeway" }, ...servs.slice(2).map(card),
  ];
  return {
    routes, locations: locs, airports: air, corridors: cors, vehiclePages: vehs, services: servs, /** Everything in the services menu, including the two sections with their own index. */ serviceCards,
    route: by(routes), location: by(locs), airport: by(air), corridor: by(cors), vehiclePage: by(vehs), service: by(servs),
  };
}
export type Content = ReturnType<typeof make>;
export const content: Record<Locale, Content> = {
  en: make(routePages, locations, airports, corridors, vehiclePages, services, {
    airport: ["Airport to another city", "Met at arrivals and driven on to your city or country."], cross: ["Cross-border transfers", "Bahrain, the UAE, Qatar, Kuwait and Jordan."],
  }),
  ar: make(
    arabic(routePages, routesAr, (r, a) => ({ vehicle: { id: r.vehicle.id, why: a.why }, crossing: r.crossing && (a.crossing ?? missing(r.slug)) })),
    arabic(locations, locationsAr), arabic(airports, airportsAr),
    arabic(corridors, corridorsAr, (_, a) => ({ crossings: a.crossings.map(([name, note]) => ({ name, note })) })),
    arabic(vehiclePages, vehiclePagesAr), arabic(services, servicesAr),
    { airport: ["من المطار إلى مدينة أخرى", "نستقبلك عند الوصول ونوصلك إلى مدينتك أو دولتك."], cross: ["رحلات بين الدول", "البحرين والإمارات وقطر والكويت والأردن."] },
  ),
};
function missing(slug: string): never { throw new Error(`No Arabic border name for "${slug}"`); }
