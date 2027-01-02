import Link from "next/link";
import { notFound } from "next/navigation";
import { MobileBook } from "@/components/MobileBook";
import { QuickBook } from "@/components/QuickBook";
import { Modes } from "@/components/Modes";
import { Photo } from "@/components/Photo";
import { RouteMap } from "@/components/RouteMap";
import { TopicQuestions } from "@/components/TopicQuestions";
import { SectionTabs } from "@/components/SectionTabs";
import { GoogleMap } from "@/components/GoogleMap";
import { Gallery } from "@/components/Gallery";
import { Related } from "@/components/Related";
import { PriceCovers } from "@/components/PriceCovers";
import { StopPicker } from "@/components/StopPicker";
import { TripList } from "@/components/TripList";
import { TravelNotice } from "@/components/TravelNotice";
import { Cta, Faqs, JsonLd, PageHead, PriceTable, Prose, RouteBoard } from "@/components/ui";
import { content } from "@/content";
import { explore, placePhotos } from "@/content/explore";
import { sightsFor } from "@/content/stops";
import { googleMap } from "@/content/google-map";
import { guidesFor, guideLink } from "@/content/guides";
import { multi } from "@/content/multi";
import { pages } from "@/content/pages";
import { airportPhoto, corridorPhoto, placePhoto, routePhoto } from "@/content/photos";
import { findRoute, getPlace, placeName, type Locale } from "@/content/places";
import type { RoutePage } from "@/content/routes";
import { planner } from "@/content/planner";
import { questionText } from "@/content/questions";
import { ui } from "@/content/ui";
import { vehiclePath } from "@/content/vehicle-pages";
import { getVehicle } from "@/content/vehicles";
import { knownRoutes } from "@/lib/known";
import { href } from "@/lib/links";
import { planTrip } from "@/lib/plan";
import { meta } from "@/lib/seo";
import { CompareLink } from "./compare";
import { site } from "@/lib/site";
import { arrivalPath, arrivalUi, isArrival } from "@/content/routes-arrival";
import { departurePath, departureUi, isDeparture } from "@/content/routes-departure";
import { LeaveTable } from "./city-to-airport";
import { airportLinkPath, airportLinkUi, isAirportLink } from "@/content/routes-airport";

type P = { locale: Locale; slug: string };
/** Each list of pages: its address and how to find one entry. */
const kinds = { route: "/routes/", location: "/locations/", airport: "/airport-transfers/", corridor: "/cross-border/", vehiclePage: "/vehicles/", service: "/services/" } as const;
export function detailMeta(locale: Locale, kind: keyof typeof kinds, slug: string) {
  const x = content[locale][kind](slug);
  return x ? meta(locale, `${kinds[kind]}${slug}/`, x.title, x.description) : {};
}
const serviceLd = (locale: Locale, path: string, name: string, description: string, areaServed: string | string[]) => (
  <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: "Private intercity transfer booking", name, description, url: site.url + href(locale, path), areaServed, provider: { "@type": "Organization", name: site.name, url: `${site.url}/` } }} />
);
const PriceButton = ({ locale, to }: { locale: Locale; to: string }) => <Link href={to} className="btn btn-white mt-7 text-lg max-sm:w-full">{ui[locale].getPrice}</Link>;
const FactRow = ({ items }: { items: string[][] }) => (
  <div className="border-b border-line"><dl className="wrap grid grid-cols-2 gap-x-6 lg:grid-cols-4">
    {items.map(([k, x]) => <div key={k} className="py-5"><dt className="text-sm text-soft">{k}</dt><dd className="text-lg font-medium">{x}</dd></div>)}
  </dl></div>
);

