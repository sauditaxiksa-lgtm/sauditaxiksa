import Link from "next/link";
import type { ReactNode } from "react";
import { fromPrice, prices } from "@/content/prices";
import { findRoute } from "@/content/places";
import type { RoutePage } from "@/content/routes";
import { vehicles } from "@/content/vehicles";
import { dicts } from "@/content/dict";
import type { Locale } from "@/content/places";
import type { PhotoId } from "@/content/photos";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { href } from "@/lib/links";
import { site } from "@/lib/site";
import { HeroContact } from "./HeroContact";
import { PageActions } from "./PageActions";
import { Photo } from "./Photo";

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

/** Crumb paths are written without the language; it is added here. */
export function Crumbs({ items, locale }: { items: [string, string][]; locale: Locale }) {
  const all = [[pages[locale].home.crumb, "/"], ...items].map(([l, p]) => [l, href(locale, p)]);
  return (
    <nav aria-label={ui[locale].breadcrumb} className="text-sm text-white/80">
      <ol className="flex flex-wrap gap-x-2">
        {all.map(([l, h], i) => (
          <li key={h} className="flex gap-x-2">
            {i < all.length - 1 ? <><Link href={h} className="hover:text-white hover:underline">{l}</Link><span aria-hidden="true">/</span></> : <span aria-current="page">{l}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + h })) }} />
    </nav>
  );
}

export function PageHead({ crumbs, title, intro, children, aside, photo, locale, contact = true }: { /** Off on pages that are not about a trip, such as the privacy policy. */ contact?: boolean; locale: Locale; crumbs: [string, string][]; title: string; intro: string; children?: ReactNode; aside?: ReactNode; photo?: PhotoId }) {
  // A page inside a list (/routes/…/, /guides/…/) can be saved.
  const self = crumbs[crumbs.length - 1];
  return (
    <div className="relative bg-brand text-white">
      <div className={`wrap py-10 ${aside ? "grid items-center gap-x-12 gap-y-8 lg:grid-cols-[1fr_1.05fr] lg:py-8" : photo ? "lg:flex lg:min-h-[26rem] lg:items-center lg:py-14" : "lg:py-14"}`}>
       <div className={photo ? "lg:w-1/2 lg:pe-12" : ""}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3"><Crumbs items={crumbs} locale={locale} />{/^\/[a-z-]+\/[a-z0-9-]+\/$/.test(self[1]) && <PageActions path={self[1]} name={self[0]} locale={locale} />}</div>
        <h1 className="mt-5 max-w-[22ch] text-[clamp(2rem,1.4rem+2.3vw,3.1rem)]">{title.split(/(\d+-day)/).map((x, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{x}</span> : x))}</h1>
        <p className="mt-5 max-w-[62ch] text-lg text-white/85">{intro}</p>
        {children}
        {contact && <HeroContact locale={locale} about={crumbs.length > 1 ? self[0] : undefined} solid={!children} className={children ? "mt-3" : "mt-7"} />}
       </div>
       {aside}
      </div>
      {photo && <Photo id={photo} locale={locale} preload sizes="(min-width: 62rem) 50vw, 100vw" className="h-60 sm:h-80 lg:absolute! lg:inset-y-0 lg:end-0 lg:h-auto lg:w-1/2" />}
    </div>
  );
}

export function Prose({ sections, photo, locale = "en" }: { sections: { h: string; p: string[] }[]; photo?: PhotoId; locale?: Locale }) {
  if (photo) {
    return (
      <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.5fr)_1fr]">
        <Prose sections={sections} />
        <Photo id={photo} locale={locale} sizes="(min-width: 62rem) 29rem, 100vw" className="aspect-[4/3] rounded-xl lg:sticky! lg:top-24 lg:aspect-[4/5]" />
      </div>
    );
  }
  return (
    <div className="grid max-w-[68ch] gap-10">
      {sections.map((s) => (
        <section key={s.h}>
          <h2 className="text-2xl">{s.h}</h2>
          {s.p.map((p) => <p key={p} className="mt-3 text-soft">{p}</p>)}
        </section>
      ))}
    </div>
  );
}

