import { discover } from "@/content/discover";
import type { Locale } from "@/content/places";
import { relatedTo } from "@/lib/related";
import { PageCard } from "./PageCards";

/** Our own pages that fit the one being read. Swiped on a phone, side by side on a wide screen. */
export function Related({ kind, slug, locale, title }: { kind: Parameters<typeof relatedTo>[0]; slug: string; locale: Locale; title?: string }) {
  const list = relatedTo(kind, slug, locale);
  if (!list.length) return null;
  return (
    <section data-related className="min-w-0">
      <h2 className="h-section">{title ?? discover[locale].related}</h2>
      <ul className="no-bar -mx-5 mt-6 flex snap-x gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">{list.map((e) => <li key={e.p} className="w-52 shrink-0 snap-start sm:w-60 lg:w-auto"><PageCard e={e} locale={locale} /></li>)}</ul>
    </section>
  );
}
