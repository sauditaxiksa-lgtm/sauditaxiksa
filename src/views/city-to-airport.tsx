import Link from "next/link";
import { TravelNotice } from "@/components/TravelNotice";
import { Faqs, Prose, RouteBoard } from "@/components/ui";
import { content } from "@/content";
import { pages } from "@/content/pages";
import type { Locale } from "@/content/places";
import type { RoutePage } from "@/content/routes";
import { departureUi, isDeparture, leaveBefore } from "@/content/routes-departure";
import { href } from "@/lib/links";
import { End, Head } from "./lists";

/** How many hours before take-off to leave, for one trip or several. */
export function LeaveTable({ locale, routes, link }: { locale: Locale; routes: RoutePage[]; link?: boolean }) {
  const t = departureUi[locale], th = "py-3 pe-4 text-start font-normal";
  return (
    <section id="leave" className="scroll-mt-36">
      <h2 className="h-section">{t.tableH}</h2>
      <p className="mb-6 mt-2 max-w-[68ch] text-soft">{t.tableText}</p>
      <table className="w-full border-t-2 border-brand text-start">
        <thead><tr className="border-b border-line text-sm text-soft"><th scope="col" className={th}>{t.trip}</th><th scope="col" className={`${th} hidden sm:table-cell`}>{t.road}</th><th scope="col" className={th}>{t.home}</th><th scope="col" className={th}>{t.abroad}</th></tr></thead>
        <tbody>{routes.map((r) => { const h = leaveBefore(r.slug); return <tr key={r.slug} className="border-b border-line align-top"><th scope="row" className="py-3 pe-4 text-start font-medium">{link ? <Link className="text-brand hover:underline" href={href(locale, `/routes/${r.slug}`)}>{r.short}</Link> : r.short}</th><td className="hidden py-3 pe-4 text-soft sm:table-cell">{r.hours}</td><td className="py-3 pe-4">{t.hours(h.home)}</td><td className="py-3 font-medium text-brand">{t.hours(h.abroad)}</td></tr>; })}</tbody>
      </table>
      <p className="mt-4 max-w-[68ch] text-soft">{t.ramadan}</p>
    </section>
  );
}

/** For people who leave a hotel or home in one city for a flight from another. */
export function CityToAirportView({ locale }: { locale: Locale }) {
  const t = departureUi[locale], p = pages[locale].toAirport, routes = content[locale].routes.filter(isDeparture);
  return (
    <>
      <Head locale={locale} page="toAirport" photo="jeddah-hall" />
      <TravelNotice locale={locale} />
      <div className="wrap grid gap-16 py-16">
        <LeaveTable locale={locale} routes={routes} link />
        <section><h2 className="h-section mb-6">{t.boardH}</h2><RouteBoard locale={locale} routes={routes} /></section>
        <Prose locale={locale} photo="suv-interior" sections={p.sections!} />
        <section className="rounded-xl bg-mist p-6 sm:p-8">
          <h2 className="text-2xl">{t.otherH}</h2>
          <p className="mb-6 mt-2 max-w-[62ch] text-soft">{t.otherText}</p>
          <Link href={href(locale, "/book")} className="btn btn-blue">{t.other}</Link>
        </section>
        <Faqs title={p.faqTitle!} items={p.faqs!} />
      </div>
      <End locale={locale} page="toAirport" />
    </>
  );
}
