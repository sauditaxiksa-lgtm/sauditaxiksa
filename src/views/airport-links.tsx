import Link from "next/link";
import { TravelNotice } from "@/components/TravelNotice";
import { Faqs, Prose, RouteBoard } from "@/components/ui";
import { content } from "@/content";
import { pages } from "@/content/pages";
import type { Locale } from "@/content/places";
import { airportGap, airportLinkUi, isAirportLink } from "@/content/routes-airport";
import { href } from "@/lib/links";
import { End, Head } from "./lists";

/** Trips from one airport to another, for people whose two flights use different airports. */
export function AirportLinksView({ locale }: { locale: Locale }) {
  const t = airportLinkUi[locale], p = pages[locale].airportLinks, routes = content[locale].routes.filter(isAirportLink);
  return (
    <>
      <Head locale={locale} page="airportLinks" photo="riyadh-airport" />
      <TravelNotice locale={locale} />
      <div className="wrap grid gap-16 py-16">
        <section><h2 className="h-section mb-6">{t.boardH}</h2><RouteBoard locale={locale} routes={routes} /></section>
        <section>
          <h2 className="h-section">{t.gapH}</h2>
          <p className="mb-6 mt-2 max-w-[62ch] text-soft">{t.gapText}</p>
          <dl className="grid gap-x-12 border-t-2 border-brand lg:grid-cols-2">
            {routes.map((r) => <div key={r.slug} className="flex flex-wrap justify-between gap-x-6 border-b border-line py-3"><dt>{r.short}</dt><dd className="font-medium text-brand">{t.gap(airportGap[r.slug])}</dd></div>)}
          </dl>
        </section>
        <Prose locale={locale} photo="jeddah-hall" sections={p.sections!} />
        <section className="rounded-xl bg-mist p-6 sm:p-8">
          <h2 className="text-2xl">{t.otherH}</h2>
          <p className="mb-6 mt-2 max-w-[62ch] text-soft">{t.otherText}</p>
          <Link href={href(locale, "/book")} className="btn btn-blue">{t.other}</Link>
        </section>
        <Faqs title={p.faqTitle!} items={p.faqs!} />
      </div>
      <End locale={locale} page="airportLinks" />
    </>
  );
}
