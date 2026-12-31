import Link from "next/link";
import { content } from "@/content";
import { guideFor, guideUi } from "@/content/guides";
import { getPlace, placeName } from "@/content/places";
import { sights, sightTime } from "@/content/sights";
import { sightsFor } from "@/content/stops";
import { tripExtras } from "@/content/trip-extras";
import type { Booking } from "@/lib/bookings";
import { href } from "@/lib/links";
import { routeLabel, tripCities } from "@/lib/messages";
import { Photo } from "./Photo";
import { RouteMap } from "./RouteMap";

export function TripMap({ b }: { b: Booking }) {
  const cities = tripCities(b) ?? [b.from_id, b.to_id];
  return <div className="mt-8 rounded-xl bg-brand p-3 text-white"><RouteMap cities={cities} locale={b.locale} label={`${tripExtras[b.locale].mapOf}: ${routeLabel(b, b.locale)}`} className="h-auto w-full" /></div>;
}

/** Sights on this road that are not in the booking yet, and our own pages about where it goes. */
export function TripRoad({ b }: { b: Booking }) {
  const t = tripExtras[b.locale], cities = tripCities(b) ?? [b.from_id, b.to_id], have = JSON.parse(b.stops || "[]") as string[];
  const list = [...new Set(cities.slice(1).flatMap((c, i) => sightsFor(cities[i], c)))].filter((x) => !have.includes(x)).slice(0, 4);
  const nodes = [...new Set(cities.slice(1).map((c) => getPlace(c)!.node))], from = getPlace(b.from_id)!.node;
  const pages = nodes.filter((n) => n !== from).flatMap((n) => { const g = guideFor(n), l = content[b.locale].locations.find((x) => x.placeId === n); return g ? [[`/guides/${g.slug}`, guideUi[b.locale].link(g[b.locale].name)]] : l ? [[`/locations/${l.slug}`, placeName(n, b.locale)]] : []; }).slice(0, 4);
  return (
    <>
      {list.length > 0 && <div className="mt-8"><h2 className="text-2xl">{t.alongH}</h2><p className="mt-1 text-soft">{t.alongText}</p>
        <ul className="mt-4 grid grid-cols-2 gap-4">{list.map((id) => <li key={id}><Photo id={sights[id].photo} locale={b.locale} decorative sizes="(min-width: 62rem) 16rem, 50vw" className="aspect-[3/2] rounded-xl" /><p className="mt-2 font-medium leading-snug">{sights[id][b.locale].name}</p><p className="text-sm text-soft">{sightTime(id, b.locale)}</p></li>)}</ul></div>}
      {pages.length > 0 && <div className="mt-8"><h2 className="text-2xl">{t.readH}</h2><ul className="mt-3 grid gap-1">{pages.map(([p, name]) => <li key={p}><Link className="link inline-flex min-h-11 items-center" href={href(b.locale, p)}>{name}</Link></li>)}</ul></div>}
    </>
  );
}
