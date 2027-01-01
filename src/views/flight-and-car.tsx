import Link from "next/link";
import { TravelNotice } from "@/components/TravelNotice";
import { Faqs, Prose, RouteBoard } from "@/components/ui";
import { content } from "@/content";
import { pages } from "@/content/pages";
import { findRoute, placeName, type Locale } from "@/content/places";
import { arrivalUi, flyFrom, isArrival } from "@/content/routes-arrival";
import { tours, tourUi } from "@/content/tours";
import { ui } from "@/content/ui";
import { href } from "@/lib/links";
import { End, Head } from "./lists";
import { TourCards } from "./tours";

/** For people who take a flight inside the Kingdom and need a car at the other end, to a city beyond the airport. */
export function FlightAndCarView({ locale }: { locale: Locale }) {
  const t = arrivalUi[locale], p = pages[locale].flightAndCar, routes = content[locale].routes.filter(isArrival), km = (a: string, b: string) => ui[locale].km(findRoute(a, b)!.km.toLocaleString("en-US"));
  return (
    <>
      <Head locale={locale} page="flightAndCar" photo="alula-airport" />
      <TravelNotice locale={locale} />
      <div className="wrap grid gap-16 py-16">
        <section><h2 className="h-section mb-6">{t.boardH}</h2><RouteBoard locale={locale} routes={routes} /></section>
        <section><h2 className="h-section">{tourUi[locale].days1}</h2><p className="mb-6 mt-2 max-w-[62ch] text-soft">{tourUi[locale].days1Text}</p><TourCards locale={locale} list={tours.filter((g) => g.open)} /></section>
        <section>
          <h2 className="h-section">{t.saveH}</h2>
          <p className="mb-6 mt-2 max-w-[62ch] text-soft">{t.saveText}</p>
          <table className="w-full border-t-2 border-brand text-start">
            <thead><tr className="border-b border-line text-sm text-soft"><th scope="col" className="py-3 pe-4 text-start font-normal">{t.trip}</th><th scope="col" className="py-3 pe-4 text-start font-normal">{t.road}</th><th scope="col" className="py-3 text-start font-normal">{t.car}</th></tr></thead>
            <tbody>{routes.map((r) => <tr key={r.slug} className="border-b border-line align-top"><th scope="row" className="py-3 pe-4 text-start font-medium">{placeName(flyFrom[r.slug], locale)} – {placeName(r.to, locale)}</th><td className="py-3 pe-4 text-soft">{km(flyFrom[r.slug], r.to)}</td><td className="py-3"><span className="block font-medium text-brand">{km(r.from, r.to)}</span><span className="text-sm text-soft">{placeName(r.from, locale)}</span></td></tr>)}</tbody>
          </table>
        </section>
        <Prose locale={locale} photo="dammam-airport" sections={p.sections!} />
        <section className="rounded-xl bg-mist p-6 sm:p-8">
          <h2 className="text-2xl">{t.otherH}</h2>
          <p className="mb-6 mt-2 max-w-[62ch] text-soft">{t.otherText}</p>
          <Link href={href(locale, "/book")} className="btn btn-blue">{t.other}</Link>
        </section>
        <Faqs title={p.faqTitle!} items={p.faqs!} />
      </div>
      <End locale={locale} page="flightAndCar" />
    </>
  );
}
