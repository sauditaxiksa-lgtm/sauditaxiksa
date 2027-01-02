"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { dicts } from "@/content/dict";
import { planner } from "@/content/planner";
import { findRoute, getPlace, isCrossBorder, placeName, tooClose, type Locale } from "@/content/places";
import { href } from "@/lib/links";
import { todayInRiyadh } from "@/lib/today";
import { HeroContact } from "./HeroContact";
import { Photo } from "./Photo";
import { SearchBox } from "./SearchBox";
import { RouteMap } from "./RouteMap";
import { PlaceOptions } from "./PlaceSelect";

const EXAMPLE = ["riyadh", "dubai"] as const;

const never = () => () => {};

export function Hero({ locale }: { locale: Locale }) {
  // The page is built once and may be weeks old, so the browser works out today.
  const today = useSyncExternalStore(never, todayInRiyadh, () => undefined);
  const t = dicts[locale], f = t.form;
  const [type, setType] = useState<"oneway" | "return">("oneway");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const chosen = !!findRoute(from, to);
  const [a, b] = chosen ? [from, to] : EXAMPLE;
  const route = findRoute(a, b)!;

  return (
    <section className="bg-brand text-white">
      <div className="relative">
      <Photo id="riyadh" locale={locale} decorative preload sizes="100vw" className="absolute! inset-0" />
      {/* Darkest behind the headline, clear enough elsewhere to show the city. */}
      <div aria-hidden="true" className="absolute inset-0 bg-brand/75 lg:bg-transparent lg:bg-linear-to-r lg:from-brand/95 lg:via-brand/70 lg:to-brand/20 lg:rtl:bg-linear-to-l" />
      <div className="wrap relative grid items-center gap-x-12 gap-y-8 py-10 lg:min-h-[36rem] lg:grid-cols-[minmax(0,1fr)_25rem] lg:py-14">
        <div className="min-w-0">
          <h1 className="max-w-[17ch] text-[clamp(2.1rem,1.3rem+2.9vw,3.5rem)]">{t.hero.title}</h1>
          <p className="mt-5 max-w-[54ch] text-lg text-white/85">{t.hero.sub}</p>
          <HeroContact locale={locale} solid />
          <div className="relative z-10 mt-8 max-w-[38rem]"><SearchBox locale={locale} id="s-home" /></div>
        </div>

        <form action={href(locale, "/book")} className="self-start rounded-xl bg-white p-5 text-ink sm:p-6">
          <fieldset className="mb-5 grid grid-cols-2 rounded-lg bg-mist p-1 text-[.9rem]">
            <legend className="sr-only">{f.trip}</legend>
            {(["oneway", "return"] as const).map((v) => (
              <label key={v} className="cursor-pointer rounded-md px-1 py-2 text-center font-medium text-soft has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-[#6f7bff]">
                <input type="radio" name="type" value={v} checked={type === v} onChange={() => setType(v)} className="sr-only" />
                {f[v]}
              </label>
            ))}
          </fieldset>
          <div className="grid grid-cols-2 gap-x-3 gap-y-4">
            <div className="col-span-2">
              <label className="label" htmlFor="h-from">{f.from}</label>
              <select id="h-from" name="from" required className="field" value={from} onChange={(e) => { setFrom(e.target.value); if (tooClose(e.target.value, to)) setTo(""); }}><PlaceOptions locale={locale} placeholder={f.choose} /></select>
            </div>
            <div className="col-span-2">
              <label className="label" htmlFor="h-to">{f.to}</label>
              <select id="h-to" name="to" required className="field" value={to} onChange={(e) => setTo(e.target.value)}><PlaceOptions locale={locale} placeholder={f.choose} from={from} /></select>
            </div>
            <div>
              <label className="label" htmlFor="h-date">{f.date}</label>
              <input id="h-date" name="date" type="date" min={today} required className="field" />
            </div>
            <div>
              <label className="label" htmlFor="h-time">{f.time}</label>
              <input id="h-time" name="time" type="time" required className="field" />
            </div>
            <div className="col-span-2">
              <label className="label" htmlFor="h-people">{f.passengers}</label>
              <input id="h-people" name="passengers" type="number" min={1} max={60} defaultValue={2} required className="field" />
            </div>
          </div>
          <button className="btn btn-blue mt-5 w-full text-lg">{f.next}</button>
          <p className="mt-3 text-center text-sm text-soft">{f.nextNote}</p>
        </form>

      </div>
      </div>

      <div className="wrap grid items-center gap-x-12 gap-y-6 py-10 lg:grid-cols-[minmax(0,1.5fr)_1fr] lg:py-14">
        <RouteMap from={a} to={b} locale={locale} label={`${t.hero.mapLabel}: ${placeName(a, locale)}, ${placeName(b, locale)}`} className="mx-auto h-auto w-full max-w-[46rem]" />
        <div aria-live="polite">
          {!chosen && <p className="text-white/80">{t.hero.example}</p>}
          <p className="text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] font-medium leading-tight">{placeName(a, locale)} – {placeName(b, locale)}</p>
          <p className="mt-3 text-lg text-white/85">{t.hero.about} {route.km.toLocaleString("en-US")} {t.hero.km}{locale === "ar" ? "، " : ", "}{crossings(a, b, t)}</p>
          <p className="mt-5"><Link href={href(locale, `/trip-planner?from=${a}&to=${b}`)} className="btn btn-white">{planner[locale].link}</Link></p>
        </div>
      </div>
    </section>
  );
}

function crossings(a: string, b: string, t: (typeof dicts)["en"]) {
  if (!isCrossBorder(a, b)) return t.hero.noBorder;
  // Trips that neither start nor end in Saudi Arabia drive through it.
  const n = getPlace(a)!.country === "SA" || getPlace(b)!.country === "SA" ? 1 : 2;
  return n === 1 ? t.hero.border : t.hero.borders;
}