export function Faqs({ items, title, schema = true }: { items: { q: string; a: string }[]; title: string; schema?: boolean }) {
  return (
    <section>
      <h2 className="h-section">{title}</h2>
      <div className="mt-6 max-w-[72ch] border-t border-line">
        {items.map((f) => (
          <details key={f.q} className="group border-b border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-medium hover:text-brand [&::-webkit-details-marker]:hidden">
              {f.q}
              <svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0 text-brand" aria-hidden="true"><path d="M0 8h16" stroke="currentColor" strokeWidth="2" /><path d="M8 0v16" stroke="currentColor" strokeWidth="2" className="group-open:hidden" /></svg>
            </summary>
            <p className="pb-5 text-soft">{f.a}</p>
          </details>
        ))}
      </div>
      {schema && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
    </section>
  );
}

/** What the filter on the routes page goes by. */
export const reach = (r: RoutePage) => { const km = findRoute(r.from, r.to)!.km; return km <= 500 ? "near" : km <= 1000 ? "mid" : "far"; };
export const sideOf = (r: RoutePage) => (r.crossing ? "cross" : "home");

/** Routes set like a departure board: one line each, comparable at a glance. */
export function RouteBoard({ routes, locale }: { routes: RoutePage[]; locale: Locale }) {
  const t = dicts[locale].home, h = dicts[locale].hero;
  const cols = "lg:grid-cols-[1.7fr_.8fr_1.3fr_1.3fr_.8fr_1.5rem]";
  return (
    <div className="border-t-2 border-brand">
      <div className={`hidden gap-4 border-b border-line py-3 text-sm text-soft lg:grid ${cols}`} aria-hidden="true">
        <span>{t.colRoute}</span><span>{t.colKm}</span><span>{t.colTime}</span><span>{t.colBorder}</span><span>{t.colPrice}</span><span />
      </div>
      <ul>
        {routes.map((r) => {
          const p = fromPrice(r.slug);
          return (
            <li key={r.slug} data-far={reach(r)} data-side={sideOf(r)} className="border-b border-line">
              <Link href={href(locale, `/routes/${r.slug}`)} className={`group grid gap-x-4 py-4 hover:bg-mist lg:items-center ${cols}`}>
                <span className="text-xl font-medium text-brand group-hover:underline">{r.short}</span>
                <span>{h.about} {findRoute(r.from, r.to)!.km.toLocaleString("en-US")} {locale === "ar" ? "كم" : "km"}</span>
                <span className="text-soft">{r.hours}</span>
                <span className={`text-soft ${r.crossing ? "" : "hidden lg:block"}`}>{r.crossing ?? h.noBorder}</span>
                <span className={p ? "font-medium" : "hidden text-soft lg:block"}>{p ? `${t.from} ${p} SAR` : t.request}</span>
                <svg width="20" height="12" viewBox="0 0 20 12" className="hidden text-brand lg:block rtl:-scale-x-100" aria-hidden="true"><path d="M0 6h18M13 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** `form` takes the place of the button when the page can ask for the date itself. */
export function PriceTable({ slug, book, locale, form }: { slug: string; book: string; locale: Locale; form?: ReactNode }) {
  const t = ui[locale];
  const row = prices[slug];
  const have = vehicles.filter((v) => row?.[v.id]);
  if (!have.length) {
    return (
      <div className="rounded-xl bg-mist p-6">
        <h2 className="text-xl">{t.onRequest}</h2>
        <p className="mt-2 text-soft">{t.onRequestText}</p>
        {form ?? <Link href={book} className="btn btn-blue mt-5 w-full">{t.getPrice}</Link>}
      </div>
    );
  }
  return (
    <div className="rounded-xl bg-mist p-6">
      <h2 className="text-xl">{t.oneWayPrice}</h2>
      <table className="mt-4 w-full text-start">
        <thead className="sr-only"><tr><th>{t.vehicle}</th><th>{t.price}</th></tr></thead>
        <tbody>{have.map((v) => <tr key={v.id} className="border-t border-line"><th scope="row" className="py-3 text-start font-normal">{v[locale]}<span className="block text-sm text-soft">{t.upTo(v.seats)}</span></th><td className="text-end font-medium">{row![v.id]} SAR</td></tr>)}</tbody>
      </table>
      <p className="mt-3 text-sm text-soft">{t.priceNote}</p>
      {form ?? <Link href={book} className="btn btn-blue mt-5 w-full">{t.bookTrip}</Link>}
    </div>
  );
}

export function Cta({ title, text, href: to, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section className="relative border-b border-white/20 bg-brand text-white">
      <Photo id="dubai-night" decorative sizes="100vw" className="absolute! inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-brand/75" />
      <div className="wrap relative flex flex-wrap items-center justify-between gap-6 py-16 lg:py-20">
        <div><h2 className="h-section">{title}</h2><p className="mt-2 text-lg text-white/85">{text}</p></div>
        <Link href={to} className="btn btn-white text-lg">{label}</Link>
      </div>
    </section>
  );
}
