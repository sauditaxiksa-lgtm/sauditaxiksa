"use client";
import Link from "next/link";
import { explore } from "@/content/explore";
import type { Locale } from "@/content/places";
import { href } from "@/lib/links";
import type { Entry } from "@/lib/search";
import { setShelf, useIndex, useShelf } from "@/lib/shelf";
import { Photo } from "./Photo";
import { SaveButton } from "./SaveButton";

/** Small card for any page, with its heart. */
export function PageCard({ e, locale }: { e: Entry; locale: Locale }) {
  return (
    <div className="relative h-full">
      <Link href={href(locale, e.p)} prefetch={false} className="group block h-full">
        <Photo id={e.i} locale={locale} decorative sizes="(min-width: 62rem) 18rem, (min-width: 40rem) 33vw, 60vw" className="aspect-[4/3] rounded-xl" />
        <span className="mt-3 block font-medium leading-snug text-brand group-hover:underline">{e.t}</span>
        <span className="text-sm text-soft">{explore[locale].one[e.k]}</span>
      </Link>
      <div className="absolute end-2 top-2"><SaveButton path={e.p} name={e.t} locale={locale} round /></div>
    </div>
  );
}

/** Pages this visitor opened before. Nothing is shown on a first visit. */
export function Recent({ locale, className = "" }: { locale: Locale; className?: string }) {
  const paths = useShelf("viewed"), t = explore[locale], { index } = useIndex(locale, paths.length > 0);
  const list = index ? paths.map((p) => index.find((e) => e.p === p)).filter((e) => e !== undefined).slice(0, 6) : [];
  if (!list.length) return null;
  return (
    <section className={className}>
      <div className="flex items-baseline justify-between gap-4"><h2 className="h-section">{t.recent}</h2><button type="button" onClick={() => setShelf("viewed", [])} className="link min-h-11 cursor-pointer">{t.forget}</button></div>
      <ul className="no-bar -mx-5 mt-5 flex snap-x gap-4 overflow-x-auto scroll-px-5 px-5 pb-2">{list.map((e) => <li key={e.p} className="w-52 shrink-0 snap-start sm:w-60"><PageCard e={e} locale={locale} /></li>)}</ul>
    </section>
  );
}
