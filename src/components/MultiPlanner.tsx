"use client";
import Link from "next/link";
import { multi } from "@/content/multi";
import { countries, getPlace, placeName, tooClose, type Locale } from "@/content/places";
import { planner } from "@/content/planner";
import { MAX_CITIES, MAX_NIGHTS, readCities, writeCities } from "@/content/tour-plan";
import { getVehicle } from "@/content/vehicles";
import { count, setAddress, useAddress } from "@/lib/address-state";
import { href } from "@/lib/links";
import { planTrip, type Known } from "@/lib/plan";
import { PlaceOptions } from "./PlaceSelect";
import { RouteMap } from "./RouteMap";

type City = { id: string; nights: number };
const samples = ["jed,makkah.3,madinah.2,alula.2", "riyadh,manama.2,doha.2,dubai.3", "kuwait,dammam.1,riyadh.2,madinah.2,makkah.2"];
const read = (s: string): City[] => s.split(",").slice(0, MAX_CITIES).map((x) => { const [id, n] = x.split("."); return { id: getPlace(id)?.id ?? "", nights: Math.min(MAX_NIGHTS, Math.max(0, Math.round(Number(n)) || 0)) }; });
const icon = "flex size-11 items-center justify-center rounded-lg border border-line text-brand hover:bg-mist disabled:opacity-35";
const Arrow = ({ down }: { down?: boolean }) => <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className={down ? "rotate-180" : ""} aria-hidden="true"><path d="M8 14V3M3 8l5-5 5 5" /></svg>;

