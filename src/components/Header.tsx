"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { dicts } from "@/content/dict";
import type { Locale } from "@/content/places";
import { explore } from "@/content/explore";
import { href } from "@/lib/links";
import { useShelf } from "@/lib/shelf";
import { Heart } from "./SaveButton";
import { SearchDialog } from "./SearchDialog";

export type NavGroup = { label: string; href: string; items?: { label: string; href: string }[] };

export function Header({ locale, groups, mine }: { locale: Locale; groups: NavGroup[]; mine: string }) {
  const t = dicts[locale].nav;
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const saved = useShelf("saved").length, x = explore[locale], savedHref = href(locale, "/saved"), mineHref = href(locale, "/my-booking");
  const home = href(locale, "/"), book = href(locale, "/book");
  // The same page in the other language. Private trip pages have one language, so they lead to the home page.
  const other = href(locale === "ar" ? "en" : "ar", path.startsWith("/trip") ? "/" : path.replace(/^\/ar(?=\/|$)/, "") || "/");
  useEffect(() => { if (menu.current) menu.current.open = false; }, [path]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-[4.5rem] items-center gap-1 sm:gap-3 lg:gap-2 xl:gap-6">
        <Link href={home} className="text-lg font-semibold tracking-tight text-brand sm:text-xl" dir="ltr">SaudiTaxi<span className="ms-1 rounded bg-brand px-1.5 py-0.5 text-[.8em] text-white">KSA</span></Link>
        <nav className="ms-auto hidden lg:block" aria-label={t.menu}>
          <ul className="flex items-center gap-1 text-[.95rem]">
            {groups.map((g) => (
              <li key={g.href} className="group relative">
                <Link href={g.href} className="flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-md px-2 xl:px-3 hover:bg-mist hover:text-brand">
                  {g.label}
                  {g.items && <svg className="hidden xl:block" width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>}
                </Link>
                {g.items && (
                  <ul className="invisible absolute start-0 top-full min-w-64 rounded-lg border border-line bg-white p-2 opacity-0 shadow-[0_12px_32px_-12px_rgb(0_0_139/.3)] transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {g.items.map((i) => <li key={i.href}><Link href={i.href} className="block rounded-md px-3 py-2 hover:bg-mist hover:text-brand">{i.label}</Link></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto flex items-center lg:ms-0">
          <SearchDialog locale={locale} />
          <Link href={savedHref} aria-label={saved ? `${x.savedH} (${saved})` : x.savedH} title={x.saved} className="relative hidden size-11 items-center justify-center rounded-full text-brand hover:bg-mist sm:flex"><Heart on={saved > 0} />
            {saved > 0 && <span className="absolute end-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-brand px-1 text-xs font-medium text-white">{saved}</span>}</Link>
        </div>
        <Link href={mineHref} aria-label={mine} title={mine} className="hidden size-11 items-center justify-center rounded-full text-brand hover:bg-mist xl:-ms-6 xl:flex"><Ticket /></Link>
        <Link href={other} hrefLang={locale === "ar" ? "en" : "ar"} lang={locale === "ar" ? "en" : "ar"} className="flex min-h-11 items-center px-1 text-[.95rem] text-brand hover:underline">{t.other}</Link>
        <Link href={book} className="btn btn-blue hidden whitespace-nowrap sm:inline-flex">{t.book}</Link>
        <details ref={menu} className="lg:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-md border border-line text-brand [&::-webkit-details-marker]:hidden" aria-label={t.menu}>
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true"><path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="2" /></svg>
          </summary>
          <nav className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-white p-5" aria-label={t.menu}>
            {groups.map((g) => (
              <div key={g.href} className="border-b border-line py-2 last:border-0">
                <Link href={g.href} className="block py-2 text-lg font-medium text-brand">{g.label}</Link>
                {g.items?.map((i) => <Link key={i.href} href={i.href} className="block py-2 ps-3">{i.label}</Link>)}
              </div>
            ))}
            <Link href={mineHref} className="flex min-h-12 items-center gap-3 border-t border-line pt-2 text-lg font-medium text-brand"><Ticket />{mine}</Link>
            <Link href={savedHref} className="flex min-h-12 items-center gap-3 border-t border-line pt-2 text-lg font-medium text-brand"><Heart on={saved > 0} />{x.savedH}{saved > 0 && ` (${saved})`}</Link>
            <Link href={book} className="btn btn-blue mt-4 w-full">{t.book}</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
const Ticket = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M3.5 6.5h17V10a2 2 0 0 0 0 4v3.5h-17V14a2 2 0 0 0 0-4ZM14.5 7v1.5m0 2.700v1.600m0 2.700V17" /></svg>;
