"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { explore } from "@/content/explore";
import { photos, type PhotoId } from "@/content/photos";
import type { Locale } from "@/content/places";
import { Photo } from "./Photo";
import { Cross } from "./SearchBox";

/** One large photo with two beside it. Any of them opens the whole set, with a caption and the photographer. */
export function Gallery({ ids, title, locale }: { ids: PhotoId[]; title: string; locale: Locale }) {
  const box = useRef<HTMLDialogElement>(null), [at, setAt] = useState<number | null>(null), t = explore[locale], n = ids.length, ar = locale === "ar";
  const show = (i: number) => { setAt(i); box.current!.showModal(); }, step = (d: number) => setAt((i) => ((i ?? 0) + d + n) % n);
  const p = at === null ? null : photos[ids[at]];
  const arrow = "flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-brand hover:bg-mist";
  return (
    <section id="photos" className="scroll-mt-36">
      <h2 className="h-section">{title}</h2>
      <div className="relative mt-6 grid h-72 grid-cols-[2fr_1fr] grid-rows-2 gap-1.5 overflow-hidden rounded-2xl sm:h-[26rem] sm:gap-2">
        {ids.slice(0, 3).map((id, i) => (
          <button key={id} type="button" onClick={() => show(i)} aria-label={`${t.open}: ${photos[id][locale]}`} className={`group relative cursor-pointer overflow-hidden focus-visible:-outline-offset-3 ${i ? "" : "row-span-2"}`}>
            <Photo id={id} locale={locale} decorative sizes={i ? "(min-width: 76rem) 24rem, 33vw" : "(min-width: 76rem) 49rem, 67vw"} className="absolute! inset-0 transition-transform duration-300 group-hover:scale-[1.03]" />
          </button>
        ))}
        <button type="button" onClick={() => show(0)} className="absolute bottom-3 end-3 min-h-11 cursor-pointer rounded-full bg-white px-4 font-medium text-brand shadow-md hover:bg-mist">{t.allPhotos(n)}</button>
      </div>
      <dialog ref={box} aria-label={title} onClose={() => setAt(null)} onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) step(ar ? -d : d); }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#04043a] text-white">
        {p && at !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-3 ps-5"><p dir="ltr">{at + 1} / {n}</p><button type="button" aria-label={t.close} onClick={() => box.current!.close()} className="flex size-12 cursor-pointer items-center justify-center rounded-full hover:bg-white/15"><Cross /></button></div>
            <div className="relative min-h-0 flex-1"><Image key={ids[at]} src={p.src} alt={p[locale]} fill sizes="100vw" placeholder="blur" className="object-contain" /></div>
            <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 p-4">
              <button type="button" aria-label={t.prev} onClick={() => step(-1)} className={arrow}><Chevron back /></button>
              <p className="text-center" aria-live="polite">{p[locale]}<span className="block text-sm text-white/70">{t.by} <bdi>{p.by}</bdi> · <bdi>{p.licence}</bdi></span></p>
              <button type="button" aria-label={t.next} onClick={() => step(1)} className={arrow}><Chevron /></button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
const Chevron = ({ back }: { back?: boolean }) => <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={back ? "-scale-x-100 rtl:scale-x-100" : "rtl:-scale-x-100"}><path d="m2 2 8 8-8 8" /></svg>;
