"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { helperText } from "@/content/helpers";
import type { Locale } from "@/content/places";
import { vehicles } from "@/content/vehicles";
import { count, setAddress, useAddress } from "@/lib/address-state";
import { href } from "@/lib/links";
import { Photo } from "./Photo";

type Extra = Record<string, { path: string; good: string[]; not: string[] }>;
/** All cars in one table. The choice of cars and the group size live in the address, so the comparison can be shared. */
export function CompareCars({ locale, extra }: { locale: Locale; extra: Extra }) {
  const t = helperText[locale], q = useAddress(), ar = locale === "ar", sized = q.get("people") !== null || q.get("bags") !== null;
  const people = count(q.get("people"), 1, 60), bags = count(q.get("bags"), 0, 60);
  const asked = (q.get("cars") ?? "").split("."), some = vehicles.filter((v) => asked.includes(v.id)), shown = some.length > 1 ? some : vehicles;
  const fit = vehicles.filter((v) => v.seats >= people && v.bags >= bags);
  const set = (next: Record<string, string>) => setAddress({ ...(shown.length < vehicles.length ? { cars: shown.map((v) => v.id).join(".") } : {}), ...(sized ? { people: String(people), bags: String(bags) } : {}), ...next });
  const toggle = (id: string) => { const list = vehicles.filter((v) => (v.id === id) !== shown.includes(v)); if (list.length > 1) set({ cars: list.map((v) => v.id).join(".") }); };
  const pick = (id: string, label: string, key: "people" | "bags", value: number, min: number) => (
    <div className="w-32"><label className="label" htmlFor={id}>{label}</label><select id={id} className="field" value={value} onChange={(e) => set({ people: String(people), bags: String(bags), [key]: e.target.value })}>{Array.from({ length: 31 - min }, (_, i) => <option key={i} value={i + min}>{i + min}</option>)}</select></div>
  );
  const list = (items: string[]) => <ul className="grid gap-1.5">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
  const r = t.rows, rows: [string, (v: (typeof vehicles)[number]) => ReactNode][] = [
    [r.seats, (v) => <span className="text-2xl font-medium">{v.seats}</span>], [r.bags, (v) => <span className="text-2xl font-medium">{v.bags}</span>], [r.model, (v) => (ar ? v.exampleAr : v.example)], [r.best, (v) => (ar ? v.bestAr : v.best)],
    [r.good, (v) => list(extra[v.id].good)], [r.not, (v) => list(extra[v.id].not)], [r.note, (v) => (ar ? v.noteAr : v.note)],
  ];
  return (
    <>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-5 rounded-xl bg-mist p-5 sm:p-6">
        <div className="flex gap-3">{pick("c-people", t.people, "people", people, 1)}{pick("c-bags", t.bags, "bags", bags, 0)}</div>
        <div role="group" aria-label={t.show}><span className="label">{t.show}</span><div className="flex flex-wrap gap-2">{vehicles.map((v) => { const on = shown.includes(v); return <button key={v.id} type="button" aria-pressed={on} disabled={on && shown.length === 2} onClick={() => toggle(v.id)} className={`min-h-12 cursor-pointer rounded-full border px-4 disabled:cursor-not-allowed ${on ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand hover:text-brand"}`}>{v[locale]}</button>; })}</div></div>
      </div>
      <div aria-live="polite">{sized && !fit.length && <p className="mt-6 text-lg font-medium text-brand">{t.none} <Link className="link" href={href(locale, `/book?passengers=${people}&bags=${bags}`)}>{t.ask}</Link></p>}</div>
      <p className="mt-6 text-sm text-soft lg:hidden">{t.swipe}</p>
      <div className="relative -mx-5 mt-3 overflow-x-auto px-5 lg:mt-8" tabIndex={0} role="region" aria-label={t.compare}>
        <table className="w-full table-fixed border-collapse text-start" style={{ minWidth: `${6 + shown.length * 11.5}rem` }}>
          <thead><tr><th scope="col" className="w-24 text-start sm:w-36"><span className="sr-only">{t.row}</span></th>
            {shown.map((v) => { const ok = fit.includes(v), top = v === fit[0]; return (
              <th key={v.id} scope="col" className="p-2 pb-5 text-start align-bottom font-normal">
                <span className="mb-2 block min-h-7">{sized && <span className={`inline-block rounded-full px-3 py-0.5 text-sm font-medium ${top ? "bg-brand text-white" : ok ? "bg-mist text-brand" : "text-soft"}`}>{top ? t.best : ok ? t.fits : t.small}</span>}</span>
                <Photo id={v.id} locale={locale} sizes="(min-width: 62rem) 14rem, 11rem" className={`aspect-[3/2] rounded-xl ${sized && !ok ? "opacity-45" : ""} ${sized && top ? "ring-3 ring-brand" : ""}`} />
                <Link href={href(locale, extra[v.id].path)} className="mt-3 block text-lg font-medium text-brand hover:underline">{v[locale]}</Link>
              </th>); })}
          </tr></thead>
          <tbody>{rows.map(([name, cell]) => <tr key={name} className="border-t border-line align-top"><th scope="row" className="sticky start-0 z-10 bg-white py-4 pe-3 text-start text-sm font-normal text-soft">{name}</th>{shown.map((v) => <td key={v.id} className="p-2 py-4 text-[.95rem]">{cell(v)}</td>)}</tr>)}
            <tr className="border-t border-line"><td className="sticky start-0 bg-white" />{shown.map((v) => <td key={v.id} className="p-2 py-5"><Link href={href(locale, `/book?vehicle=${v.id}${sized ? `&passengers=${people}&bags=${bags}` : ""}`)} className="btn btn-blue w-full px-3!">{t.price}<span className="sr-only">: {v[locale]}</span></Link></td>)}</tr></tbody>
        </table>
      </div>
    </>
  );
}
