import { findRoute, getPlace, isCrossBorder, tooClose } from "./places";

// Apart from the tour texts, so that the booking form does not carry them to the browser.
/** `open` trips end in another city than they start. Otherwise the trip returns to its start. */
export type PlanInfo = { slug: string; name: string; via: string[]; to: string; days: number; open?: boolean; /** Set when only this start fits. */ start?: string; nights?: number[] };
type Shape = Pick<PlanInfo, "via" | "to" | "open" | "start">;

/** The cities in order for a chosen starting point. */
export const legsOf = (t: Shape, start: string) => [start, ...t.via, ...(t.open ? [] : [start])];
/** Whether a request still follows the plan: same main city and kind of trip, and a start that is not one of the stops. */
export const planFits = (t: Shape, from: string, to: string, type: string) =>
  type === (t.open ? "oneway" : "return") && t.to === to && !!getPlace(from) && (t.start ? t.start === from : !t.via.includes(getPlace(from)!.node));
export const crossesAnywhere = (cities: string[]) => cities.some((c, i) => i > 0 && isCrossBorder(cities[i - 1], c));

/* A customer's own trip is written as "cities:jed,makkah.2,madinah.3,jed", where the number is the nights spent there. */
export const MAX_CITIES = 6;
export const MAX_NIGHTS = 14;
export const writeCities = (cities: { id: string; nights: number }[]) => "cities:" + cities.map((c) => c.id + (c.nights ? `.${c.nights}` : "")).join(",");
export function readCities(code?: string | null): Omit<PlanInfo, "name"> | null {
  if (!code?.startsWith("cities:") || code.length > 200) return null;
  const list = code.slice(7).split(",").map((x) => { const [id, n = "0"] = x.split("."); return { id, nights: /^\d{1,2}$/.test(n) ? Number(n) : -1 }; });
  const ids = list.map((x) => x.id), start = ids[0], end = ids[ids.length - 1];
  if (list.length < 3 || list.length > MAX_CITIES + 1 || list.some((x) => !getPlace(x.id) || x.nights < 0 || x.nights > MAX_NIGHTS) || ids.some((c, i) => i > 0 && tooClose(ids[i - 1], c))) return null;
  const open = end !== start, via = ids.slice(1, open ? undefined : -1);
  const km = (c: string) => findRoute(start, c)?.km ?? 0;
  // A booking needs one main destination: the last city, or the farthest one of a round trip.
  const to = open ? end : via.reduce((a, b) => (km(b) > km(a) ? b : a));
  // An open trip may end next to where it began, which the booking form would refuse as a local ride.
  if (tooClose(start, to)) return null;
  const nights = list.slice(0, open ? undefined : -1).map((x) => x.nights);
  return { slug: writeCities(list), via, to, open, start, nights, days: nights.reduce((a, b) => a + b, 0) + 1 };
}
