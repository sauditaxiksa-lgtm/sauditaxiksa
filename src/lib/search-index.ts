import { content } from "@/content";
import type { Kind } from "@/content/explore";
import { guides } from "@/content/guides";
import { pages } from "@/content/pages";
import { airportPhoto, corridorPhoto, placePhoto, routePhoto, type PhotoId } from "@/content/photos";
import { getPlace, placeName, type Locale } from "@/content/places";
import { sights } from "@/content/sights";
import { sightsFor } from "@/content/stops";
import { tours } from "@/content/tours";
import { getVehicle } from "@/content/vehicles";
import type { Entry } from "./search";

/** Other spellings people type. */
const spelled: Record<string, string> = {
  makkah: "mecca mekkah haram umrah", madinah: "medina madina", jeddah: "jedda jiddah", alula: "al ula hegra", manama: "bahrain manama", khobar: "khobar alkhobar", alahsa: "hofuf hasa ahsa", qassim: "buraydah buraidah gassim",
  hail: "hayil ha'il", jazan: "jizan gizan", riyadh: "riyad", abudhabi: "abu dhabi uae", dubai: "uae emirates", doha: "qatar", kuwait: "kuwait", amman: "jordan", alkharj: "kharj alkharj", aljouf: "sakaka jawf jouf dumat", arar: "northern borders", hafar: "hafr batin qaisumah", wajh: "wajh umluj", redsea: "umluj hanak amaala", neom: "sharma", albaha: "baha bahah aqiq", qurayyat: "gurayat guriat", wadi: "dawasir", dawadmi: "duwadimi", kaec: "king abdullah economic city rabigh رابغ",
};
/** Words people type for a service that are not in its name. */
const meant: Record<string, string> = { "travel-agencies": "agent operator وكيل", weddings: "marriage shaadi زواج عرس", events: "sport football stadium race season رياضة ملعب موسم", roadshows: "meetings اجتماعات" };
const words = (...ids: string[]) => ids.flatMap((id) => { const n = getPlace(id)!.node; return [placeName(id, "en"), placeName(id, "ar"), placeName(n, "en"), placeName(n, "ar"), spelled[n] ?? ""]; }).join(" ");

/** Everything the search box and the saved list can show, in one language. */
export function searchIndex(locale: Locale): Entry[] {
  const c = content[locale], other = content[locale === "ar" ? "en" : "ar"];
  const add = (k: Kind, p: string, t: string, i: PhotoId, w: string, place?: string): Entry => ({ k, p, t, i, w, ...(place ? { place } : {}) });
  return [
    ...c.locations.map((l) => add("city", `/locations/${l.slug}/`, l.name, placePhoto[l.placeId], words(l.placeId), l.placeId)),
    ...c.routes.map((r) => add("route", `/routes/${r.slug}/`, r.short, routePhoto(r.slug, r.to), `${words(r.from, r.to)} ${sightsFor(r.from, r.to).map((s) => `${sights[s].en.name} ${sights[s].ar.name}`).join(" ")}`)),
    ...c.airports.map((a) => add("airport", `/airport-transfers/${a.slug}/`, placeName(a.placeId, locale), airportPhoto[a.slug] ?? "highway", `${a.code} ${a.name} ${words(a.placeId)}`)),
    ...tours.map((g) => add("tour", `/tours/${g.slug}/`, g[locale].name, g.photo, `${g.en.name} ${g.ar.name} ${words(g.start, ...g.via)}`)),
    ...guides.map((g) => add("guide", `/guides/${g.slug}/`, g[locale].h1, g.photo, `${words(g.placeId)} ${[...g.en.sights, ...g.ar.sights].map((s) => s[0]).join(" ")}`)),
    ...c.vehiclePages.map((v) => { const x = getVehicle(v.id)!; return add("more", `/vehicles/${v.slug}/`, x[locale], x.id, `${x.en} ${x.ar} ${x.example} ${x.exampleAr} car سيارة`); }),
    ...c.services.map((s) => add("more", `/services/${s.slug}/`, s.name, s.photo, `${other.service(s.slug)!.name} ${meant[s.slug] ?? ""}`)),
    ...c.corridors.map((x) => add("more", `/cross-border/${x.slug}/`, x.name, corridorPhoto[x.slug], `${other.corridor(x.slug)!.name} border visa حدود`)),
    add("more", "/compare-vehicles/", pages[locale].compare.crumb, "suv", "compare vehicles cars which مقارنة سيارات"),
    add("more", "/business/", pages[locale].business.crumb, "riyadh-night", "company corporate event delegation شركة فعالية وفد"), add("more", "/my-booking/", pages[locale].myBooking.crumb, "suv-interior", "reference manage reservation حجز رقم"),
    add("more", "/airport-transfers/city-to-airport/", pages[locale].toAirport.h1, "jeddah-hall", "hotel to airport departure when to leave flight home return توصيل إلى المطار مغادرة متى أنطلق"),
    add("more", "/airport-transfers/flight-and-car/", pages[locale].flightAndCar.h1, "alula-airport", "domestic flight arrival pickup driver meet airport onward طيران داخلي استقبال مطار"),
    add("more", "/airport-transfers/airport-to-airport/", pages[locale].airportLinks.h1, "riyadh-airport", "airport to airport connection flight transit terminal من مطار إلى مطار ترانزيت"),
    add("more", "/safety/", pages[locale].safety.crumb, "highway", "safe emergency أمان طوارئ"),
    add("more", "/trip-planner/", pages[locale].planner.crumb, "highway", "planner distance مخطط"), add("more", "/multi-city-trip/", pages[locale].multi.crumb, "causeway-road", "multi city planner متعددة"),
  ];
}
