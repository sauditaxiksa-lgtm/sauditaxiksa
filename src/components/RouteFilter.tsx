"use client";
import { useState, type ReactNode } from "react";
import { explore } from "@/content/explore";
import type { Locale } from "@/content/places";

/** Hides rows through the page's CSS (see globals.css), so every route stays in the page for people and search engines. */
export function RouteFilter({ locale, rows, children }: { locale: Locale; rows: string[]; children: ReactNode }) {
  const t = explore[locale], [far, setFar] = useState(""), [side, setSide] = useState("");
  const n = rows.filter((r) => (!far || r.startsWith(far)) && (!side || r.endsWith(side))).length;
  const group = (label: string, value: string, set: (v: string) => void, options: string[][]) => (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2"><span className="me-1 text-sm text-soft">{label}</span>
      {options.map(([v, name]) => <button key={v} type="button" aria-pressed={value === v} onClick={() => set(v)} className={`min-h-11 cursor-pointer rounded-full border px-4 ${value === v ? "border-brand bg-brand text-white" : "border-line hover:border-brand hover:text-brand"}`}>{name}</button>)}
    </div>
  );
  return (
    <div className="route-filter grid gap-14" data-far={far} data-side={side}>
      <section aria-label={t.filters} className="grid gap-4 rounded-xl border border-line p-5 sm:p-6">
        {group(t.distance, far, setFar, [["", t.any], ["near", t.near], ["mid", t.mid], ["far", t.far]])}
        {group(t.border, side, setSide, [["", t.any], ["home", t.home], ["cross", t.cross]])}
        <p aria-live="polite" className="font-medium text-brand">{n ? t.found(n) : t.none}</p>
      </section>
      {children}
    </div>
  );
}
