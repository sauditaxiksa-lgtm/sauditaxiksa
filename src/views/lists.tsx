import Link from "next/link";
import { Photo } from "@/components/Photo";
import { PhotoCard } from "@/components/PhotoCard";
import { Scope } from "@/components/Scope";
import { RouteFilter } from "@/components/RouteFilter";
import { TravelNotice } from "@/components/TravelNotice";
import { Cta, Faqs, PageHead, Prose, reach, RouteBoard, sideOf } from "@/components/ui";
import { content } from "@/content";
import { pages, paths, type PageKey } from "@/content/pages";
import { airportPhoto, corridorPhoto, placePhoto, type PhotoId } from "@/content/photos";
import { getPlace, places, type Locale } from "@/content/places";
import { planner } from "@/content/planner";
import { ui } from "@/content/ui";
import { vehiclePath } from "@/content/vehicle-pages";
import { discover } from "@/content/discover";
import { serviceFacts } from "@/content/service-facts";
import { getVehicle, vehicles } from "@/content/vehicles";
import { arrivalPath, arrivalUi, isArrival } from "@/content/routes-arrival";
import { departurePath, departureUi, isDeparture } from "@/content/routes-departure";
import { airportLinkPath, airportLinkUi, isAirportLink } from "@/content/routes-airport";
import { CompareLink } from "./compare";
import { href } from "@/lib/links";

type P = { locale: Locale };
const plain: PageKey[] = ["terms", "privacy", "cancellation", "refund", "photos", "accessibility"];
export function Head({ locale, page, photo }: { locale: Locale; page: PageKey; photo?: PhotoId }) {
  const p = pages[locale][page];
  return <PageHead locale={locale} photo={photo} crumbs={[[p.crumb, paths[page]]]} title={p.h1} intro={p.intro} contact={!plain.includes(page)} />;
}
export function End({ locale, page, book = "/book" }: { locale: Locale; page: PageKey; book?: string }) {
  const [title, text] = pages[locale][page].cta!;
  return <Cta title={title} text={text} href={href(locale, book)} label={ui[locale].getPrice} />;
}

export function RoutesView({ locale }: P) {
  const c = content[locale];
  return (
    <>
      <Head locale={locale} page="routes" photo="riyadh" />
      <div className="wrap grid gap-16 py-16">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl bg-mist p-6"><p className="text-lg">{planner[locale].linkText}</p><Link href={href(locale, "/trip-planner")} className="btn btn-blue">{planner[locale].link}</Link></div>
        <RouteFilter locale={locale} rows={c.routes.map((r) => `${reach(r)} ${sideOf(r)}`)}>
        <section><h2 className="h-section mb-6">{ui[locale].inside}</h2><RouteBoard locale={locale} routes={c.routes.filter((r) => !r.corridor && !isAirportLink(r) && !isArrival(r) && !isDeparture(r))} /></section>
        <section><h2 className="h-section mb-6">{arrivalUi[locale].boardH}</h2><RouteBoard locale={locale} routes={c.routes.filter(isArrival)} /></section>
        <section><h2 className="h-section mb-6">{departureUi[locale].boardH}</h2><RouteBoard locale={locale} routes={c.routes.filter((r) => !r.corridor && isDeparture(r))} /></section>
        <section><h2 className="h-section mb-6">{airportLinkUi[locale].boardH}</h2><RouteBoard locale={locale} routes={c.routes.filter((r) => !r.corridor && isAirportLink(r))} /></section>
        {c.corridors.map((x) => <section key={x.slug}><h2 className="h-section mb-6">{x.name}</h2><RouteBoard locale={locale} routes={c.routes.filter((r) => r.corridor === x.slug)} /></section>)}
        </RouteFilter>
      </div>
      <End locale={locale} page="routes" />
    </>
  );
}

