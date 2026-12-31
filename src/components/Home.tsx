import Link from "next/link";
import { content } from "@/content";
import { dicts } from "@/content/dict";
import type { PhotoId } from "@/content/photos";
import { placeName, type Locale } from "@/content/places";
import type { RoutePage } from "@/content/routes";
import { tours, tourUi } from "@/content/tours";
import { vehiclePath } from "@/content/vehicle-pages";
import { vehicles } from "@/content/vehicles";
import { href } from "@/lib/links";
import { discover } from "@/content/discover";
import { ui } from "@/content/ui";
import { site } from "@/lib/site";
import { TourCards } from "@/views/tours";
import { Hero } from "./Hero";
import { PhotoCard } from "./PhotoCard";
import { Scope } from "./Scope";
import { Resume } from "./Resume";
import { Recent } from "./PageCards";
import { Photo } from "./Photo";
import { Cta, Faqs, JsonLd, RouteBoard } from "./ui";

const top = ["jeddah-airport-to-makkah", "makkah-to-madinah", "dammam-to-bahrain", "riyadh-to-bahrain", "riyadh-to-doha", "riyadh-to-kuwait", "riyadh-to-dubai", "madinah-to-amman"];

/** The first tile is the large one. */
const destinations: { photo: PhotoId; place: string; href: string }[] = [
  { photo: "makkah", place: "makkah", href: "/locations/makkah" }, { photo: "madinah", place: "madinah", href: "/locations/madinah" },
  { photo: "jeddah", place: "jeddah", href: "/locations/jeddah" }, { photo: "riyadh", place: "riyadh", href: "/locations/riyadh" },
  { photo: "bahrain", place: "manama", href: "/locations/bahrain" }, { photo: "dubai", place: "dubai", href: "/locations/dubai" },
  { photo: "doha", place: "doha", href: "/locations/doha" }, { photo: "kuwait", place: "kuwait", href: "/locations/kuwait" }, { photo: "amman", place: "amman", href: "/locations/amman" },
];
const more: [PhotoId, string, string][] = [["alula", "alula", "alula"], ["taif", "taif", "taif"], ["dammam", "dammam", "dammam"], ["khobar", "khobar", "khobar"], ["abudhabi", "abudhabi", "abu-dhabi"]];
const servicePhotos: PhotoId[] = ["jeddah-airport", "madinah", "highway", "suv"];

