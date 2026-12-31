"use client";
import { useRef, useState } from "react";
import { explore } from "@/content/explore";
import type { Locale } from "@/content/places";
import { Cross, Glass, SearchBox } from "./SearchBox";

/** The magnifying glass in the header. */
export function SearchDialog({ locale }: { locale: Locale }) {
  const box = useRef<HTMLDialogElement>(null), [open, setOpen] = useState(false), t = explore[locale];
  return (
    <>
      <button type="button" aria-label={t.search} title={t.search} onClick={() => { setOpen(true); box.current!.showModal(); }} className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-brand hover:bg-mist"><Glass /></button>
      <dialog ref={box} aria-label={t.search} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === box.current) box.current!.close(); }}
        className="mx-auto mt-[8dvh] w-[min(44rem,calc(100%-1.5rem))] rounded-2xl bg-white p-4 text-ink backdrop:bg-brand-deep/60 sm:p-6">
        {open && <>
          <div className="mb-2 flex items-center justify-between"><p className="text-2xl font-medium">{t.whereTo}</p>
            <button type="button" aria-label={t.close} onClick={() => box.current!.close()} className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-mist"><Cross /></button></div>
          <SearchBox locale={locale} id="s-header" inside onGo={() => box.current!.close()} />
        </>}
      </dialog>
    </>
  );
}
