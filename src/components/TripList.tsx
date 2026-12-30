import Link from "next/link";
import { corridorFor } from "@/content/corridors";
import { findRoute, getPlace, isCrossBorder, placeName, type Locale } from "@/content/places";
import { findRoutePage } from "@/content/routes";
import { ui } from "@/content/ui";
import { href } from "@/lib/links";

/** Destinations from one place, or with `arriving` the cities people come from: distance, whether a border is crossed, and the best page to open. */
export function TripList({ from, to, locale, arriving }: { from: string; to: string[]; locale: Locale; arriving?: boolean }) {
  const t = ui[locale];
  return (
    <ul className="border-t-2 border-brand">
      {to.map((id) => {
        const page = findRoutePage(from, id), name = placeName(id, locale);
        const corridor = isCrossBorder(from, id) ? corridorFor(getPlace(from)!.country, getPlace(id)!.country) : undefined;
        return (
          <li key={id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-4 sm:grid-cols-[1.4fr_1fr_1fr_auto]">
            <span className="text-lg font-medium">{page ? <Link className="text-brand hover:underline" href={href(locale, `/routes/${page.slug}`)}>{name}</Link> : name}</span>
            <span className="text-end text-soft sm:text-start">{t.km(findRoute(from, id)!.km.toLocaleString("en-US"))}</span>
            <span className="text-soft">{corridor ? <Link className="link" href={href(locale, `/cross-border/${corridor.slug}`)}>{t.borderLink}</Link> : t.noBorder}</span>
            <Link href={href(locale, arriving ? `/book?from=${id}&to=${from}` : `/book?from=${from}&to=${id}`)} className="btn btn-line min-h-11! justify-self-end">{t.aPrice}<span className="sr-only"> {arriving ? `${name} ${t.to} ${placeName(from, locale)}` : `${t.to} ${name}`}</span></Link>
          </li>
        );
      })}
    </ul>
  );
}
