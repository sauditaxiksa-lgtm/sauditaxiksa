"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { explore, kindOrder, type Kind } from "@/content/explore";
import type { Locale } from "@/content/places";
import { href } from "@/lib/links";
import { find } from "@/lib/search";
import { useIndex } from "@/lib/shelf";
import { Photo } from "./Photo";

const popular = ["/locations/makkah/", "/locations/madinah/", "/locations/jeddah/", "/locations/riyadh/", "/locations/bahrain/", "/locations/dubai/"];
const SHOWN = 7;

export const Glass = ({ size = 22 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="shrink-0"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>;

/** Search with a choice of what to look for. On a page the results open below it; `inside` a dialog they are always there. */
export function SearchBox({ locale, id, inside, onGo }: { locale: Locale; id: string; inside?: boolean; onGo?: () => void }) {
  const t = explore[locale], router = useRouter(), box = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState(""), [kind, setKind] = useState<Kind>(), [open, setOpen] = useState(!!inside);
  const { index, failed } = useIndex(locale, open);
  useEffect(() => { if (inside) input.current?.focus(); }, [inside]);

  const typed = q.trim() !== "";
  const all = !index ? [] : !typed && !kind ? popular.map((p) => index.find((e) => e.p === p)!) : find(index, q, kind), list = all.slice(0, SHOWN);
  const leave = () => { onGo?.(); if (!inside) setOpen(false); };
  const go = (path: string) => { leave(); router.push(href(locale, path)); };
  const keys = (e: KeyboardEvent) => {
    if (e.key === "Escape" && !inside) { setOpen(false); input.current?.focus(); }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const stops = [input.current!, ...box.current!.querySelectorAll<HTMLElement>("[data-result]")], at = stops.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    e.preventDefault();
    stops[(at + (e.key === "ArrowDown" ? 1 : stops.length - 1)) % stops.length].focus();
  };

  return (
    <div ref={box} className="relative" onKeyDown={keys} onFocus={() => setOpen(true)} onBlur={(e) => { if (!inside && !box.current!.contains(e.relatedTarget)) setOpen(false); }}>
      <div role="group" aria-label={t.whereTo} className="no-bar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-3 pt-1">
        {[undefined, ...kindOrder].map((k) => (
          <button key={k ?? "all"} type="button" aria-pressed={kind === k} onClick={() => { setKind(k); setOpen(true); input.current?.focus(); }}
            className={`min-h-11 shrink-0 cursor-pointer rounded-full px-4 text-[.95rem] font-medium ${inside ? (kind === k ? "bg-brand text-white" : "bg-mist text-ink hover:bg-line") : kind === k ? "bg-white text-brand" : "border border-white/40 text-white hover:bg-white/15"}`}>{k ? t.kinds[k] : t.all}</button>
        ))}
      </div>
      <form role="search" action={href(locale, "/trip-planner")} onSubmit={(e) => { e.preventDefault(); if (typed && list[0]) go(list[0].p); }}
        className={`flex min-h-15 items-center gap-3 rounded-full bg-white ps-5 pe-2 text-ink has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-[#6f7bff] ${inside ? "border-2 border-brand" : "shadow-[0_8px_30px_rgb(0_0_60/.3)]"}`}>
        <Glass />
        <label htmlFor={id} className="sr-only">{t.whereTo}</label>
        <input ref={input} id={id} value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} type="search" enterKeyHint="go" autoComplete="off" autoCorrect="off" spellCheck={false} placeholder={t.hint}
          className="min-w-0 flex-1 bg-transparent py-3 text-lg outline-none placeholder:text-soft [&::-webkit-search-cancel-button]:hidden" />
        {typed && <button type="button" onClick={() => { setQ(""); input.current?.focus(); }} aria-label={t.clear} className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-soft hover:bg-mist"><Cross /></button>}
        <button className="hidden min-h-11 shrink-0 cursor-pointer rounded-full bg-brand px-6 font-medium text-white hover:bg-brand-deep sm:block">{t.search}</button>
      </form>
      {open && (
        // Keeps the cursor in the box while a result is pressed, so the list does not close first.
        <div onMouseDown={(e) => e.preventDefault()} className={inside ? "mt-4 max-h-[55dvh] overflow-y-auto" : "absolute inset-x-0 top-full z-20 mt-2 max-h-[26rem] overflow-y-auto rounded-2xl bg-white p-2 text-ink shadow-[0_20px_50px_-10px_rgb(0_0_60/.5)]"}>
          <p className="px-3 pb-1 pt-2 text-sm text-soft" aria-live="polite">{failed ? t.failed : !index ? "…" : !typed && !kind ? t.popular : all.length ? t.found(all.length) : t.nothing}</p>
          <ul>
            {list.map((e) => (
              <li key={e.p}><Link data-result href={href(locale, e.p)} prefetch={false} onClick={leave} className="flex items-center gap-4 rounded-xl p-2 hover:bg-mist focus-visible:bg-mist">
                <Photo id={e.i} decorative locale={locale} sizes="4rem" className="size-14 shrink-0 rounded-lg" />
                <span className="min-w-0"><span className="block font-medium leading-snug">{e.t}</span><span className="block text-sm text-soft">{t.one[e.k]}</span></span>
              </Link></li>
            ))}
          </ul>
          {index && <Link data-result href={href(locale, "/trip-planner")} prefetch={false} onClick={leave} className="mt-1 flex min-h-12 items-center rounded-xl px-3 font-medium text-brand hover:bg-mist hover:underline">{t.plan}</Link>}
        </div>
      )}
    </div>
  );
}
export const Cross = () => <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M2 2l12 12M14 2 2 14" /></svg>;