export function RouteView({ locale, slug }: P) {
  const c = content[locale], t = ui[locale], r = c.route(slug);
  if (!r) notFound();
  const v = getVehicle(r.vehicle.id)!, corridor = r.corridor && c.corridor(r.corridor), book = href(locale, `/book?from=${r.from}&to=${r.to}`);
  const cities = [r.from, r.to].map((id) => c.locations.find((l) => l.placeId === getPlace(id)!.node));
  const x = explore[locale], known = knownRoutes(locale), two = planTrip(r.from, r.to, 2, 2, known)!, four = planTrip(r.from, r.to, 4, 4, known)!;
  // People search for "Bahrain", not "Manama", so cities go by the name of their own page.
  const called = (id: string, i: number) => (getPlace(id)!.airport ? placeName(id, locale) : cities[i]?.name ?? placeName(id, locale));
  const vehicle = locale === "ar" ? v.ar : v.id === "suv" ? "large SUV" : v.en.toLowerCase();
  return (
    <>
      <PageHead locale={locale} aside={<RouteMap from={r.from} to={r.to} locale={locale} label={t.routeMap(placeName(r.from, locale), placeName(r.to, locale))} className="h-auto w-full" />}
        crumbs={[[pages[locale].routes.crumb, "/routes/"], [r.short, `/routes/${slug}/`]]} title={r.h1} intro={r.intro}><PriceButton locale={locale} to={book} /></PageHead>
      <SectionTabs label={x.tabs} cta={{ href: book, label: t.getPrice }} items={[["overview", x.overview], ["map", googleMap[locale].tab], ...(sightsFor(r.from, r.to).length ? [["stops", x.stops] as [string, string]] : []), ["how", x.how], ["price", x.included], ["questions", x.faq]]} />
      <FactRow items={[[t.distance, t.km(findRoute(r.from, r.to)!.km.toLocaleString("en-US"))], [t.driving, r.hours], [t.border, r.crossing ?? t.none], [t.direction, t.bothWays]]} />
      <div className="wrap grid items-start gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid gap-14">
          <Photo id={routePhoto(r.slug, r.to)} locale={locale} sizes="(min-width: 62rem) 50rem, 100vw" className="aspect-[16/8] rounded-xl" />
          {isDeparture(r) && <LeaveTable locale={locale} routes={[r]} />}
          <div id="overview" className="scroll-mt-36"><Prose sections={r.sections} /></div>
          <GoogleMap from={r.from} to={r.to} names={[called(r.from, 0), called(r.to, 1)]} locale={locale} />
          <StopPicker from={r.from} to={r.to} names={[called(r.from, 0), called(r.to, 1)]} locale={locale} />
          <section id="how" className="scroll-mt-36">
            <h2 className="h-section">{multi[locale].howH(called(r.from, 0), called(r.to, 1))}</h2>
            <dl className="my-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">{([[multi[locale].few, two], [multi[locale].group, four]] as const).map(([k, x]) => <div key={k} className="border-s-2 border-brand ps-4"><dt className="text-soft">{k}</dt><dd className="mt-1">{planner[locale].best[x.best]}</dd></div>)}</dl>
            <Modes plan={two} locale={locale} two />
            <p className="mt-6"><Link className="btn btn-line" href={href(locale, `/trip-planner?from=${r.from}&to=${r.to}#leave`)}>{multi[locale].leaveLink}</Link></p>
          </section>
          <PriceCovers locale={locale} cross={!!r.crossing} airport={!!getPlace(r.from)!.airport} />
          <div id="questions" className="scroll-mt-36"><Faqs title={t.routeFaq} items={r.faqs} /></div>
          <TopicQuestions about={`route:${slug}`} locale={locale} t={{ hereH: questionText[locale].hereH, askHere: questionText[locale].askHere, answer: questionText[locale].answer }} />
        </div>
        <aside className="grid gap-6 lg:sticky lg:top-36">
          <PriceTable slug={r.slug} book={book} locale={locale} form={<QuickBook locale={locale} from={r.from} to={r.to} names={[called(r.from, 0), called(r.to, 1)]} label={t.getPrice} />} />
          <div className="overflow-hidden rounded-xl border border-line">
            <Photo id={v.id} locale={locale} sizes="(min-width: 62rem) 22rem, 100vw" className="aspect-[3/2]" />
            <div className="p-6">
              <h2 className="text-xl">{t.pick(vehicle)}</h2>
              <p className="mt-2 text-soft">{r.vehicle.why}</p>
              <Link href={href(locale, vehiclePath(v.id))} className="link mt-3 inline-block">{t.aboutVehicle}</Link>
            </div>
          </div>
          <p className="px-1 text-soft">{t.moreFrom}{cities.filter((l) => l !== undefined).map((l, i) => <span key={l.slug}>{i > 0 && t.and}<Link className="link" href={href(locale, `/locations/${l.slug}`)}>{l.name}</Link></span>)}</p>
          {cities.filter((l) => l !== undefined).flatMap((l) => guidesFor(l.placeId).slice(0, 3)).map((g) => <p key={g.slug} className="px-1"><Link className="link" href={href(locale, `/guides/${g.slug}`)}>{guideLink(g, locale)}</Link></p>)}
          {corridor && <p className="px-1 text-soft">{t.corridorNote}<Link className="link" href={href(locale, `/cross-border/${corridor.slug}`)}>{corridor.name}</Link></p>}
        </aside>
      </div>
      <section className="wrap pb-20"><h2 className="h-section mb-6">{t.together}</h2><RouteBoard locale={locale} routes={r.related.map(c.route) as RoutePage[]} /></section>
      <Cta title={r.short} text={t.routeCta} href={book} label={t.getPrice} />
      <MobileBook href={book} label={t.getPrice} title={r.short} room={!!site.whatsapp} />
      {serviceLd(locale, `/routes/${slug}`, r.h1, r.description, [placeName(r.from, locale), placeName(r.to, locale)])}
    </>
  );
}

