import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionTabs } from "@/components/SectionTabs";
import { Gallery } from "@/components/Gallery";
import { Photo } from "@/components/Photo";
import { PhotoCard } from "@/components/PhotoCard";
import { TopicQuestions } from "@/components/TopicQuestions";
import { TripList } from "@/components/TripList";
import { TravelNotice } from "@/components/TravelNotice";
import { Cta, Faqs, JsonLd, PageHead, Prose } from "@/components/ui";
import { content } from "@/content";
import { explore, placePhotos } from "@/content/explore";
import { getGuide, guideLink, guides, guideUi } from "@/content/guides";
import { pages } from "@/content/pages";
import type { Locale } from "@/content/places";
import { questionText } from "@/content/questions";
import { tours, tourUi } from "@/content/tours";
import { href } from "@/lib/links";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
import { End, Head } from "./lists";
import { TourCards } from "./tours";

export function guideMeta(locale: Locale, slug: string) {
  const g = getGuide(slug)?.[locale];
  return g ? meta(locale, `/guides/${slug}/`, g.title, g.description) : {};
}

export function GuidesView({ locale }: { locale: Locale }) {
  return (
    <>
      <Head locale={locale} page="guides" photo="alula" />
      <ul className="wrap grid gap-x-6 gap-y-10 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <li key={g.slug}>
            <div className="h-56"><PhotoCard locale={locale} href={href(locale, `/guides/${g.slug}`)} photo={g.photo} label={g[locale].h1} /></div>
            <p className="mt-3 text-soft">{g[locale].intro}</p>
          </li>
        ))}
      </ul>
      <End locale={locale} page="guides" />
    </>
  );
}

export function GuideView({ locale, slug }: { locale: Locale; slug: string }) {
  const g = getGuide(slug);
  if (!g) notFound();
  const x = g[locale], t = guideUi[locale], book = href(locale, `/book?to=${g.placeId}`), city = content[locale].locations.find((l) => l.placeId === g.placeId)!, trips = tours.filter((o) => o.see === g.placeId || o.via.includes(g.placeId)).sort((a, b) => Number(b.see === g.placeId) - Number(a.see === g.placeId)).slice(0, 3), e = explore[locale], pics = g.outside ? undefined : placePhotos[g.placeId];
  return (
    <>
      <PageHead locale={locale} photo={g.photo} crumbs={[[pages[locale].guides.crumb, "/guides/"], [x.name, `/guides/${slug}/`]]} title={x.h1} intro={x.intro} />
      {g.placeId === "riyadh" && <TravelNotice locale={locale} />}
      <SectionTabs label={e.tabs} cta={{ href: book, label: pages[locale].book.crumb }} items={[["sights", x.sightsH ?? e.sights], ...(pics ? [["photos", e.photos] as [string, string]] : []), ["plan", x.planH ?? e.dayplan], ["how", e.how], ["questions", e.faq]]} />
      <div className="border-b border-line"><dl className="wrap grid gap-x-6 sm:grid-cols-3">
        {[[t.days, x.days], [t.season, x.season], [t.around, x.around]].map(([k, v]) => <div key={k} className="border-line py-4 not-last:border-b sm:py-5 sm:not-last:border-b-0"><dt className="text-sm text-soft">{k}</dt><dd className="text-lg font-medium">{v}</dd></div>)}
      </dl></div>
      <div className="wrap grid gap-16 py-16">
        <section id="sights" className="scroll-mt-36">
          <h2 className="h-section">{x.sightsH ?? t.sights}</h2>
          <ul className="mt-6 border-t-2 border-brand">
            {x.sights.map(([name, text, time]) => (
              <li key={name} className="grid gap-x-8 gap-y-2 border-b border-line py-6 lg:grid-cols-[1fr_2fr_9rem]">
                <h3 className="text-xl text-brand">{name}</h3><p>{text}</p><p className="text-soft lg:text-end">{time}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-soft">{x.noteText ?? t.note}</p>
        </section>
        {pics && <Gallery ids={pics} title={e.photosH(x.name)} locale={locale} />}
        <section id="plan" className="grid scroll-mt-36 items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h-section">{x.planH ?? t.plan}</h2>
            <dl className="mt-6">{x.plan.map(([when, what]) => <div key={when} className="border-t border-line py-5"><dt className="text-lg font-medium text-brand">{when}</dt><dd className="mt-1">{what}</dd></div>)}</dl>
          </div>
          <Photo id={g.second ?? g.photo} locale={locale} sizes="(min-width: 62rem) 36rem, 100vw" className="aspect-[4/3] rounded-xl" />
        </section>
        <Prose sections={x.know} />
        <section id="how" className="scroll-mt-36">
          <h2 className="h-section">{x.getH ?? t.get(x.name)}</h2>
          <p className="mb-6 mt-2 max-w-[62ch] text-soft">{x.getText ?? t.getText}</p>
          <TripList locale={locale} from={g.placeId} to={g.from} arriving />
          <p className="mt-5"><Link className="link" href={href(locale, `/locations/${city.slug}`)}>{city.title}</Link></p>
        </section>
        <div id="questions" className="scroll-mt-36"><Faqs title={x.faqH ?? t.faq(x.name)} items={x.faqs} /></div>
        <TopicQuestions about={`guide:${slug}`} locale={locale} t={{ hereH: questionText[locale].hereH, askHere: questionText[locale].askHere, answer: questionText[locale].answer }} />
        {trips.length > 0 && <section><h2 className="h-section mb-6">{tourUi[locale].link}</h2><TourCards locale={locale} list={trips} /></section>}
        <section>
          <h2 className="text-2xl">{t.more}</h2>
          <ul className="mt-5 flex flex-wrap gap-3">{guides.filter((o) => o !== g).map((o) => <li key={o.slug}><Link className="btn btn-line" href={href(locale, `/guides/${o.slug}`)}>{o.outside ? guideLink(o, locale) : o[locale].name}</Link></li>)}</ul>
        </section>
      </div>
      <Cta title={x.ctaH ?? t.cta(x.name)} text={t.ctaText} href={book} label={pages[locale].book.crumb} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "TouristDestination", name: x.name, description: x.description, url: site.url + href(locale, `/guides/${slug}`), ...(!x.sightsH && { includesAttraction: x.sights.map(([name, description]) => ({ "@type": "TouristAttraction", name, description })) }) }} />
    </>
  );
}