export function LocationsView({ locale }: P) {
  const t = ui[locale], all = content[locale].locations, home = (id: string) => getPlace(id)!.country === "SA";
  return (
    <>
      <Head locale={locale} page="locations" photo="riyadh" />
      <div className="wrap grid gap-16 py-16">
        {([[t.saudi, all.filter((l) => home(l.placeId))], [t.abroad, all.filter((l) => !home(l.placeId))]] as const).map(([h, list]) => (
          <section key={h}>
            <h2 className="h-section mb-6">{h}</h2>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {list.map((l) => <li key={l.slug}><PhotoCard locale={locale} href={href(locale, `/locations/${l.slug}`)} photo={placePhoto[l.placeId]} label={l.name} /></li>)}
            </ul>
          </section>
        ))}
      </div>
      <End locale={locale} page="locations" />
    </>
  );
}

export function ServicesView({ locale }: P) {
  return (
    <>
      <Head locale={locale} page="services" photo="highway" />
      <ul className="wrap grid gap-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {content[locale].serviceCards.map((s) => { const x = serviceFacts[s.path], d = discover[locale], book = content[locale].services.find((o) => s.path === `/services/${o.slug}/`)?.book ?? x.book!; return (
          <li key={s.path} className="group relative flex flex-col overflow-hidden rounded-xl border border-line hover:border-brand">
            <Photo id={s.photo} locale={locale} decorative sizes="(min-width: 62rem) 24rem, (min-width: 40rem) 50vw, 100vw" className="h-48" />
            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-xl text-brand"><Link href={href(locale, s.path)} className="after:absolute after:inset-0 group-hover:underline">{s.name}</Link></h2>
              <p className="mt-2 text-soft">{s.short}</p>
              <ul className="mb-6 mt-4 grid gap-2">{[d.fits(getVehicle(x.largest)!.seats), ...x[locale]].map((i) => <li key={i} className="flex gap-2.5 text-[.95rem]"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" className="mt-1.5 shrink-0 text-brand" aria-hidden="true"><path d="m2 8.500 4 4 8-9" /></svg>{i}</li>)}</ul>
              <p className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2"><Link href={href(locale, book)} className="btn btn-blue relative z-10">{d.quote}<span className="sr-only">: {s.name}</span></Link><span aria-hidden="true" className="font-medium text-brand underline-offset-4 group-hover:underline">{d.details}</span></p>
            </div>
          </li>); })}
      </ul>
      <Scope locale={locale} />
      <End locale={locale} page="services" />
    </>
  );
}

export function VehiclesView({ locale }: P) {
  const t = ui[locale], ar = locale === "ar";
  return (
    <>
      <Head locale={locale} page="vehicles" photo="suv-interior" />
      <div className="wrap pt-12"><CompareLink locale={locale} /></div>
      <ul className="wrap py-10">
        {vehicles.map((v) => (
          <li key={v.id} className="grid items-center gap-x-12 gap-y-5 border-b border-line py-10 last:border-0 lg:grid-cols-[21rem_1fr_auto]">
            <Photo id={v.id} locale={locale} sizes="(min-width: 62rem) 21rem, 100vw" className="aspect-[3/2] w-full max-w-lg rounded-xl" />
            <div>
              <h2 className="text-2xl text-brand"><Link className="hover:underline" href={href(locale, vehiclePath(v.id))}>{v[locale]}</Link></h2><p className="text-soft">{ar ? v.exampleAr : v.example}</p>
              <p className="mt-3 text-lg">{t.seatsLine(v.seats, v.bags, ar ? v.bestAr : v.best)}</p><p className="mt-1 max-w-[60ch] text-soft">{ar ? v.noteAr : v.note}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:w-48 lg:flex-col">
              <Link href={href(locale, vehiclePath(v.id))} className="btn btn-line">{t.details}<span className="sr-only">{t.detailsOf(v[locale])}</span></Link>
              <Link href={href(locale, `/book?vehicle=${v.id}`)} className="btn btn-blue">{t.aPrice}<span className="sr-only">{t.priceFor(v[locale])}</span></Link>
            </div>
          </li>
        ))}
      </ul>
      <End locale={locale} page="vehicles" />
    </>
  );
}

