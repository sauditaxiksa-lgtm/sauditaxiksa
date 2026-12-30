import type { Metadata } from "next";
import Link from "next/link";
import { Stars } from "@/components/Stars";
import { PageHead } from "@/components/ui";
import { placeName, type Locale } from "@/content/places";
import { reviewText } from "@/content/reviews";
import { href } from "@/lib/links";
import { publicReviews } from "@/lib/reviews";
import { meta } from "@/lib/seo";

/** Kept out of search results until there is something to read. */
export async function reviewsMeta(locale: Locale): Promise<Metadata> {
  const t = reviewText[locale], { total } = await publicReviews();
  return { ...meta(locale, "/reviews/", t.title, t.description), ...(total ? {} : { robots: { index: false, follow: true } }) };
}

export async function ReviewsView({ locale }: { locale: Locale }) {
  const t = reviewText[locale], { list, counts, total, average } = await publicReviews();
  const month = new Intl.DateTimeFormat(locale === "ar" ? "ar-u-ca-gregory-nu-latn" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  const avg = average.toFixed(1);
  return (
    <>
      <PageHead locale={locale} crumbs={[[t.link, "/reviews/"]]} title={t.h1} intro={t.intro} />
      <div className="wrap grid items-start gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_22rem]">
        {total === 0 ? (
          <div><h2 className="h-section">{t.emptyH}</h2><p className="mt-4 max-w-[60ch] text-lg text-soft">{t.emptyP}</p><p className="mt-7"><Link href={href(locale, "/trip-planner")} className="btn btn-blue">{t.book}</Link></p></div>
        ) : (
          <ul>
            {list.map((r) => (
              <li key={r.id} className="border-b border-line py-7 first:pt-0">
                <Stars n={r.rating} label={t.of5(r.rating)} />
                <p dir="auto" className="mt-3 whitespace-pre-line text-lg">{r.body}</p>
                <p className="mt-3 text-soft"><bdi className="font-medium text-ink">{r.author}</bdi> · {placeName(r.from_id, locale)} – {placeName(r.to_id, locale)} · {month.format(new Date(r.trip_date))} · {t.verified}</p>
                {r.reply && <div className="mt-4 border-s-2 border-brand ps-4"><p className="font-medium text-brand">{t.reply}</p><p dir="auto" className="whitespace-pre-line">{r.reply}</p></div>}
              </li>
            ))}
          </ul>
        )}
        <aside className="grid gap-8 rounded-xl bg-mist p-6">
          {total > 0 && (
            <div>
              <p className="text-4xl font-medium text-brand">{avg}</p><Stars n={average} label={t.average(avg)} /><p className="text-soft">{t.total(total)}</p>
              <ul className="mt-4 grid gap-1.5">{[5, 4, 3, 2, 1].map((n) => <li key={n} className="flex items-center gap-3 text-sm"><span aria-hidden="true">{n}</span><span className="sr-only">{t.of5(n)}</span><span className="h-2 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full bg-brand" style={{ width: `${(counts[n - 1] / total) * 100}%` }} /></span><span className="w-6 text-end">{counts[n - 1]}</span></li>)}</ul>
            </div>
          )}
          <div><h2 className="text-xl">{t.howH}</h2><ul className="mt-3">{t.how.map((x) => <li key={x} className="border-t border-line py-3">{x}</li>)}</ul></div>
        </aside>
      </div>
    </>
  );
}
