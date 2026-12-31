import Link from "next/link";
import { notFound } from "next/navigation";
import { ManageTrip } from "@/components/ManageTrip";
import { DraftSent } from "@/components/Resume";
import { TripChecklist } from "@/components/TripChecklist";
import { ReviewBox } from "@/components/ReviewBox";
import { Facts, TripFacts } from "@/components/TripFacts";
import { tripDict } from "@/content/trip-dict";
import { acceptQuote } from "@/lib/actions";
import { serviceOpen } from "@/content/launch";
import { todayInRiyadh } from "@/lib/booking-schema";
import { getBookingByToken } from "@/lib/bookings";
import { href } from "@/lib/links";
import { money, routeLabel } from "@/lib/messages";
import { checklist } from "@/lib/checklist";
import { refundNote } from "@/lib/refund";
import { getReviewFor } from "@/lib/reviews";
import { site, waLink } from "@/lib/site";

export default async function Page({ params, searchParams }: PageProps<"/trip/[token]">) {
  const b = await getBookingByToken((await params).token);
  if (!b) notFound();
  const t = tripDict[b.locale], review = b.status === "completed" ? await getReviewFor(b.id) : null, q = await searchParams, invalid = q.review === "invalid";
  const expired = b.status === "quoted" && b.quote_valid_until < todayInRiyadh();
  const showDriver = b.status === "assigned" || b.status === "completed";
  return (
    <div className="wrap grid items-start gap-12 py-12 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="text-soft">{t.ref} <bdi dir="ltr" className="font-medium text-ink">{b.ref}</bdi></p>
        <h1 className="mt-2 text-4xl text-brand">{t.head[b.status]}</h1>
        <p className="mt-4 max-w-[56ch] text-lg">{expired ? t.expired : t.text[b.status]}</p>

        {b.quote_amount != null && b.status !== "cancelled" && (
          <section className="mt-8 rounded-xl bg-mist p-6">
            <p className="text-soft">{t.price}</p>
            <p className="mt-1 text-4xl font-medium text-brand"><bdi dir="ltr">{money(b.quote_amount, b.quote_currency)}</bdi></p>
            {b.quote_includes && <><h2 className="mt-5 text-lg">{t.includes}</h2><p className="mt-1 whitespace-pre-line">{b.quote_includes}</p></>}
            {serviceOpen && b.status === "quoted" && !expired && (
              <form action={acceptQuote} className="mt-6">
                <input type="hidden" name="token" value={b.token} />
                <input type="hidden" name="quotedAt" value={b.quoted_at} />
                <p className="mb-4 font-medium">{refundNote(b)}</p>
                <button className="btn btn-blue w-full text-lg sm:w-auto">{t.accept}</button>
                <p className="mt-3 text-sm text-soft">{t.validUntil} <bdi dir="ltr">{b.quote_valid_until}</bdi>. {t.acceptNote} <Link className="link" href={href(b.locale, "/terms")}>{b.locale === "ar" ? "الشروط" : "Terms"}</Link>, <Link className="link" href={href(b.locale, "/cancellation-policy")}>{b.locale === "ar" ? "الإلغاء" : "cancellation"}</Link>, <Link className="link" href={href(b.locale, "/refund-policy")}>{b.locale === "ar" ? "الاسترداد" : "refunds"}</Link></p>
              </form>
            )}
            <Link href={`/trip/${b.token}/document/`} className="link mt-5 inline-block">{b.amount_paid > 0 ? t.receiptDoc : t.quoteDoc}</Link>
          </section>
        )}
        {showDriver && <section className="mt-8"><Facts items={[[t.driver, b.driver_name], [t.phone, b.driver_phone, true], [t.vehicle, b.vehicle_model], [t.plate, b.plate, true]]} /></section>}
        {b.status === "completed" && <ReviewBox b={b} review={review} invalid={invalid} />}
        {!["completed", "cancelled"].includes(b.status) && <TripChecklist id={b.ref} items={checklist(b)} locale={b.locale} />}
        <DraftSent />
        <ManageTrip b={b} result={typeof q.manage === "string" ? q.manage : undefined} />
        {site.whatsapp && <a className="btn btn-line mt-8" href={waLink(`${b.ref}: `)}>{t.wa}</a>}
      </div>
      <section>
        <h2 className="text-2xl">{t.request}</h2>
        <p className="mb-4 mt-2 text-lg font-medium text-brand">{routeLabel(b, b.locale)}</p>
        <TripFacts b={b} />
        <p className="mt-4 text-sm text-soft">{t.partnerNote}</p>
      </section>
    </div>
  );
}
