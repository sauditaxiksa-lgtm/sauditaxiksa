import Link from "next/link";
import { CompareCars } from "@/components/CompareCars";
import { Faqs } from "@/components/ui";
import { content } from "@/content";
import { helperText } from "@/content/helpers";
import { pages } from "@/content/pages";
import type { Locale } from "@/content/places";
import { vehiclePath } from "@/content/vehicle-pages";
import { href } from "@/lib/links";
import { End, Head } from "./lists";

export function CompareView({ locale }: { locale: Locale }) {
  const p = pages[locale].compare, extra = Object.fromEntries(content[locale].vehiclePages.map((v) => [v.id, { path: vehiclePath(v.id), good: v.good, not: v.not }]));
  return (
    <>
      <Head locale={locale} page="compare" />
      <div className="wrap py-14"><CompareCars locale={locale} extra={extra} /><div className="mt-16"><Faqs title={p.faqTitle!} items={p.faqs!} /></div></div>
      <End locale={locale} page="compare" />
    </>
  );
}
/** Leads to the comparison from the pages about cars. */
export const CompareLink = ({ locale }: { locale: Locale }) => (
  <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl bg-mist p-6"><p className="text-lg">{helperText[locale].compareText}</p><Link href={href(locale, "/compare-vehicles")} className="btn btn-blue">{pages[locale].compare.crumb}</Link></div>
);