export function CrossBorderView({ locale }: P) {
  const p = pages[locale].crossBorder, t = ui[locale];
  return (
    <>
      <Head locale={locale} page="crossBorder" photo="causeway" />
      <div className="wrap py-16">
        <h2 className="h-section mb-6">{t.chooseCorridor}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content[locale].corridors.map((c) => (
            <li key={c.slug}><Link href={href(locale, `/cross-border/${c.slug}`)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line hover:border-brand">
              <Photo id={corridorPhoto[c.slug]} locale={locale} decorative sizes="(min-width: 62rem) 24rem, (min-width: 40rem) 50vw, 100vw" className="h-44" />
              <div className="p-6"><h3 className="text-xl text-brand group-hover:underline">{c.name}</h3><p className="mt-3 text-soft">{c.crossings.map((x) => x.name).join(t.comma)}</p></div>
            </Link></li>
          ))}
        </ul>
      </div>
      <div className="bg-mist"><div className="wrap grid gap-14 py-16">
        <Prose locale={locale} photo="causeway-road" sections={p.sections!} />
        <Faqs title={p.faqTitle!} items={p.faqs!} />
      </div></div>
      <End locale={locale} page="crossBorder" />
    </>
  );
}

export function AirportsView({ locale }: P) {
  const p = pages[locale].airports, t = ui[locale];
  return (
    <>
      <Head locale={locale} page="airports" photo="jeddah-airport" />
      <TravelNotice locale={locale} />
      <div className="wrap grid gap-16 py-16">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl bg-mist p-6"><p className="text-lg">{airportLinkUi[locale].banner}</p><Link href={href(locale, airportLinkPath)} className="btn btn-blue">{pages[locale].airportLinks.crumb}</Link></div>
        <div className="-mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl bg-mist p-6"><p className="text-lg">{arrivalUi[locale].banner}</p><Link href={href(locale, arrivalPath)} className="btn btn-blue">{pages[locale].flightAndCar.crumb}</Link></div>
        <div className="-mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl bg-mist p-6"><p className="text-lg">{departureUi[locale].banner}</p><Link href={href(locale, departurePath)} className="btn btn-blue">{pages[locale].toAirport.crumb}</Link></div>
        <section>
          <h2 className="h-section mb-6">{t.saAirports}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {content[locale].airports.filter((a) => !a.region).map((a) => (
              <li key={a.slug}><Link href={href(locale, `/airport-transfers/${a.slug}`)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line hover:border-brand">
                <Photo id={airportPhoto[a.slug]!} locale={locale} decorative sizes="(min-width: 40rem) 36rem, 100vw" className="h-48" />
                <span className="flex gap-6 p-6">
                  <span className="text-4xl font-medium text-brand">{a.code}</span>
                  <span><span className="block text-xl font-medium group-hover:underline">{a.city}</span><span className="text-soft">{a.intro}</span></span>
                </span>
              </Link></li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="h-section">{t.regionH}</h2>
          <p className="mt-2 max-w-[62ch] text-soft">{t.regionText}</p>
          <div className="mt-8 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {(["west", "north", "south", "centre"] as const).map((r) => (
              <div key={r}>
                <h3 className="border-b-2 border-brand pb-3 text-xl">{t.regions[r]}</h3>
                <ul>
                  {content[locale].airports.filter((a) => a.region === r).map((a) => (
                    <li key={a.slug} className="border-b border-line"><Link href={href(locale, `/airport-transfers/${a.slug}`)} className="group flex items-baseline gap-5 py-3">
                      <span className="w-14 shrink-0 text-xl font-medium text-brand">{a.code}</span>
                      <span><span className="block text-lg font-medium group-hover:underline">{t.airport(a.city)}</span>{a.name !== t.airport(a.city) && <span className="block text-soft">{a.name}</span>}</span>
                    </Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="h-section">{t.otherAirports}</h2>
          <p className="mt-2 max-w-[62ch] text-soft">{t.otherAirportsText}</p>
          <ul className="mt-6 flex flex-wrap gap-3">{places.filter((x) => x.airport && x.country !== "SA").map((x) => <li key={x.id}><Link href={href(locale, `/book?from=${x.id}`)} className="btn btn-line">{x[locale]}</Link></li>)}</ul>
        </section>
        <Prose locale={locale} photo="jeddah-hall" sections={p.sections!} />
        <Faqs title={p.faqTitle!} items={p.faqs!} />
      </div>
      <End locale={locale} page="airports" book="/book?from=jed" />
    </>
  );
}
