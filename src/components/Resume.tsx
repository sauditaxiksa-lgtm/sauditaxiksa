"use client";
import Link from "next/link";
import { useEffect } from "react";
import { helperText } from "@/content/helpers";
import { placeName, type Locale } from "@/content/places";
import { dropDraft, useDraft } from "@/lib/draft";
import { href } from "@/lib/links";

/** Offers to go on with a request that was started and not sent. */
export function Resume({ locale, className = "" }: { locale: Locale; className?: string }) {
  const d = useDraft(), t = helperText[locale];
  if (!d) return null;
  return (
    <section aria-label={t.resumeH} className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl border-2 border-brand p-5 sm:p-6">
        <div><h2 className="text-xl">{t.resumeH}: <span className="text-brand">{placeName(d.from, locale)} – {placeName(d.to, locale)}</span>{d.date && <bdi dir="ltr" className="ms-2 text-base font-normal text-soft">{d.date}</bdi>}</h2><p className="mt-1 text-soft">{t.resumeText}</p></div>
        <div className="flex gap-3"><Link href={href(locale, `/book?${d.query}`)} className="btn btn-blue">{t.resume}</Link><button type="button" onClick={dropDraft} className="btn btn-line">{t.drop}</button></div>
      </div>
    </section>
  );
}
/** Stands on the trip page: the request has been sent. */
export function DraftSent() { useEffect(dropDraft, []); return null; }
