"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { multi } from "@/content/multi";
import { planner } from "@/content/planner";
import { countries, getPlace, placeName, tooClose, type Locale } from "@/content/places";
import { getVehicle } from "@/content/vehicles";
import { count, setAddress, useAddress } from "@/lib/address-state";
import { href } from "@/lib/links";
import { planTrip, type Known, type Plan } from "@/lib/plan";
import { LeaveTime } from "./LeaveTime";
import { Modes } from "./Modes";
import { Photo } from "./Photo";
import { PlaceOptions } from "./PlaceSelect";
import { StopPicker } from "./StopPicker";
import { RouteMap } from "./RouteMap";

const samples = [["riyadh", "dubai"], ["jed", "madinah"], ["dammam", "manama"], ["amman", "makkah"], ["riyadh", "abha"]];

export function TripPlanner({ locale, known }: { locale: Locale; known: Known }) {
  const t = planner[locale];
  const q = useAddress();
  const from = getPlace(q.get("from"))?.id ?? "", rawTo = getPlace(q.get("to"))?.id ?? "", to = tooClose(from, rawTo) ? "" : rawTo;
  const people = count(q.get("people"), 1, 60), bags = count(q.get("bags"), 0, 99);
  const plan = from && to ? planTrip(from, to, people, bags, known) : null;

  const set = (next: Partial<Record<"from" | "to" | "people" | "bags", string>>) => {
    const v = { from, to, people: String(people), bags: String(bags), ...next };
    if (tooClose(v.from, v.to)) v.to = "";
    setAddress(v);
  };
  const options = (max: number, min: number) => Array.from({ length: max - min + 1 }, (_, i) => <option key={i} value={i + min}>{i + min}</option>);

  return (
    <>
      <section className="bg-brand pb-12 text-white">
        <div className="wrap">
          <div className="grid grid-cols-2 items-end gap-x-3 gap-y-4 rounded-xl bg-white p-5 text-ink sm:p-6 lg:grid-cols-[1fr_auto_1fr_7rem_7rem]">
            <div className="col-span-2 lg:col-span-1"><label className="label" htmlFor="p-from">{t.from}</label>
              <select id="p-from" className="field" value={from} onChange={(e) => set({ from: e.target.value })}><PlaceOptions locale={locale} placeholder={t.choose} /></select></div>
            <button type="button" onClick={() => set({ from: to, to: from })} className="col-span-2 mx-auto flex size-12 items-center justify-center rounded-lg border border-line text-brand hover:bg-mist lg:col-span-1" aria-label={t.swap} title={t.swap}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="rotate-90 lg:rotate-0" aria-hidden="true"><path d="M3 7h13M12 3l4 4-4 4M17 13H4M8 9l-4 4 4 4" /></svg>
            </button>
            <div className="col-span-2 lg:col-span-1"><label className="label" htmlFor="p-to">{t.to}</label>
              <select id="p-to" className="field" value={to} onChange={(e) => set({ to: e.target.value })}><PlaceOptions locale={locale} placeholder={t.choose} from={from} /></select></div>
            <div><label className="label" htmlFor="p-people">{t.people}</label><select id="p-people" className="field" value={people} onChange={(e) => set({ people: e.target.value })}>{options(60, 1)}</select></div>
            <div><label className="label" htmlFor="p-bags">{t.bags}</label><select id="p-bags" className="field" value={bags} onChange={(e) => set({ bags: e.target.value })}>{options(60, 0)}</select></div>
          </div>

          <p className="mt-5 text-white/85">{multi[locale].linkText} <Link href={href(locale, "/multi-city-trip")} className="font-medium text-white underline underline-offset-4">{multi[locale].link}</Link></p>

          <div className="mt-8 grid items-center gap-x-12 gap-y-8 lg:grid-cols-[1fr_1.15fr]">
            <div aria-live="polite">
              {plan ? <Summary plan={plan} locale={locale} /> : <p className="text-xl">{t.empty}</p>}
              {!plan && (
                <div className="mt-6"><p className="text-white/80">{t.tryH}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {samples.map(([a, b]) => <li key={a + b}><button type="button" onClick={() => set({ from: a, to: b })} className="min-h-11 rounded-lg border border-white/50 px-4 hover:bg-white hover:text-brand">{placeName(a, locale)} – {placeName(b, locale)}</button></li>)}
                  </ul>
                </div>
              )}
            </div>
            <RouteMap from={from || undefined} to={to || undefined} locale={locale} label={plan ? t.mapLabel(placeName(from, locale), placeName(to, locale)) : t.link} className="mx-auto h-auto w-full max-w-[42rem]" />
          </div>
        </div>
      </section>
      {plan && <Details plan={plan} locale={locale} people={people} bags={bags} />}
    </>
  );
}

function Summary({ plan, locale }: { plan: Plan; locale: Locale }) {
  const t = planner[locale];
  const facts = [[t.distance, t.km(plan.km.toLocaleString("en-US"))], [t.drive, t.hours(plan.hours)], [t.borders, plan.borders.length ? plan.page?.crossing ?? plan.borders.map((b) => t.crossing[b]).join(locale === "ar" ? "، " : ", ") : t.none], [t.overnight, plan.nights ? t.nights(plan.nights) : t.noNight]];
  return (
    <>
      <h2 className="text-[clamp(1.7rem,1.2rem+1.8vw,2.6rem)]">{placeName(plan.from, locale)} – {placeName(plan.to, locale)}</h2>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5">
        {facts.map(([k, v]) => <div key={k}><dt className="text-white/75">{k}</dt><dd className="text-lg font-medium">{v}</dd></div>)}
      </dl>
    </>
  );
}

