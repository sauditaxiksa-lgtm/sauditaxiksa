"use client";
import Link from "next/link";
import { explore, kindOrder } from "@/content/explore";
import type { Locale } from "@/content/places";
import { useAddress } from "@/lib/address-state";
import { href } from "@/lib/links";
import { getShelf, parsePaths, setShelf, useIndex, useShelf } from "@/lib/shelf";
import { PageCard, Recent } from "./PageCards";
import { Resume } from "./Resume";
import { SearchBox } from "./SearchBox";
import { ShareButton } from "./ShareButton";

const starters = ["/locations/makkah/", "/locations/madinah/", "/routes/riyadh-to-bahrain/", "/guides/alula/"];

/** The visitor's saved pages, or a list somebody sent them (`?list=` in the address). */
export function SavedList({ locale }: { locale: Locale }) {
  const t = explore[locale], sent = parsePaths(useAddress().get("list") ?? ""), own = useShelf("saved");
  const { index, failed } = useIndex(locale, true);
  const get = (list: string[]) => list.map((p) => index?.find((e) => e.p === p)).filter((e) => e !== undefined);
  // A link with nothing we know in it is treated as no link.
  const theirs = get(sent), shared = theirs.length > 0, list = shared ? theirs : get(own), cities = list.filter((e) => e.place).slice(0, 6);
  const pill = "btn btn-line gap-2!";
  if (failed) return <p className="wrap py-16 text-lg">{t.failed}</p>;
  if (!index) return <div className="min-h-96" />;
  return (
    <div className="wrap grid gap-14 py-12 lg:py-16">
      <Resume locale={locale} />
      {shared && <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl bg-mist p-6">
        <div><h2 className="text-2xl">{t.sharedH}</h2><p className="mt-1 text-soft">{t.sharedText}</p></div>
        <div className="flex flex-wrap gap-3"><button type="button" className="btn btn-blue" onClick={() => setShelf("saved", [...new Set([...getShelf("saved"), ...list.map((e) => e.p)])])}>{list.every((e) => own.includes(e.p)) ? `✓ ${t.saved}` : t.saveAll}</button><a href={href(locale, "/saved")} className="btn btn-line">{t.mine}</a></div>
      </div>}
      {!list.length && <section>
        <h2 className="h-section">{t.empty}</h2><p className="mt-2 text-lg text-soft">{t.emptyText}</p>
        <div className="mt-6 max-w-2xl rounded-2xl bg-brand p-4 sm:p-6"><SearchBox locale={locale} id="s-saved" /></div>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{get(starters).map((e) => <li key={e.p}><PageCard e={e} locale={locale} /></li>)}</ul>
      </section>}
      {cities.length > 2 && <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl bg-brand p-6 text-white sm:p-8">
        <div><h2 className="text-2xl">{t.multi(cities.length)}</h2><p className="mt-1 text-white/85">{t.multiText}</p></div>
        <Link href={href(locale, `/multi-city-trip?cities=${cities.map((e) => e.place).join(",")}`)} className="btn btn-white">{t.plan2}</Link>
      </div>}
      {kindOrder.map((k) => { const some = list.filter((e) => e.k === k); return some.length > 0 && (
        <section key={k}><h2 className="h-section">{t.kinds[k]}</h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">{some.map((e) => <li key={e.p}><PageCard e={e} locale={locale} /></li>)}</ul></section>); })}
      {list.length > 0 && !shared && <div className="flex flex-wrap gap-3">
        <ShareButton locale={locale} label={t.shareList} url={`${href(locale, "/saved")}?list=${encodeURIComponent(list.map((e) => e.p).join(" "))}`} className={pill} />
        <button type="button" className={pill} onClick={() => setShelf("saved", [])}>{t.clearAll}</button>
      </div>}
      <Recent locale={locale} />
    </div>
  );
}