export function LocationView({ locale, slug }: P) {
  const c = content[locale], t = ui[locale], l = c.location(slug);
  if (!l) notFound();
  const airport = c.airports.find((a) => getPlace(a.placeId)!.node === l.placeId);
  const near = c.locations.filter((x) => x !== l && l.to.includes(x.placeId)).slice(0, 8), book = href(locale, `/book?from=${l.placeId}`), x = explore[locale], pics = placePhotos[l.placeId];
  return (
    <>
      <PageHead locale={locale} photo={placePhoto[l.placeId]} crumbs={[[pages[locale].locations.crumb, "/locations/"], [l.name, `/locations/${slug}/`]]} title={l.title} intro={l.intro}><PriceButton locale={locale} to={book} /></PageHead>
      {l.placeId === "riyadh" && <TravelNotice locale={locale} />}
      <SectionTabs label={x.tabs} cta={{ href: book, label: t.getPrice }} items={[["trips", x.trips], ["map", googleMap[locale].tab], ...(pics ? [["photos", x.photos] as [string, string]] : []), ["good", x.good], ["questions", x.faq]]} />
      <div className="wrap grid gap-16 py-16">
        <section id="trips" className="scroll-mt-36">
          <h2 className="h-section">{t.locGo(l.name)}</h2>
          <p className="mb-6 mt-2 max-w-[62ch] text-soft">{t.locGoText}</p>
          <TripList locale={locale} from={l.placeId} to={l.to} />
        </section>
        <GoogleMap from={l.placeId} names={[l.name]} locale={locale} />
        {pics && <Gallery ids={pics} title={x.photosH(l.name)} locale={locale} />}
        <div id="good" className="scroll-mt-36"><Prose sections={l.sections} /></div>
        {guidesFor(l.placeId).length > 0 && <ul className="flex flex-wrap gap-3">{guidesFor(l.placeId).map((guide) => <li key={guide.slug}><Link className="btn btn-line" href={href(locale, `/guides/${guide.slug}`)}>{guideLink(guide, locale)}</Link></li>)}</ul>}
        {airport && <p className="max-w-[68ch] text-lg">{t.landing(airport.name)}<Link className="link" href={href(locale, `/airport-transfers/${airport.slug}`)}>{t.landingLink(airport.city)}</Link>.</p>}
        <div id="questions" className="scroll-mt-36"><Faqs title={t.locFaq(l.name)} items={[...l.faqs, t.share]} /></div>
        <TopicQuestions about={`location:${slug}`} locale={locale} t={{ hereH: questionText[locale].hereH, askHere: questionText[locale].askHere, answer: questionText[locale].answer }} />
        <Related kind="city" slug={slug} locale={locale} />
        <section>
          <h2 className="text-2xl">{t.otherLoc}</h2>
          <ul className="mt-5 flex flex-wrap gap-3">{near.map((x) => <li key={x.slug}><Link className="btn btn-line" href={href(locale, `/locations/${x.slug}`)}>{x.name}</Link></li>)}</ul>
        </section>
      </div>
      <Cta title={t.locCta(l.name)} text={t.locCtaText} href={book} label={t.getPrice} />
      <MobileBook href={book} label={t.getPrice} title={l.title} room={!!site.whatsapp} />
      {serviceLd(locale, `/locations/${slug}`, l.title, l.description, l.name)}
    </>
  );
}

