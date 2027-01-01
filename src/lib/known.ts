import { content } from "@/content";
import { getPlace, type Locale } from "@/content/places";
import { isDeparture } from "@/content/routes-departure";
import type { Known } from "./plan";

const number = (s: string) => Number(s.replace("¼", ".25").replace("½", ".5").replace("¾", ".75"));
/** Driving times already published on the route pages. */
export function knownRoutes(locale: Locale): Known {
  return Object.fromEntries(content.en.routes.filter((r) => !isDeparture(r)).flatMap((r) => {
    const m = r.hours.match(/^([\d¼½¾]+) to ([\d¼½¾]+) h/);
    if (!m) throw new Error(`Cannot read the driving time of "${r.slug}": ${r.hours}`);
    const page: Known[string] = { hours: [number(m[1]), number(m[2])], slug: r.slug, crossing: content[locale].route(r.slug)!.crossing };
    const a = getPlace(r.from)!.node, b = getPlace(r.to)!.node;
    // An airport and its city can each have a page. The airport page stands in for the city only when the city has none.
    if (content.en.routes.some((o) => o !== r && !isDeparture(o) && ((o.from === a && o.to === b) || (o.from === b && o.to === a)))) return [[`${r.from}|${r.to}`, page]];
    return [[`${r.from}|${r.to}`, page], [`${a}|${b}`, page]];
  }));
}