function Details({ plan, locale, people, bags }: { plan: Plan; locale: Locale; people: number; bags: number }) {
  const t = planner[locale], sep = locale === "ar" ? "، " : ", ";
  const car = getVehicle(plan.fits[0]), next = getVehicle(plan.fits[1]);
  const book = href(locale, `/book?${new URLSearchParams({ from: plan.from, to: plan.to, passengers: String(people), bags: String(bags), ...(car ? { vehicle: car.id } : {}) })}`);
  const know: ReactNode[] = [];
  if (plan.enters.length) know.push(<>{t.enter(plan.enters.map((c) => countries[c][locale]).join(sep))} {plan.cross && <Link className="link" href={href(locale, `/cross-border/${plan.cross}`)}>{t.crossLink}</Link>}</>);
  if (plan.borders.length) know.push(t.borderTime);
  if (plan.miqat) know.push(t.miqat[plan.miqat]);
  const end = getPlace(plan.to)!.node;
  if (end === "makkah") know.push(t.makkahOnly);
  if (end === "madinah") know.push(t.madinahOnly);
  if (plan.aroundMakkah) know.push(t.around);
  if (!plan.nights && plan.hours[1] > 9) know.push(t.longDay);
  know.push(t.breaks(plan.breaks));
  const city = (n: string) => placeName(n, locale);

  return (
    <div className="wrap grid gap-16 py-14 lg:py-16">
      <div className="grid items-start gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="grid gap-12">
          <section>
            <h2 className="h-section">{t.roadH}</h2>
            <ol className="mt-6">
              {plan.stops.map((s, i) => {
                const last = i === plan.stops.length - 1, border = s.kind === "border";
                return (
                  <li key={i} className="relative flex gap-5 pb-7 last:pb-0">
                    {!last && <span aria-hidden="true" className="absolute start-[.6875rem] top-3 h-full w-0.5 bg-brand" />}
                    <span aria-hidden="true" className={`relative mt-1 size-6 shrink-0 border-[5px] border-brand ${border ? "rotate-45 scale-75 bg-brand" : "rounded-full bg-white"}`} />
                    <div>
                      <p className="text-lg font-medium">{border ? t.crossing[s.id] : i === 0 ? placeName(plan.from, locale) : last ? placeName(plan.to, locale) : city(s.node)}</p>
                      <p className="text-soft">{border ? t.border : i === 0 ? t.start : `${last ? `${t.end}${sep}` : ""}${t.after(s.km.toLocaleString("en-US"))}${s.night ? `${sep}${t.night}` : ""}`}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
          <section>
            <h2 className="h-section">{t.knowH}</h2>
            <ul className="mt-4">{know.map((k, i) => <li key={i} className="border-b border-line py-3.5">{k}</li>)}</ul>
            {plan.page && <p className="mt-5"><Link className="link" href={href(locale, `/routes/${plan.page.slug}`)}>{t.page}</Link></p>}
          </section>
        </div>

        <aside className="overflow-hidden rounded-xl border border-line lg:sticky lg:top-24">
          {car && <Photo id={car.id} locale={locale} sizes="(min-width: 62rem) 23rem, 100vw" className="aspect-[3/2]" />}
          <div className="p-6">
            <h2 className="text-xl">{t.carH}</h2>
            <p className="text-soft">{t.carFor(people, bags)}</p>
            {car ? <>
              <p className="mt-4 text-2xl font-medium text-brand">{car[locale]}</p>
              <p>{locale === "ar" ? car.exampleAr : car.example}</p>
              <p className="text-soft">{t.seats(car.seats, car.bags)}</p>
              {next && <p className="mt-3 text-soft">{t.roomier} {next[locale]}</p>}
            </> : <p className="mt-4">{t.tooMany}</p>}
            <Link href={book} className="btn btn-blue mt-6 w-full">{t.send}</Link>
            <p className="mt-3 text-center text-sm text-soft">{t.sendNote}</p>
            <CopyLink copy={t.copy} copied={t.copied} />
          </div>
        </aside>
      </div>

      <StopPicker key={plan.from + plan.to} from={plan.from} to={plan.to} names={[placeName(plan.from, locale), placeName(plan.to, locale)]} locale={locale} query={`&passengers=${people}&bags=${bags}`} />

      <LeaveTime key={plan.to} plan={plan} locale={locale} book={book} />

      <section>
        <h2 className="h-section">{t.modesH}</h2>
        <p className="mt-3 text-lg text-soft">{t.modesP}</p>
        <p className="mt-5 max-w-[60ch] text-xl text-brand">{t.best[plan.best]}</p>
        <div className="mt-8"><Modes plan={plan} locale={locale} mark /></div>
        <p className="mt-6 text-sm text-soft">{t.note}</p>
      </section>
    </div>
  );
}

function CopyLink({ copy, copied }: { copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  const click = async () => { try { await navigator.clipboard.writeText(location.href); setDone(true); setTimeout(() => setDone(false), 2500); } catch { /* The address bar still has the link. */ } };
  return <p className="mt-4 text-center"><button type="button" onClick={click} className="link min-h-11 cursor-pointer" aria-live="polite">{done ? copied : copy}</button></p>;
}
