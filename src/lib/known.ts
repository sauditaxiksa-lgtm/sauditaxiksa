import { content } from "@/content";
import { getPlace, type Locale } from "@/content/places";
import type { Known } from "./plan";

const number = (s: string) => Number(s.replace("¼", ".25").replace("½", ".5").replace("¾", ".75"));
/** Driving times already published on the route pages. */
export function knownRoutes(locale: Locale): Known {
  return Object.fromEntries(content.en.routes.map((r) => {
    const m = r.hours.match(/^([\d¼½¾]+) to ([\d¼½¾]+) h/);
    if (!m) throw new Error(`Cannot read the driving time of "${r.slug}": ${r.hours}`);
    return [`${getPlace(r.from)!.node}|${getPlace(r.to)!.node}`, { hours: [number(m[1]), number(m[2])], slug: r.slug, crossing: content[locale].route(r.slug)!.crossing }];
  }));
}