export function MultiPlanner({ locale, known }: { locale: Locale; known: Known }) {
  const t = multi[locale], p = planner[locale], sep = locale === "ar" ? "، " : ", ";
  const q = useAddress(), rows = q.get("cities") ? read(q.get("cities")!) : [];
  while (rows.length < 3) rows.push({ id: "", nights: rows.length ? 1 : 0 });
  const back = q.get("back") === "1", people = count(q.get("people"), 1, 60), bags = count(q.get("bags"), 0, 99);
  const save = (next: { rows?: City[]; back?: boolean; people?: string; bags?: string }) => {
    const list = next.rows ?? rows;
    setAddress({ cities: list.map((c) => c.id + (c.nights ? `.${c.nights}` : "")).join(","), back: (next.back ?? back) ? "1" : "0", people: next.people ?? String(people), bags: next.bags ?? String(bags) });
  };
  const edit = (i: number, c: Partial<City>) => save({ rows: rows.map((r, j) => (j === i ? { ...r, ...c } : r)) });
  const swap = (i: number, j: number) => { const n = [...rows]; [n[i], n[j]] = [n[j], n[i]]; save({ rows: n }); };

  // The first city is only the start, and the last city of an open trip is only the end: no nights are counted there.
  const filled = rows.filter((r) => r.id).map((r, i, a) => ({ ...r, nights: i === 0 || (!back && i === a.length - 1) ? 0 : r.nights }));
  const cities = back && filled.length ? [...filled, { id: filled[0].id, nights: 0 }] : filled;
  const clash = cities.some((c, i) => i > 0 && tooClose(cities[i - 1].id, c.id)) || (!back && filled.length > 2 && tooClose(filled[0].id, filled[filled.length - 1].id));
  const code = writeCities(cities), trip = filled.length > 2 && !clash ? readCities(code) : null;
  const legs = trip ? cities.slice(1).map((c, i) => planTrip(cities[i].id, c.id, people, bags, known)!) : [];
  const km = legs.reduce((a, l) => a + l.km, 0), hours: [number, number] = [legs.reduce((a, l) => a + l.hours[0], 0), legs.reduce((a, l) => a + l.hours[1], 0)];
  const borders = legs.reduce((a, l) => a + l.borders.length, 0), car = getVehicle(legs[0]?.fits[0]);
  const enters = [...new Set(legs.flatMap((l) => l.enters))], names = cities.map((c) => placeName(c.id, locale));
  const know = [enters.length > 0 && p.enter(enters.map((c) => countries[c][locale]).join(sep)), borders > 0 && p.borderTime, ...new Set(legs.map((l) => l.miqat && p.miqat[l.miqat])), cities.some((c) => c.id === "makkah") && p.makkahOnly, cities.some((c) => c.id === "madinah") && p.madinahOnly, legs.some((l) => l.aroundMakkah) && p.around].filter(Boolean) as string[];
  const book = trip && href(locale, `/book?${new URLSearchParams({ plan: code, type: trip.open ? "oneway" : "return", from: trip.start!, to: trip.to, passengers: String(people), bags: String(bags), ...(car ? { vehicle: car.id } : {}) })}`);
  const numbers = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => <option key={i} value={from + i}>{from + i}</option>);

  return (
    <>
      <section className="bg-brand pb-12 text-white">
        <div className="wrap grid items-center gap-x-12 gap-y-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="rounded-xl bg-white p-4 text-ink sm:p-6">
            <ol className="grid gap-3">
              {rows.map((r, i) => { const label = i ? t.city(i) : t.start, stay = i > 0 && (back || i < rows.length - 1); return (
                <li key={i} className="grid grid-cols-[1fr_auto] items-end gap-2 border-b border-line pb-3 sm:grid-cols-[1fr_8rem_auto] sm:border-0 sm:pb-0">
                  <div className="col-span-2 sm:col-span-1"><label className="label" htmlFor={`m-${i}`}>{label}</label>
                    <select id={`m-${i}`} className="field" value={r.id} onChange={(e) => edit(i, { id: e.target.value })}><PlaceOptions locale={locale} placeholder={t.choose} from={i ? rows[i - 1].id : undefined} /></select></div>
                  <div>{stay && <><label className="label" htmlFor={`m-n${i}`}>{t.nightsLabel}<span className="sr-only">: {label}</span></label>
                    <select id={`m-n${i}`} className="field" value={r.nights} onChange={(e) => edit(i, { nights: Number(e.target.value) })}><option value={0}>{t.none}</option>{numbers(1, MAX_NIGHTS)}</select></>}</div>
                  <div className="flex gap-1.5">
                    <button type="button" className={icon} disabled={!i} onClick={() => swap(i, i - 1)} aria-label={`${t.up}: ${label}`}><Arrow /></button>
                    <button type="button" className={icon} disabled={i === rows.length - 1} onClick={() => swap(i, i + 1)} aria-label={`${t.down}: ${label}`}><Arrow down /></button>
                    <button type="button" className={icon} disabled={rows.length <= 3} onClick={() => save({ rows: rows.filter((_, j) => j !== i) })} aria-label={`${t.remove}: ${label}`}><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg></button>
                  </div>
                </li>); })}
            </ol>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              {rows.length < MAX_CITIES && <button type="button" className="btn btn-line" onClick={() => save({ rows: [...rows, { id: "", nights: 1 }] })}>{t.add}</button>}
              <label className="flex min-h-11 cursor-pointer items-center gap-3"><input type="checkbox" checked={back} onChange={(e) => save({ back: e.target.checked })} className="size-5 accent-brand" />{t.back}</label>
            </div>
            <div className="mt-4 grid max-w-sm grid-cols-2 gap-3">
              <div><label className="label" htmlFor="m-people">{p.people}</label><select id="m-people" className="field" value={people} onChange={(e) => save({ people: e.target.value })}>{numbers(1, 60)}</select></div>
              <div><label className="label" htmlFor="m-bags">{p.bags}</label><select id="m-bags" className="field" value={bags} onChange={(e) => save({ bags: e.target.value })}>{numbers(0, 60)}</select></div>
            </div>
          </div>
          <div aria-live="polite">
            {trip ? (
              <dl className="mb-6 grid grid-cols-2 gap-x-6 gap-y-4">{[[t.totalKm, p.km(km.toLocaleString("en-US"))], [t.totalHours, p.hours(hours)], [t.length, t.days(trip.days)], [t.borders, borders || p.none]].map(([k, v]) => <div key={k}><dt className="text-white/75">{k}</dt><dd className="text-lg font-medium">{v}</dd></div>)}</dl>
            ) : <><p className="text-xl">{clash ? t.close : t.empty}</p>
              {!clash && <div className="my-6"><p className="text-white/80">{t.tryH}</p><ul className="mt-3 grid gap-2">{samples.map((s) => <li key={s}><button type="button" onClick={() => save({ rows: read(s), back: false })} className="min-h-11 rounded-lg border border-white/50 px-4 py-2 text-start hover:bg-white hover:text-brand">{read(s).map((c) => placeName(c.id, locale)).join(" – ")}</button></li>)}</ul></div>}</>}
            <RouteMap cities={trip ? cities.map((c) => c.id) : []} locale={locale} label={trip ? t.mapLabel(names.join(sep)) : t.link} className="mx-auto h-auto w-full max-w-[36rem]" />
          </div>
        </div>
      </section>
      {trip && book && (
        <div className="wrap grid items-start gap-x-14 gap-y-12 py-14 lg:grid-cols-[minmax(0,1fr)_23rem] lg:py-16">
          <div className="grid gap-12">
            <section>
              <h2 className="h-section">{t.drives}</h2>
              <ol className="mt-6 border-t-2 border-brand">{legs.map((l, i) => (
                <li key={i} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[1.7fr_1fr_1fr]">
                  <span className="text-lg font-medium">{l.page ? <Link className="text-brand hover:underline" href={href(locale, `/routes/${l.page.slug}`)}>{names[i]} – {names[i + 1]}</Link> : <>{names[i]} – {names[i + 1]}</>}</span>
                  <span className="text-soft">{p.km(l.km.toLocaleString("en-US"))}</span><span className="text-soft">{p.hours(l.hours)}</span>
                  <span className="text-soft sm:col-span-3">{[l.borders.map((b) => p.crossing[b]).join(sep), l.nights > 0 && t.long, cities[i + 1].nights > 0 && `${placeName(cities[i + 1].id, locale)}: ${t.nights(cities[i + 1].nights)}`].filter(Boolean).join(" · ")}</span>
                </li>))}</ol>
              <p className="mt-4 text-sm text-soft">{p.note}</p>
            </section>
            {know.length > 0 && <section><h2 className="h-section">{p.knowH}</h2><ul className="mt-4">{know.map((k) => <li key={k} className="border-b border-line py-3.5">{k}</li>)}</ul></section>}
          </div>
          <aside className="rounded-xl border border-line p-6 lg:sticky lg:top-24">
            <h2 className="text-xl">{p.carH}</h2><p className="text-soft">{p.carFor(people, bags)}</p>
            {car ? <><p className="mt-4 text-2xl font-medium text-brand">{car[locale]}</p><p className="text-soft">{p.seats(car.seats, car.bags)}</p></> : <p className="mt-4">{t.many}</p>}
            <Link href={book} className="btn btn-blue mt-6 w-full">{t.send}</Link><p className="mt-3 text-center text-sm text-soft">{t.sendNote}</p>
          </aside>
        </div>
      )}
    </>
  );
}