export function AirportView({ locale, slug }: P) {
  const t = ui[locale], a = content[locale].airport(slug), photo = airportPhoto[slug];
  if (!a) notFound();
  const book = href(locale, `/book?from=${a.placeId}`), links = content[locale].routes.filter((r) => isAirportLink(r) && [r.from, r.to].includes(a.placeId)), leaving = content[locale].routes.filter((r) => isDeparture(r) && r.to === a.placeId), onward = content[locale].routes.filter((r) => isArrival(r) && r.from === a.placeId);
  return (
    <>
      <PageHead locale={locale} photo={photo} aside={photo ? undefined : <RouteMap from={a.placeId} to={a.to[0]} locale={locale} label={t.mapOf(`${a.city} - ${placeName(a.to[0], locale)}`)} className="h-auto w-full" />} crumbs={[[pages[locale].airports.crumb, "/airport-transfers/"], [a.city, `/airport-transfers/${slug}/`]]} title={t.airH1(a.city)} intro={a.intro}>
        <p className="mt-4 text-white/85">{a.name} ({a.code})</p>
        <PriceButton locale={locale} to={book} />
      </PageHead>
      <TravelNotice locale={locale} />
      <div className="wrap grid gap-16 py-16">
        <section><h2 className="h-section">{t.airFrom(a.code)}</h2><p className="mb-6 mt-2 max-w-[62ch] text-soft">{t.airText(a.city)}</p><TripList locale={locale} from={a.placeId} to={a.to} /></section>
        {onward.length > 0 && <section><h2 className="h-section mb-6">{arrivalUi[locale].here}</h2><RouteBoard locale={locale} routes={onward} /><p className="mt-5"><Link className="link" href={href(locale, arrivalPath)}>{arrivalUi[locale].all}</Link></p></section>}
        {leaving.length > 0 && <section><h2 className="h-section mb-6">{departureUi[locale].here}</h2><RouteBoard locale={locale} routes={leaving} /><p className="mt-5"><Link className="link" href={href(locale, departurePath)}>{departureUi[locale].all}</Link></p></section>}
        {links.length > 0 && <section><h2 className="h-section mb-6">{airportLinkUi[locale].here}</h2><RouteBoard locale={locale} routes={links} /><p className="mt-5"><Link className="link" href={href(locale, airportLinkPath)}>{airportLinkUi[locale].all}</Link></p></section>}
        <Prose sections={a.sections} /><PriceCovers locale={locale} airport /><Faqs title={t.airFaq(a.city)} items={a.faqs} />
        <Related kind="airport" slug={slug} locale={locale} />
      </div>
      <Cta title={t.airport(a.city)} text={t.airCta} href={book} label={t.getPrice} />
      <MobileBook href={book} label={t.getPrice} title={t.airport(a.city)} room={!!site.whatsapp} />
      {serviceLd(locale, `/airport-transfers/${slug}`, t.airH1(a.city), a.description, a.city)}
    </>
  );
}

export function CorridorView({ locale, slug }: P) {
  const all = content[locale], t = ui[locale], c = all.corridor(slug);
  if (!c) notFound();
  const routes = all.routes.filter((r) => r.corridor === c.slug);
  const ends = all.locations.filter((l) => l.placeId === c.from || l.placeId === c.to);
  const out = href(locale, `/book?from=${c.from}&to=${c.to}`), back = href(locale, `/book?from=${c.to}&to=${c.from}`);
  return (
    <>
      <PageHead locale={locale} aside={<RouteMap from={c.from} to={c.to} locale={locale} label={t.mapOf(c.name)} className="h-auto w-full" />}
        crumbs={[[pages[locale].crossBorder.crumb, "/cross-border/"], [c.name, `/cross-border/${slug}/`]]} title={c.h1} intro={c.intro}><PriceButton locale={locale} to={out} /></PageHead>
      <div className="wrap grid items-start gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid gap-14"><Photo id={corridorPhoto[c.slug]} locale={locale} sizes="(min-width: 62rem) 50rem, 100vw" className="aspect-[16/8] rounded-xl" /><Prose sections={c.sections} /><PriceCovers locale={locale} cross /><Faqs title={t.common} items={c.faqs} /></div>
        <aside className="rounded-xl bg-mist p-6 lg:sticky lg:top-24">
          <h2 className="text-xl">{t.whereCross}</h2>
          <ul className="mt-3">{c.crossings.map((x) => <li key={x.name} className="border-t border-line py-3"><strong className="font-medium text-brand">{x.name}</strong><span className="block text-soft">{x.note}</span></li>)}</ul>
          <Link href={out} className="btn btn-blue mt-4 w-full">{t.outbound}</Link>
          <Link href={back} className="btn btn-line mt-3 w-full">{t.opposite}</Link>
          <p className="mt-5 text-soft">{t.moreFrom}{ends.map((l, i) => <span key={l.slug}>{i > 0 && t.and}<Link className="link" href={href(locale, `/locations/${l.slug}`)}>{l.name}</Link></span>)}</p>
        </aside>
      </div>
      {routes.length > 0 && <section className="wrap pb-20"><h2 className="h-section mb-6">{t.onCorridor}</h2><RouteBoard locale={locale} routes={routes} /></section>}
      <Cta title={c.name} text={t.corridorCta} href={out} label={t.getPrice} />
      <MobileBook href={out} label={t.getPrice} title={c.name} room={!!site.whatsapp} />
      {serviceLd(locale, `/cross-border/${slug}`, c.h1, c.description, ends.map((l) => l.name))}
    </>
  );
}

