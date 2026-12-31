"use client";
import { useState, useSyncExternalStore } from "react";
import { dicts } from "@/content/dict";
import { discover } from "@/content/discover";
import type { Locale } from "@/content/places";
import { href } from "@/lib/links";
import { todayInRiyadh } from "@/lib/today";

const never = () => () => {};

/** Date, time and people for one known route. Opens the booking form with these filled in. */
export function QuickBook({ locale, from, to, names, label }: { locale: Locale; from: string; to: string; names: [string, string]; label: string }) {
  const f = dicts[locale].form, t = discover[locale], today = useSyncExternalStore(never, todayInRiyadh, () => undefined);
  const [back, setBack] = useState(false), [a, b] = back ? [to, from] : [from, to], [x, y] = back ? [names[1], names[0]] : names;
  return (
    <form action={href(locale, "/book")} aria-label={t.quick} className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4">
      <input type="hidden" name="from" value={a} /><input type="hidden" name="to" value={b} />
      <div className="col-span-2 flex items-center justify-between gap-3 rounded-lg border border-line bg-white py-1 pe-1 ps-4">
        <p aria-live="polite" className="py-1.5 font-medium text-brand"><span className="sr-only">{t.way}: </span>{x} {locale === "ar" ? "←" : "→"} {y}</p>
        <button type="button" onClick={() => setBack(!back)} aria-label={t.swap} className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-brand hover:bg-mist">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6.500h14M13.500 3 17 6.500 13.500 10M17 13.500H3M6.500 10 3 13.500 6.500 17" /></svg>
        </button>
      </div>
      <div className="min-w-0"><label className="label" htmlFor="q-date">{f.date}</label><input id="q-date" name="date" type="date" min={today} required className="field px-2.5!" /></div>
      <div className="min-w-0"><label className="label" htmlFor="q-time">{f.time}</label><input id="q-time" name="time" type="time" required className="field px-2.5!" /></div>
      <div className="col-span-2"><label className="label" htmlFor="q-people">{f.passengers}</label><input id="q-people" name="passengers" type="number" min={1} max={60} defaultValue={2} required className="field" /></div>
      <button className="btn btn-blue col-span-2">{label}</button>
    </form>
  );
}
