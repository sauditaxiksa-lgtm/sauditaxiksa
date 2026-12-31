import { nodes } from "@/content/map-data";
import { findRoute, getPlace, isCrossBorder, roadEdges, tooClose, type Country } from "@/content/places";
import { vehicles, type VehicleId } from "@/content/vehicles";

export type CrossingId = "causeway" | "khafji" | "ruqi" | "salwa" | "batha" | "ammar" | "haditha";
export type MiqatId = "qarn" | "hulayfah" | "yalamlam" | "juhfah" | "jeddah";
export type RailId = "haramain" | "east" | "north";
/** Driving time printed on a route page, so that the planner never disagrees with it. */
export type Known = Record<string, { hours: [number, number]; slug: string; crossing?: string }>;

/** Border posts by road, in the direction the pair is written. */
const borderRoads: Record<string, CrossingId[]> = {
  "khobar-manama": ["causeway"], "jubail-kuwait": ["khafji"], "riyadh-kuwait": ["ruqi"], "qassim-kuwait": ["ruqi"],
  "riyadh-doha": ["salwa"], "alahsa-doha": ["salwa"], "khobar-doha": ["salwa"], "doha-abudhabi": ["salwa", "batha"],
  "riyadh-abudhabi": ["batha"], "alahsa-abudhabi": ["batha"], "khobar-abudhabi": ["batha"], "tabuk-amman": ["ammar"], "sakaka-amman": ["haditha"], "qurayyat-amman": ["haditha"], "hafar-kuwait": ["ruqi"],
};
const crossingsOn = (a: string, b: string) => borderRoads[`${a}-${b}`] ?? [...(borderRoads[`${b}-${a}`] ?? [])].reverse();

const mountain = new Set(["taif-abha", "abha-jazan", "abha-najran", "albaha-abha", "wajh-alula", "redsea-alula"]);
const kmOf = (a: string, b: string) => roadEdges.find(([x, y]) => (x === a && y === b) || (x === b && y === a))![2];
const half = (n: number) => Math.max(0.5, Math.round(n * 2) / 2);

/** Main airport used for each city. Cities without their own use a neighbour's. */
const airportOf: Record<string, string> = { makkah: "jeddah", khobar: "dammam", jubail: "dammam", alkharj: "riyadh", kaec: "jeddah" };
const rail: [RailId, string[]][] = [["haramain", ["makkah", "jeddah", "kaec", "madinah"]], ["east", ["riyadh", "alahsa", "dammam", "khobar"]], ["north", ["riyadh", "qassim", "hail"]]];

/** Straight-line km, read back from the Mercator map. */
function airKm(a: string, b: string) {
  const perDegree = (nodes.dubai[0] - nodes.amman[0]) / (55.27 - 35.93), r = (perDegree * 180) / Math.PI;
  const merc = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  const lat = (y: number) => 2 * Math.atan(Math.exp((nodes.amman[1] - y) / r + merc(31.95))) - Math.PI / 2;
  const [[x1, y1], [x2, y2]] = [nodes[a], nodes[b]];
  return (Math.hypot(x2 - x1, y2 - y1) / perDegree) * 111.3 * Math.cos((lat(y1) + lat(y2)) / 2);
}

export type Stop = { kind: "place"; node: string; km: number; night?: boolean } | { kind: "border"; id: CrossingId };

export function planTrip(fromId: string, toId: string, people: number, bags: number, known: Known) {
  const from = getPlace(fromId), to = getPlace(toId), route = findRoute(fromId, toId);
  if (!from || !to || !route || tooClose(fromId, toId)) return null;
  const { path } = route;

  let km = 0, low = 0, high = 0;
  const stops: Stop[] = [{ kind: "place", node: path[0], km: 0 }];
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i], d = kmOf(a, b), slow = mountain.has(`${a}-${b}`) || mountain.has(`${b}-${a}`);
    km += d; low += d / (slow ? 75 : 100); high += d / (slow ? 62 : 88);
    for (const id of crossingsOn(a, b)) stops.push({ kind: "border", id });
    if (getPlace(b)) stops.push({ kind: "place", node: b, km });
  }
  const page = known[`${from.id}|${to.id}`] ?? known[`${to.id}|${from.id}`] ?? known[`${from.node}|${to.node}`] ?? known[`${to.node}|${from.node}`];
  const hours: [number, number] = page ? page.hours : [half(low), Math.max(half(high), half(low) + 0.5)];
  const borders = stops.filter((s) => s.kind === "border").map((s) => s.id);

  // Above twelve hours of driving, split the trip and sleep in the city nearest to each equal part.
  const nights = Math.max(0, Math.ceil(hours[1] / 12) - 1);
  const between = stops.slice(1, -1).filter((s) => s.kind === "place");
  for (let i = 1; i <= nights; i++) {
    const at = (km * i) / (nights + 1), best = between.filter((s) => !s.night).sort((x, y) => Math.abs(x.km - at) - Math.abs(y.km - at))[0];
    if (best) best.night = true;
  }
  const breaks = Math.floor((hours[0] - 0.5) / 2.5);

  // Countries where the travellers need permission to enter, in order.
  const enters: Country[] = [];
  const add = (c?: Country) => { if (c && c !== from.country && !enters.includes(c)) enters.push(c); };
  if (isCrossBorder(fromId, toId) && from.country !== "SA") add("SA");
  add(to.country);

  let miqat: MiqatId | null = null;
  if (to.node === "makkah") {
    miqat = path.includes("taif") ? "qarn" : path.includes("madinah") ? "hulayfah" : path.includes("jazan") || path.includes("abha") ? "yalamlam" : path.includes("yanbu") ? "juhfah" : "jeddah";
  }

  const fly = (n: string) => airportOf[n] ?? n, a = fly(from.node), b = fly(to.node);
  const flight = a === b || route.km < 350 ? null : { hours: half(airKm(a, b) / 750 + 0.4), from: a, to: b, near: a !== from.node || b !== to.node };
  const line = rail.find(([, l]) => l.includes(from.node) && l.includes(to.node) && !(l.includes("khobar") && [from.node, to.node].every((n) => n === "khobar" || n === "dammam")));
  const train = line ? { id: line[0], khobar: from.node === "khobar" || to.node === "khobar" } : null;

  const fits = vehicles.filter((v) => v.seats >= people && v.bags >= bags).map((v) => v.id);
  const best: "train" | "plane" | "car" | "group" = people >= 4 ? "group" : train && people <= 2 ? "train" : flight && route.km >= 700 ? "plane" : "car";
  const cross = borders.length ? (from.country === "SA" || to.country === "SA" ? corridorSlug[from.country === "SA" ? to.country : from.country] : "gcc-to-gcc") : null;

  return { from: from.id, to: to.id, km: route.km, hours, stops, borders, nights, breaks, enters, miqat, aroundMakkah: path.slice(1, -1).includes("makkah"), flight, train, fits: fits as VehicleId[], best, cross, page };
}
const corridorSlug: Record<Country, string | null> = { SA: null, BH: "saudi-bahrain", AE: "saudi-uae", QA: "saudi-qatar", KW: "saudi-kuwait", JO: "saudi-jordan" };
export type Plan = NonNullable<ReturnType<typeof planTrip>>;