export function VehicleView({ locale, slug }: P) {
  const c = content[locale], t = ui[locale], p = c.vehiclePage(slug);
  if (!p) notFound();
  const v = getVehicle(p.id)!, book = href(locale, `/book?vehicle=${v.id}`);
  return (
    <>
      <PageHead locale={locale} photo={v.id} crumbs={[[pages[locale].vehicles.crumb, "/vehicles/"], [v[locale], `/vehicles/${slug}/`]]} title={p.h1} intro={p.intro}><PriceButton locale={locale} to={book} /></PageHead>
      <FactRow items={[[t.passengers, t.max(v.seats)], [t.largeBags, t.max(v.bags)], [t.example, locale === "ar" ? v.exampleAr : v.example], [t.booking, t.whole]]} />
      <div className="wrap grid items-start gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid gap-14"><Prose sections={p.sections} /><Faqs title={t.questions} items={p.faqs} /></div>
        <aside className="grid gap-6 rounded-xl bg-mist p-6 lg:sticky lg:top-24">
          {([[t.good, p.good], [t.not, p.not]] as const).map(([h, items]) => (
            <div key={h}><h2 className="text-xl">{h}</h2><ul className="mt-2">{items.map((i) => <li key={i} className="border-t border-line py-2.5">{i}</li>)}</ul></div>
          ))}
          <p className="text-sm text-soft">{t.photoNote}</p>
          <Link href={book} className="btn btn-blue w-full">{t.getPrice}</Link>
        </aside>
      </div>
      <section className="wrap pb-16"><h2 className="h-section mb-6">{t.suits}</h2><RouteBoard locale={locale} routes={p.routes.map(c.route) as RoutePage[]} /></section>
      <section className="wrap pb-20">
        <h2 className="h-section mb-6">{t.compare}</h2>
        <div className="mb-8"><CompareLink locale={locale} /></div>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {c.vehiclePages.filter((x) => x.id !== p.id).map((x) => { const y = getVehicle(x.id)!; return (
            <li key={x.slug}><Link href={href(locale, `/vehicles/${x.slug}`)} className="group block"><Photo id={x.id} locale={locale} decorative sizes="(min-width: 62rem) 18rem, 50vw" className="aspect-[3/2] rounded-xl" /><span className="mt-3 block text-lg font-medium text-brand group-hover:underline">{y[locale]}</span><span className="text-soft">{t.seatsBags(y.seats, y.bags)}</span></Link></li>
          ); })}
        </ul>
      </section>
      <Cta title={t.sizeCta[0]} text={t.sizeCta[1]} href={book} label={t.getPrice} />
      <MobileBook href={book} label={t.getPrice} title={v[locale]} room={!!site.whatsapp} />
    </>
  );
}

export function ServiceView({ locale, slug }: P) {
  const c = content[locale], t = ui[locale], s = c.service(slug);
  if (!s) notFound();
  const book = href(locale, s.book);
  return (
    <>
      <PageHead locale={locale} photo={s.photo} crumbs={[[pages[locale].services.crumb, "/services/"], [s.name, `/services/${slug}/`]]} title={s.h1} intro={s.intro}><PriceButton locale={locale} to={book} /></PageHead>
      <div className="wrap grid gap-16 py-16">
        <section><h2 className="h-section mb-6">{s.routesTitle}</h2><RouteBoard locale={locale} routes={s.routes.map(c.route) as RoutePage[]} /></section>
        <Prose locale={locale} sections={s.sections} photo={s.photo2} />
        <PriceCovers locale={locale} cross={s.routes.some((x) => c.route(x)?.crossing)} />
        <Faqs title={t.questions} items={s.faqs} />
        <Related kind="service" slug={slug} locale={locale} />
      </div>
      <Cta title={s.cta} text={t.decide} href={book} label={t.getPrice} />
      <MobileBook href={book} label={t.getPrice} title={s.name} room={!!site.whatsapp} />
    </>
  );
}
