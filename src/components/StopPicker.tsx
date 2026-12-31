"use client";
import Link from "next/link";
import { useState } from "react";
import { sights, sightText, sightTime } from "@/content/sights";
import { MAX_STOPS, sightsFor } from "@/content/stops";
import type { Locale } from "@/content/places";
import { href } from "@/lib/links";
import { Photo } from "./Photo";

/** Sights along one route. What is chosen here arrives ticked in the booking form. */
export function StopPicker({ from, to, names, locale, query = "" }: { from: string; to: string; names: [string, string]; locale: Locale; query?: string }) {
  const [picked, setPicked] = useState<string[]>([]), list = sightsFor(from, to), t = sightText[locale];
  if (!list.length) return null;
  return (
    <section id="stops" className="scroll-mt-24">
      <h2 className="h-section">{t.h(...names)}</h2>
      <p className="mt-3 max-w-[62ch] text-lg text-soft">{t.p}</p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {list.map((id) => { const s = sights[id], on = picked.includes(id), full = !on && picked.length >= MAX_STOPS; return (
          <li key={id} className={`flex flex-col overflow-hidden rounded-xl border ${on ? "border-brand ring-2 ring-brand" : "border-line"}`}>
            <Photo id={s.photo} locale={locale} sizes="(min-width: 62rem) 25rem, (min-width: 40rem) 50vw, 100vw" className="aspect-[16/9]" />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl text-brand">{s[locale].name}</h3>
              <p className="mt-1 text-sm text-soft">{sightTime(id, locale)}{s.detour && ` · ${t.detour}`}</p>
              <p className="mt-2 flex-1">{s[locale].text}</p>
              <button type="button" aria-pressed={on} disabled={full} onClick={() => setPicked(on ? picked.filter((x) => x !== id) : [...picked, id])} className={`btn mt-4 self-start disabled:opacity-45 ${on ? "btn-blue" : "btn-line"}`}>{on ? `✓ ${t.added}` : t.add}<span className="sr-only">: {s[locale].name}</span></button>
            </div>
          </li>); })}
      </ul>
      <p className="mt-6"><Link href={href(locale, `/book?from=${from}&to=${to}${query}${picked.length ? `&stops=${picked.join(".")}` : ""}`)} className="btn btn-blue">{t.book(picked.length)}</Link></p>
      <p className="mt-3 text-sm text-soft">{t.more}</p>
    </section>
  );
}
