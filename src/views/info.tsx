import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Faqs, Prose } from "@/components/ui";
import { pages, paths } from "@/content/pages";
import { photos, type PhotoId } from "@/content/photos";
import type { Locale } from "@/content/places";
import { ui } from "@/content/ui";
import { href } from "@/lib/links";
import { phoneText, site, telLink, waLink } from "@/lib/site";
import { dicts } from "@/content/dict";
import { End, Head } from "./lists";

type P = { locale: Locale };
export const AboutView = ({ locale }: P) => (
  <><Head locale={locale} page="about" photo="highway" /><div className="wrap py-16"><Prose locale={locale} photo="van" sections={pages[locale].about.sections!} /></div><End locale={locale} page="about" /></>
);
export function SafetyView({ locale }: P) {
  const p = pages[locale].safety;
  return <><Head locale={locale} page="safety" photo="highway" /><div className="wrap grid gap-16 py-16"><Prose locale={locale} photo="suv-interior" sections={p.sections!} /><Faqs title={p.faqTitle!} items={p.faqs!} /></div><End locale={locale} page="safety" /></>;
}
export const AccessibilityView = ({ locale }: P) => (
  <><Head locale={locale} page="accessibility" /><div className="wrap py-16"><Prose sections={pages[locale].accessibility.sections!} /><p className="mt-12 text-sm text-soft">{ui[locale].updated} {ui[locale].updatedOn}</p></div></>
);
export function FaqView({ locale }: P) {
  const p = pages[locale].faq;
  return <><Head locale={locale} page="faq" photo="jeddah-hall" /><div className="wrap py-16"><Faqs title={p.faqTitle!} items={p.faqs!} /></div><End locale={locale} page="faq" /></>;
}
const legal = ["terms", "cancellation", "refund", "privacy"] as const;
function LegalView({ locale, page }: P & { page: (typeof legal)[number] }) {
  const t = ui[locale];
  return <><Head locale={locale} page={page} /><div className="wrap py-16"><Prose sections={pages[locale][page].sections!} />
    <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2">{legal.filter((k) => k !== page).map((k) => <li key={k}><Link className="link" href={href(locale, paths[k])}>{pages[locale][k].h1}</Link></li>)}</ul>
    <p className="mt-6 text-sm text-soft">{t.updated} {t.updatedOn}</p></div></>;
}
export const TermsView = ({ locale }: P) => <LegalView locale={locale} page="terms" />;
export const PrivacyView = ({ locale }: P) => <LegalView locale={locale} page="privacy" />;
export const CancellationView = ({ locale }: P) => <LegalView locale={locale} page="cancellation" />;
export const RefundView = ({ locale }: P) => <LegalView locale={locale} page="refund" />;

export function ContactView({ locale }: P) {
  const t = ui[locale];
  return (
    <>
      <Head locale={locale} page="contact" photo="riyadh-night" />
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2">
        <section><h2 className="text-2xl">{t.newTrip}</h2><p className="my-3 text-soft">{t.newTripText}</p><Link href={href(locale, "/book")} className="btn btn-blue">{t.openForm}</Link>
          {site.whatsapp && <div className="mt-3 flex flex-wrap gap-3"><a className="btn btn-line" href={waLink(dicts[locale].waText)}>{dicts[locale].wa}</a><a className="btn btn-line" href={telLink}><span>{dicts[locale].call} <span dir="ltr">{phoneText}</span></span></a></div>}</section>
        <section><h2 className="text-2xl">{t.oldTrip}</h2><p className="my-3 text-soft">{t.oldTripText}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={href(locale, "/my-booking")} className="btn btn-blue">{pages[locale].myBooking.crumb}</Link>
            {site.whatsapp && <a className="btn btn-line" href={waLink(t.refText)}>WhatsApp</a>}
            {site.email && <a className="btn btn-line" href={`mailto:${site.email}`}>{site.email}</a>}
          </div></section>
      </div>
    </>
  );
}
export function PhotosView({ locale }: P) {
  return (
    <>
      <Head locale={locale} page="photos" />
      <ul className="wrap grid gap-x-8 gap-y-6 py-16 sm:grid-cols-2">
        {(Object.keys(photos) as PhotoId[]).map((id) => {
          const p = photos[id];
          return (
            <li key={id} className="flex gap-4 border-b border-line pb-6">
              <Photo id={id} locale={locale} sizes="7rem" className="h-20 w-28 shrink-0 rounded-lg" />
              <div className="min-w-0 text-[.95rem]">
                <a className="link break-words" href={p.page}><bdi>{p.title}</bdi></a>
                <p className="mt-1 text-soft"><bdi>{p.by}</bdi>{ui[locale].comma}<bdi dir="ltr">{p.licenceUrl ? <a className="link" href={p.licenceUrl} rel="license">{p.licence}</a> : p.licence}</bdi></p>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
