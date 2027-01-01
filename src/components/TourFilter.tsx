"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { discover } from "@/content/discover";
import type { Locale } from "@/content/places";
import { setAddress, useAddress } from "@/lib/address-state";
import { href } from "@/lib/links";

type Item = { id: string; days: number; start: string; cross: boolean; card: ReactNode };
/** The choice lives in the address. Without one, as search engines see the page, every plan is listed. */
export function TourFilter({ locale, items, starts }: { locale: Locale; items: Item[]; starts: [id: string, name: string][] }) {
  const t = discover[locale], q = useAddress(), of = (k: string, ok: string[]) => { const v = q.get(k) ?? ""; return ok.includes(v) ? v : ""; };
  const now = { days: of("days", ["day", "short", "long"]), start: of("start", starts.map((s) => s[0])), side: of("side", ["home", "cross"]) };
  const list = items.filter((i) => (!now.days || now.days === (i.days === 1 ? "day" : i.days <= 4 ? "short" : "long")) && (!now.start || i.start === now.start) && (!now.side || (now.side === "cross") === i.cross));
  const group = (label: string, key: keyof typeof now, options: [string, string][]) => (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2"><span className="me-1 text-sm text-soft">{label}</span>
      {options.map(([v, name]) => <button key={v} type="button" aria-pressed={now[key] === v} onClick={() => setAddress(Object.fromEntries(Object.entries({ ...now, [key]: v }).filter(([, x]) => x)))} className={`min-h-11 cursor-pointer rounded-full border px-4 ${now[key] === v ? "border-brand bg-brand text-white" : "border-line hover:border-brand hover:text-brand"}`}>{name}</button>)}
    </div>
  );
  return (
    <div className="grid gap-10">
      <section aria-label={t.filter} className="grid gap-4 rounded-xl border border-line p-5 sm:p-6">
        {group(t.length, "days", [["", t.any], ["day", t.oneDay], ["short", t.short], ["long", t.long]])}
        {group(t.from, "start", [["", t.any], ...starts])}
        {group(t.border, "side", [["", t.any], ["home", t.home], ["cross", t.cross]])}
        <p aria-live="polite" className="font-medium text-brand">{list.length ? t.found(list.length) : t.none}</p>
        {!list.length && <p><Link className="btn btn-line" href={href(locale, "/multi-city-trip")}>{t.own}</Link></p>}
      </section>
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{list.map((i) => <li key={i.id}>{i.card}</li>)}</ul>
    </div>
  );
}
