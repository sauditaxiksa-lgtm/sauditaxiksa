import { bends, landSaudi, landServed, mapSize, nodes } from "@/content/map-data";
import { findRoute, getPlace, outlying, placeName, places, roadEdges, type Locale } from "@/content/places";

const segment = (a: string, b: string) => {
  const fwd = bends[`${a}-${b}`], back = bends[`${b}-${a}`];
  return [nodes[a], ...(fwd ?? (back ? [...back].reverse() : [])), nodes[b]];
};
const line = (pts: [number, number][]) => "M" + pts.map((p) => p.join(" ")).join("L");
const network = roadEdges.filter((e) => !outlying.has(e[0]) && !outlying.has(e[1])).map(([a, b]) => line(segment(a, b))).join("");

type Side = "l" | "r" | "t" | "b";
/** Always-visible labels. The selected start and end are labelled as well. */
const labels: [string, Side][] = [
  ["amman", "r"], ["tabuk", "l"], ["madinah", "l"], ["jeddah", "l"], ["riyadh", "b"], ["kuwait", "r"], ["manama", "r"], ["doha", "r"], ["dubai", "r"], ["abha", "l"], ["hail", "t"],
];
/** Where the name of a smaller town goes, away from its neighbours. */
const outlyingSide: Record<string, Side> = { aljouf: "b", turaif: "r", qurayyat: "b", hafar: "l", wajh: "l", redsea: "r", neom: "b", bisha: "b", albaha: "l", dawadmi: "l", wadi: "r", sharurah: "b" };
const spot: Record<Side, [number, number, "start" | "middle" | "end"]> = { l: [-11, 5, "end"], r: [11, 5, "start"], t: [0, -12, "middle"], b: [0, 24, "middle"] };

export function RouteMap({ from, to, cities, locale, label, className }: { from?: string; to?: string; /** A trip through several cities, instead of from and to. */ cities?: string[]; locale: Locale; label: string; className?: string }) {
  const ids = cities ?? [from, to], routes = ids.slice(1).map((c, i) => findRoute(ids[i], c)), route = routes.length > 0 && routes.every(Boolean);
  const ends = [...new Set(ids.map((c) => getPlace(c)?.node))].filter((n) => n !== undefined);
  const a = getPlace(from)?.node, b = getPlace(to)?.node;
  const path = route ? routes.map((r) => line(r!.path.slice(1).flatMap((n, i) => segment(r!.path[i], n).slice(i ? 1 : 0)))).join("") : "";
  const shown = new Map(labels);
  if (route) for (const n of ends) if (!shown.has(n)) shown.set(n, n === "abudhabi" ? "b" : n === "makkah" || n === "taif" ? "r" : n === "alkharj" ? "b" : outlyingSide[n] ?? "t");
  if (ends.includes("alkharj") && route) shown.set("riyadh", "t");
  if (route && (ends.includes("turaif") || ends.includes("qurayyat"))) shown.set("amman", ends.includes("turaif") ? "b" : "r");
  if (route && ends.includes("redsea") && ends.includes("yanbu")) shown.set("yanbu", "r");
  if (route && ends.includes("neom")) shown.set("tabuk", "r");
  // Neighbours whose names would sit on top of each other
  if (a === "dammam" || b === "dammam" || a === "khobar" || b === "khobar") if (a !== "manama" && b !== "manama") shown.delete("manama");
  if (cities && (ends.includes("khobar") || ends.includes("dammam")) && !ends.includes("manama")) shown.delete("manama");
  const cityNodes = places.filter((p) => !p.airport && !outlying.has(p.id)).map((p) => p.id);

  return (
    <svg viewBox={`0 0 ${mapSize.w} ${mapSize.h}`} role="img" aria-label={label} className={className} direction="ltr">
      <path d={landServed} fill="#fff" fillOpacity=".2" stroke="#fff" strokeOpacity=".4" strokeWidth=".8" />
      <path d={landSaudi} fill="#fff" fillOpacity=".12" stroke="#fff" strokeOpacity=".4" strokeWidth=".8" />
      <path d={network} fill="none" stroke="#fff" strokeOpacity=".32" strokeWidth="1.2" strokeLinejoin="round" />
      {cityNodes.map((n) => <circle key={n} cx={nodes[n][0]} cy={nodes[n][1]} r="2.6" fill="#fff" fillOpacity=".75" />)}
      {route && (
        <g key={path}>
          <path d={path} pathLength={1} className="route-line" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          {ends.map((n) => (
            <circle key={n} cx={nodes[n][0]} cy={nodes[n][1]} r="7.5" fill="#00008b" stroke="#fff" strokeWidth="3.5" />
          ))}
        </g>
      )}
      {[...shown].map(([n, side]) => {
        const [dx, dy, anchor] = spot[side];
        const on = route && ends.includes(n);
        return (
          <text key={n} x={nodes[n][0] + dx} y={nodes[n][1] + dy} textAnchor={anchor} fill="#fff" fillOpacity={on ? 1 : 0.8} fontSize={on ? 19 : 15} fontWeight={on ? 600 : 400}
            stroke="#00008b" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke">
            {placeName(n, locale).replace(/ \(.*/, "")}
          </text>
        );
      })}
    </svg>
  );
}