export function Home({ locale }: { locale: Locale }) {
  const t = dicts[locale], h = t.home, ar = locale === "ar", c = content[locale];
  const book = href(locale, "/book");
  const services = [
    [h.s1, h.s1p, "/airport-transfers"], [h.s2, h.s2p, "/services/umrah-transport"], [h.s3, h.s3p, "/services/intercity"], [h.s4, h.s4p, "/services/private-chauffeur"],
  ];
  return (
    <>
      <Hero locale={locale} />

      <Resume locale={locale} className="wrap py-8" />
      <Scope locale={locale} />

      <Recent locale={locale} className="wrap pt-16 lg:pt-20" />

      <section className="wrap pt-16 lg:pt-20">
        <h2 className="h-section">{h.destH}</h2>
        <p className="mt-2 text-soft">{h.destP}</p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {destinations.map((d, i) => (
            <li key={d.place} className={i ? "" : "col-span-2 row-span-2"}>
              <PhotoCard href={href(locale, d.href)} photo={d.photo} label={placeName(d.place, locale)} large={!i} locale={locale} />
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-xl">{discover[locale].moreCities}</h3>
        <ul className="no-bar -mx-5 mt-4 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 sm:gap-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {more.map(([photo, place, slug]) => <li key={slug} className="w-44 shrink-0 snap-start lg:w-auto"><PhotoCard href={href(locale, `/locations/${slug}`)} photo={photo} label={placeName(place, locale)} locale={locale} /></li>)}
        </ul>
        <Link href={href(locale, "/locations")} className="btn btn-line mt-8">{ui[locale].allLoc}</Link>
      </section>

      <section id="routes" className="wrap scroll-mt-20 py-16 lg:py-20">
        <h2 className="h-section">{h.routesH}</h2>
        <p className="mb-8 mt-2 text-soft">{h.routesP}</p>
        <RouteBoard routes={top.map(c.route) as RoutePage[]} locale={locale} />
        <Link href={href(locale, "/routes")} className="btn btn-line mt-8">{h.allRoutes}</Link>
      </section>

      <section className="wrap pb-16 lg:pb-20">
        <h2 className="h-section mb-8">{tourUi[locale].link}</h2>
        <TourCards locale={locale} list={tours.slice(0, 3)} />
        <Link href={href(locale, "/tours")} className="btn btn-line mt-8">{tourUi[locale].more}</Link>
      </section>

      <section id="services" className="scroll-mt-20 bg-mist">
        <div className="wrap grid gap-4 py-16 lg:grid-cols-2 lg:py-20">
          <div id="cross-border" className="scroll-mt-24 flex flex-col overflow-hidden rounded-xl bg-brand text-white">
            <Photo id="causeway-road" locale={locale} decorative sizes="(min-width: 62rem) 38rem, 100vw" className="min-h-48 flex-1" />
            <div className="p-7 sm:p-10">
            <h2 className="h-section">{h.crossH}</h2>
            <p className="mt-4 max-w-[52ch] text-white/85">{h.crossP}</p>
            <ul className="mt-6 border-t border-white/25">
              {c.corridors.map((x) => (
                <li key={x.slug} className="border-b border-white/25">
                  <Link href={href(locale, `/cross-border/${x.slug}`)} className="flex min-h-12 items-center text-lg hover:underline">{x.name}</Link>
                </li>
              ))}
            </ul>
            <Link href={href(locale, "/cross-border")} className="btn btn-white mt-7">{h.crossLink}</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map(([title, text, path], i) => (
              <Link key={title} href={href(locale, path)} className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white hover:border-brand">
                <Photo id={servicePhotos[i]} locale={locale} decorative sizes="(min-width: 62rem) 18rem, (min-width: 40rem) 50vw, 100vw" className="min-h-40 flex-1" />
                <span className="p-5"><h3 className="text-xl text-brand group-hover:underline">{title}</h3>
                <p className="mt-2 text-soft">{text}</p></span>
              </Link>
            ))}
          </div>
          <Link href={href(locale, "/services")} className="btn btn-line mt-8 justify-self-start">{h.allServices}</Link>
        </div>
      </section>

      <section id="vehicles" className="wrap scroll-mt-20 py-16 lg:py-20">
        <h2 className="h-section">{h.vehH}</h2>
        <p className="mt-2 max-w-[62ch] text-soft">{h.vehP}</p>
        <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {vehicles.map((v) => (
            <li key={v.id}>
              <Link href={href(locale, vehiclePath(v.id))} className="group block">
                <Photo id={v.id} locale={locale} decorative sizes="(min-width: 62rem) 14rem, (min-width: 40rem) 50vw, 100vw" className="aspect-[3/2] rounded-xl" />
                <h3 className="mt-4 text-lg text-brand group-hover:underline">{v[locale]}</h3>
                <p>{v.seats} {h.seats}{ar ? "، " : ", "}{v.bags} {h.bagsU}</p>
                <p className="mt-1 text-sm text-soft">{ar ? v.bestAr : v.best}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="how" className="scroll-mt-20 border-t border-line">
        <div className="wrap py-16 lg:py-20">
          <h2 className="h-section">{h.howH}</h2>
          <ol className={`mt-8 grid gap-8 ${h.steps.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {h.steps.map(([a, b], i) => (
              <li key={a} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand font-medium text-white">{i + 1}</span>
                <div><h3 className="text-xl">{a}</h3><p className="mt-2 text-soft">{b}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[1.1fr_1fr_1fr] lg:py-20">
          <div><h2 className="h-section">{h.whoH}</h2><p className="mt-4 text-soft">{h.whoP}</p></div>
          {([[h.usH, h.us], [h.themH, h.them]] as const).map(([title, items]) => (
            <div key={title} className="border-t-2 border-brand pt-4">
              <h3 className="text-lg text-brand">{title}</h3>
              <ul className="mt-2">{items.map((i) => <li key={i} className="border-b border-line py-3">{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <div className="wrap grid items-start gap-x-16 gap-y-10 py-16 lg:grid-cols-[minmax(0,1.5fr)_1fr] lg:py-20">
        <Faqs title={h.faqH} items={h.faqs.map(([q, a]) => ({ q, a }))} schema={false} />
        <Photo id="riyadh-night" locale={locale} sizes="(min-width: 62rem) 29rem, 100vw" className="aspect-[4/3] rounded-xl lg:aspect-square" />
      </div>
      <Cta title={h.ctaH} text={h.ctaP} href={book} label={t.form.next} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: `${site.url}/`, description: dicts.en.footer.line, areaServed: ["SA", "BH", "AE", "QA", "KW", "JO"], ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}), ...(site.email ? { email: site.email } : {}) }} />
    </>
  );
}
