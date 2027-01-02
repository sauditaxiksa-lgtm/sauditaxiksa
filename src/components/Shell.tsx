import Link from "next/link";
import type { ReactNode } from "react";
import { content } from "@/content";
import { notice, serviceOpen } from "@/content/launch";
import { pages } from "@/content/pages";
import { planner } from "@/content/planner";
import { questionText } from "@/content/questions";
import { reviewText } from "@/content/reviews";
import { explore } from "@/content/explore";
import { ui } from "@/content/ui";
import { getVehicle } from "@/content/vehicles";
import { dicts } from "@/content/dict";
import type { Locale } from "@/content/places";
import { href } from "@/lib/links";
import { phoneText, site, telLink, waLink } from "@/lib/site";
import { Header, type NavGroup } from "./Header";

/** The airports named in the menus. The others are one tap away on the airports page. */
const busy = (a: { slug: string }) => ["jeddah", "riyadh", "madinah", "dammam", "taif", "abha", "tabuk", "alula"].includes(a.slug);

function navFor(locale: Locale): NavGroup[] {
  const t = dicts[locale].nav, c = content[locale], to = (p: string) => href(locale, p);
  const popular = ["riyadh", "jeddah", "makkah", "madinah", "dammam", "bahrain", "dubai", "doha", "kuwait"];
  return [
    { label: t.services, href: to("/services"), items: [...c.serviceCards.map((s) => ({ label: s.name, href: to(s.path) })), { label: pages[locale].business.crumb, href: to("/business") }] },
    { label: t.locations, href: to("/locations"), items: [...popular.map((s) => ({ label: c.location(s)!.name, href: to(`/locations/${s}`) })), { label: ui[locale].allLoc, href: to("/locations") }, { label: pages[locale].guides.crumb, href: to("/guides") }] },
    { label: t.routes, href: to("/routes"), items: [{ label: planner[locale].link, href: to("/trip-planner") }, { label: pages[locale].multi.crumb, href: to("/multi-city-trip") }, { label: pages[locale].tours.crumb, href: to("/tours") }, { label: planner[locale].all, href: to("/routes") }] },
    { label: t.crossBorder, href: to("/cross-border"), items: c.corridors.map((x) => ({ label: x.name, href: to(`/cross-border/${x.slug}`) })) },
    { label: t.airports, href: to("/airport-transfers"), items: [...c.airports.filter(busy).map((a) => ({ label: `${a.city} (${a.code})`, href: to(`/airport-transfers/${a.slug}`) })), { label: pages[locale].toAirport.crumb, href: to("/airport-transfers/city-to-airport") }, { label: pages[locale].flightAndCar.crumb, href: to("/airport-transfers/flight-and-car") }, { label: pages[locale].airportLinks.crumb, href: to("/airport-transfers/airport-to-airport") }, { label: ui[locale].allAirports, href: to("/airport-transfers") }] },
    { label: t.vehicles, href: to("/vehicles"), items: [...c.vehiclePages.map((v) => ({ label: getVehicle(v.id)![locale], href: to(`/vehicles/${v.slug}`) })), { label: pages[locale].compare.crumb, href: to("/compare-vehicles") }] },
  ];
}

export function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = dicts[locale], f = t.footer;
  const col = "mb-3 font-medium text-white", a = "inline-block py-1 text-white/80 hover:text-white hover:underline";
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-brand">{locale === "ar" ? "انتقل إلى المحتوى" : "Skip to the content"}</a>
      {!serviceOpen && <p className="no-print bg-brand px-5 py-2.5 text-center text-[.95rem] text-white">{notice[locale].bar}</p>}
      <Header locale={locale} groups={navFor(locale)} mine={pages[locale].myBooking.crumb} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <footer className="no-print bg-brand text-[.95rem] text-white/80">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <p className="text-xl font-semibold text-white" dir="ltr" style={{ textAlign: "start" }}>{site.name}</p>
            <p className="mt-3 max-w-[34ch]">{f.line}</p>
            {site.whatsapp && <p className="mt-4"><a className={a} href={telLink}>{t.call} <span dir="ltr">{phoneText}</span></a><br /><a className={a} href={waLink(t.waText)}>WhatsApp <span dir="ltr">{phoneText}</span></a></p>}
            {site.email && <p><a className={a} href={`mailto:${site.email}`}>{site.email}</a></p>}
          </div>
          <FooterCol h={t.nav.crossBorder} col={col}>
            {content[locale].corridors.map((c) => <li key={c.slug}><Link className={a} href={href(locale, `/cross-border/${c.slug}`)}>{c.name}</Link></li>)}
          </FooterCol>
          <FooterCol h={t.nav.airports} col={col}>
            {content[locale].airports.filter(busy).map((x) => <li key={x.slug}><Link className={a} href={href(locale, `/airport-transfers/${x.slug}`)}>{ui[locale].airport(x.city)}</Link></li>)}
            <li><Link className={a} href={href(locale, "/airport-transfers")}>{ui[locale].allAirports}</Link></li>
          </FooterCol>
          <FooterCol h={f.company} col={col}>
            {[[planner[locale].link, "/trip-planner"], [pages[locale].multi.crumb, "/multi-city-trip"], [pages[locale].tours.crumb, "/tours"], [pages[locale].guides.crumb, "/guides"], [pages[locale].myBooking.crumb, "/my-booking"], [pages[locale].business.crumb, "/business"], [explore[locale].saved, "/saved"], [reviewText[locale].link, "/reviews"], [t.nav.about, "/about"], [pages[locale].safety.crumb, "/safety"], [f.contact, "/contact"], [f.faq, "/faq"], [questionText[locale].link, "/questions"], [f.privacy, "/privacy-policy"], [f.terms, "/terms"], [f.cancel, "/cancellation-policy"], [f.refund, "/refund-policy"], [pages[locale].accessibility.crumb, "/accessibility"], [f.photos, "/photo-credits"]].map(([l, h]) => (
              <li key={h}><Link className={a} href={href(locale, h)}>{l}</Link></li>
            ))}
          </FooterCol>
        </div>
        <div className="border-t border-white/20">
          <p className="wrap flex flex-wrap gap-x-6 gap-y-1 py-5 text-sm">
            <span dir="ltr">© {site.legalName || site.name}</span>
            {site.crNumber && <span>{f.cr} {site.crNumber}</span>}
            {site.tgaLicence && <span>{f.licence} {site.tgaLicence}</span>}
          </p>
        </div>
      </footer>
      {site.whatsapp && (
        <a href={waLink(t.waText)} className="no-print fixed bottom-4 end-4 z-30 flex size-14 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-lg hover:bg-brand-deep" aria-label={t.wa}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.600-6.100c-.3-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.800 6.800 0 0 1-3.400-3c-.2-.4.2-.4.6-1.200.1-.200 0-.3 0-.5l-.8-1.800c-.2-.500-.4-.400-.6-.400h-.5a1 1 0 0 0-.7.300c-.8.800-1 1.800-.7 2.900.3 1 1 2 1.200 2.200a10 10 0 0 0 5.600 3.900c1.300.2 2.400-.3 2.900-1.100.2-.4.2-.9.1-1l-.5-.3Z" /></svg>
        </a>
      )}
    </>
  );
}
function FooterCol({ h, col, children }: { h: string; col: string; children: ReactNode }) {
  return <div><p className={col}>{h}</p><ul>{children}</ul></div>;
}
