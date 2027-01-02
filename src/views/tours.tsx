import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionTabs } from "@/components/SectionTabs";
import { MobileBook } from "@/components/MobileBook";
import { Related } from "@/components/Related";
import { TourFilter } from "@/components/TourFilter";
import { Photo } from "@/components/Photo";
import { PhotoCard } from "@/components/PhotoCard";
import { TopicQuestions } from "@/components/TopicQuestions";
import { Cta, Faqs, JsonLd, PageHead, Prose } from "@/components/ui";
import { explore } from "@/content/explore";
import { guideLink, guides } from "@/content/guides";
import { pages } from "@/content/pages";
import { getPlace, isCrossBorder, placeName, type Locale } from "@/content/places";
import { planner } from "@/content/planner";
import { questionText } from "@/content/questions";
import { getTour, legsOf, tours, tourUi, type Tour } from "@/content/tours";
import { knownRoutes } from "@/lib/known";
import { href } from "@/lib/links";
import { planTrip } from "@/lib/plan";
import { meta } from "@/lib/seo";
import { discover } from "@/content/discover";
import { ui } from "@/content/ui";
import { site } from "@/lib/site";
import { End, Head } from "./lists";

export function tourMeta(locale: Locale, slug: string) {
  const g = getTour(slug)?.[locale];
  return g ? meta(locale, `/tours/${slug}/`, g.title, g.description) : {};
}

export function TourCards({ locale, list }: { locale: Locale; list: Tour[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((g) => (
        <li key={g.slug}><TourCard g={g} locale={locale} /></li>
      ))}
    </ul>
  );
}
function TourCard({ g, locale }: { g: Tour; locale: Locale }) {
  const t = tourUi[locale];
  return (
    <>
          <div className="h-56"><PhotoCard locale={locale} href={href(locale, `/tours/${g.slug}`)} photo={g.photo} label={g[locale].name} /></div>
          <p className="mt-3 font-medium text-brand">{t.n(g.days)}{locale === "ar" ? "، " : ", "}{placeName(g.start, locale)}{g.open && ` – ${placeName(g.to, locale)}`}</p>
          <p className="mt-1 text-soft">{g[locale].intro}</p>
    </>
  );
}

export function ToursView({ locale }: { locale: Locale }) {
  return <><Head locale={locale} page="tours" photo="hejaz-station" /><div className="wrap py-16"><TourFilter locale={locale} starts={[...new Set(tours.map((g) => getPlace(g.start)!.node))].map((id) => [id, placeName(id, locale)])} items={tours.map((g) => ({ id: g.slug, days: g.days, start: getPlace(g.start)!.node, cross: g.via.some((x) => isCrossBorder(g.start, x)), card: <TourCard g={g} locale={locale} /> }))} /></div><End locale={locale} page="tours" /></>;
}

