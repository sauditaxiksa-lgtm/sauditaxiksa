import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FindTrip } from "@/components/FindTrip";
import { Photo } from "@/components/Photo";
import { Faqs, RouteBoard } from "@/components/ui";
import { content } from "@/content";
import { companyRoutes, companyText } from "@/content/company";
import { pages } from "@/content/pages";
import type { Locale } from "@/content/places";
import type { RoutePage } from "@/content/routes";
import { href } from "@/lib/links";
import { Head } from "./lists";

export function MyBookingView({ locale }: { locale: Locale }) {
  const t = companyText[locale];
  return (
    <>
      <Head locale={locale} page="myBooking" />
      <div className="wrap grid items-start gap-x-16 gap-y-12 py-14 lg:grid-cols-[1.1fr_1fr]">
        <FindTrip locale={locale} />
        <div className="grid gap-10">
          <section><h2 className="text-2xl">{t.seeH}</h2><ul className="mt-3">{t.see.map((x) => <li key={x} className="border-b border-line py-3">{x}</li>)}</ul></section>
          <section><h2 className="text-2xl">{t.lostH}</h2><p className="mt-2 text-soft">{t.lost}</p><p className="mt-4"><Link href={href(locale, "/contact")} className="btn btn-line">{t.contact}</Link></p></section>
        </div>
      </div>
    </>
  );
}

export function BusinessView({ locale }: { locale: Locale }) {
  const t = companyText[locale], p = pages[locale].business, c = content[locale];
  return (
    <>
      <Head locale={locale} page="business" photo="riyadh-night" />
      <div className="wrap grid items-start gap-x-16 gap-y-14 py-16 lg:grid-cols-[1.25fr_1fr]">
        <div><EnquiryForm locale={locale} /><p className="mt-5 text-soft">{t.single} <Link className="link" href={href(locale, "/book")}>{t.singleLink}</Link></p></div>
        <div className="grid gap-9">{p.sections!.map((s) => <section key={s.h} className="border-t-2 border-brand pt-4"><h2 className="text-xl">{s.h}</h2>{s.p.map((x) => <p key={x} className="mt-2 text-soft">{x}</p>)}</section>)}
          <Photo id="suv" locale={locale} sizes="(min-width: 62rem) 32rem, 100vw" className="aspect-[16/10] rounded-xl" /></div>
      </div>
      <div className="wrap grid gap-16 pb-20">
        <section><h2 className="h-section mb-6">{t.routesH}</h2><RouteBoard locale={locale} routes={companyRoutes.map(c.route) as RoutePage[]} /></section>
        <Faqs title={p.faqTitle!} items={p.faqs!} />
      </div>
    </>
  );
}
