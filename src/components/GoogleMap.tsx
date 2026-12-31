import type { Locale } from "@/content/places";
import { googleMap, mapQuery, roadZoom } from "@/content/google-map";

/** Google's own map: the road between two places, or one city when there is no destination. Needs no key. */
export function GoogleMap({ from, to, names, locale }: { from: string; to?: string; /** As the page calls them. */ names: string[]; locale: Locale }) {
  const t = googleMap[locale], a = mapQuery(from), b = to && mapQuery(to);
  const src = (z: number) => `https://www.google.com/maps?${new URLSearchParams({ ...(b ? { saddr: a, daddr: b, dirflg: "d" } : { q: a }), z: `${z}`, hl: locale, output: "embed" })}`;
  const open = b ? new URLSearchParams({ api: "1", origin: a, destination: b, travelmode: "driving" }) : new URLSearchParams({ api: "1", query: a });
  const title = b ? t.roadH(names[0], names[1]) : t.cityH(names[0]);
  // A road needs another zoom on a phone. The browser never loads the lazy frame that is hidden.
  const frames: [number, string][] = to ? [[roadZoom(from, to, 290, 230), "sm:hidden"], [roadZoom(from, to, 480, 330), "max-sm:hidden"]] : [[10, ""]];
  return (
    <section id="map" className="scroll-mt-36">
      <h2 className="h-section">{title}</h2>
      <p className="mb-6 mt-2 max-w-[62ch] text-soft">{b ? t.roadText : t.cityText(names[0])}</p>
      {frames.map(([z, show]) => <iframe key={show} src={src(z)} title={title} loading="lazy" allowFullScreen className={`block h-[24rem] w-full rounded-xl border border-line bg-mist sm:h-[28rem] ${show}`} />)}
      <p className="mt-3"><a className="link inline-flex min-h-11 items-center" href={`https://www.google.com/maps/${b ? "dir" : "search"}/?${open}`} target="_blank" rel="noopener noreferrer">{t.open}</a></p>
    </section>
  );
}