export function TourView({ locale, slug }: { locale: Locale; slug: string }) {
  const g = getTour(slug);
  if (!g) notFound();
  const x = g[locale], e = explore[locale], t = tourUi[locale], p = planner[locale], known = knownRoutes(locale);
  const book = href(locale, `/book?plan=${slug}&type=${g.open ? "oneway" : "return"}&from=${g.start}&to=${g.to}`);
  const cities = legsOf(g, g.start), legs = cities.slice(1).map((to, i) => planTrip(cities[i], to, 2, 2, known)!);
  const near = guides.filter((o) => (g.see ? g.see === o.placeId : g.via.includes(o.placeId))), fmt = (n: number) => p.km(n.toLocaleString("en-US"));
  return (
    <>
      <PageHead locale={locale} photo={g.photo} crumbs={[[pages[locale].tours.crumb, "/tours/"], [x.name, `/tours/${slug}/`]]} title={x.h1} intro={x.intro}><Link href={book} className="btn btn-white mt-7 text-lg max-sm:w-full">{t.book}</Link></PageHead>
      <SectionTabs label={e.tabs} cta={{ href: book, label: t.book }} items={[["plan", e.dayplan], ["drives", e.drives], ["included", e.included], ["good", e.good], ["questions", e.faq]]} />
      <div className="border-b border-line"><dl className="wrap grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
        {[[t.days, t.n(g.days)], g.open ? [t.way, `${placeName(g.start, locale)} – ${placeName(g.to, locale)}`] : [t.start, placeName(g.start, locale)], [x.times ? t.distDay : t.dist, fmt(legs.reduce((a, l) => a + l.km, 0))], [t.car, t.carText]].map(([k, v]) => <div key={k} className="border-line py-4 not-last:border-b sm:py-5 sm:not-last:border-b-0"><dt className="text-sm text-soft">{k}</dt><dd className="text-lg font-medium">{v}</dd></div>)}
      </dl></div>
      <div className="wrap grid gap-16 py-16">
        <section id="plan" className="grid scroll-mt-36 items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="h-section">{x.times ? t.planDay : t.plan}</h2>
            <ol className="mt-6">{x.plan.map(([title, text], i) => (
              <li key={i} className="grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-[5.5rem_1fr]"><span className="text-soft">{x.times?.[i] ?? t.day(i + 1)}</span><div><h3 className="text-xl text-brand">{title}</h3><p className="mt-1">{text}</p></div></li>
            ))}</ol>
          </div>
          <Photo id={g.second} locale={locale} sizes="(min-width: 62rem) 32rem, 100vw" className="aspect-[4/3] rounded-xl lg:sticky! lg:top-36 lg:aspect-[4/5]" />
        </section>
        <section id="drives" className="scroll-mt-36">
          <h2 className="h-section">{t.legs}</h2>
          <ul className="mt-6 border-t-2 border-brand">{legs.map((l, i) => (
            <li key={i} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[1.6fr_1fr_1fr]">
              <span className="text-lg font-medium">{l.page ? <Link className="text-brand hover:underline" href={href(locale, `/routes/${l.page.slug}`)}>{placeName(l.from, locale)} – {placeName(l.to, locale)}</Link> : <>{placeName(l.from, locale)} – {placeName(l.to, locale)}</>}</span>
              <span className="text-soft">{fmt(l.km)}</span><span className="text-soft">{p.hours(l.hours)}</span>
            </li>))}</ul>
          <p className="mt-4 max-w-[68ch] text-soft">{x.times && `${t.extra} `}{p.note}</p>
        </section>
        <section id="included" className="grid scroll-mt-36 gap-10 rounded-xl bg-mist p-7 sm:p-10 lg:grid-cols-2">
          {([[t.inH, x.times ? t.yesDay : t.yes], [t.noH, x.times ? t.noDay : t.no]] as const).map(([h, list]) => <div key={h}><h2 className="text-2xl">{h}</h2><ul className="mt-4">{list.map((i) => <li key={i} className="border-t border-line py-3">{i}</li>)}</ul></div>)}
        </section>
        <div id="good" className="scroll-mt-36"><Prose sections={x.know} /></div>
        <div id="questions" className="scroll-mt-36"><Faqs title={t.faq} items={x.faqs} /></div>
        <TopicQuestions about={`tour:${slug}`} locale={locale} t={{ hereH: questionText[locale].hereH, askHere: questionText[locale].askHere, answer: questionText[locale].answer }} />
        {near.length > 0 && <section><h2 className="text-2xl">{t.guides}</h2><ul className="mt-5 flex flex-wrap gap-3">{near.map((o) => <li key={o.slug}><Link className="btn btn-line" href={href(locale, `/guides/${o.slug}`)}>{guideLink(o, locale)}</Link></li>)}</ul></section>}
        <Related kind="tour" slug={slug} locale={locale} title={discover[locale].cities} />
        <section><h2 className="h-section mb-6">{t.more}</h2><TourCards locale={locale} list={[...tours, ...tours].slice(tours.indexOf(g) + 1).slice(0, 3)} /></section>
      </div>
      <Cta title={t.cta} text={t.ctaText} href={book} label={t.book} />
      <MobileBook href={book} label={ui[locale].getPrice} title={x.name} room={!!site.whatsapp} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "TouristTrip", name: x.h1, description: x.description, url: site.url + href(locale, `/tours/${slug}`), provider: { "@type": "Organization", name: site.name, url: `${site.url}/` }, itinerary: { "@type": "ItemList", itemListElement: cities.map((c, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "City", name: placeName(getPlace(c)!.node, locale) } })) } }} />
    </>
  );
}
