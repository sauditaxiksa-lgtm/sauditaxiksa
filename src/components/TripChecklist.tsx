"use client";
import { useSyncExternalStore } from "react";
import { helperText } from "@/content/helpers";
import type { Locale } from "@/content/places";

const EVENT = "checklist";
const listen = (f: () => void) => { addEventListener("storage", f); addEventListener(EVENT, f); return () => { removeEventListener("storage", f); removeEventListener(EVENT, f); }; };
/** What to arrange before this trip. The ticks are kept in the browser under the booking reference. */
export function TripChecklist({ id, items, locale }: { id: string; items: [key: string, text: string][]; locale: Locale }) {
  const key = `list-${id}`, t = helperText[locale];
  const done = useSyncExternalStore(listen, () => { try { return localStorage.getItem(key) ?? ""; } catch { return ""; } }, () => "").split(" ");
  const flip = (k: string) => { const next = done.includes(k) ? done.filter((x) => x !== k) : [...done, k]; try { localStorage.setItem(key, next.join(" ").trim()); dispatchEvent(new Event(EVENT)); } catch { /* Not kept. */ } };
  const n = items.filter(([k]) => done.includes(k)).length;
  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4"><h2 className="text-2xl">{t.listH}</h2><p className="text-soft" aria-live="polite">{t.done(n, items.length)}</p></div>
      <p className="mt-1 text-sm text-soft">{t.listText}</p>
      <ul className="mt-4 border-t border-line">{items.map(([k, text]) => { const on = done.includes(k); return (
        <li key={k} className="border-b border-line"><label className="flex min-h-12 cursor-pointer items-start gap-3 py-3"><input type="checkbox" checked={on} onChange={() => flip(k)} className="mt-1 size-5 shrink-0 accent-brand" /><span className={on ? "text-soft line-through decoration-1" : ""}>{text}</span></label></li>); })}</ul>
    </section>
  );
}
