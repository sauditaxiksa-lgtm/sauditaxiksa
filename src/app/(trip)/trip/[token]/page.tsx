import Link from "next/link";
import { notFound } from "next/navigation";
import { Messages } from "@/components/Messages";
import { ManageTrip } from "@/components/ManageTrip";
import { ShareTrip } from "@/components/ShareTrip";
import { SplitPrice } from "@/components/SplitPrice";
import { TripMap, TripRoad } from "@/components/TripRoad";
import { DraftSent } from "@/components/Resume";
import { TripProgress } from "@/components/TripProgress";
import { TripChecklist } from "@/components/TripChecklist";
import { ReviewBox } from "@/components/ReviewBox";
import { Facts, TripFacts } from "@/components/TripFacts";
import { tripDict } from "@/content/trip-dict";
import { acceptQuote, sendMessage } from "@/lib/actions";
import { serviceOpen } from "@/content/launch";
import { todayInRiyadh } from "@/lib/booking-schema";
import { getBookingByToken } from "@/lib/bookings";
import { href } from "@/lib/links";
import { money, routeLabel } from "@/lib/messages";
import { getDrive } from "@/lib/drive";
import { checklist } from "@/lib/checklist";
import { refundNote } from "@/lib/refund";
import { getReviewFor } from "@/lib/reviews";
import { customerEmailReady } from "@/lib/notify";
import { getMessages } from "@/lib/trip-messages";
import { getShareCode } from "@/lib/trip-share";
import { site, waLink } from "@/lib/site";

export default async function Page({ params, searchParams }: PageProps<"/trip/[token]">) {
  const b = await getBookingByToken((await params).token);
  if (!b) notFound();
  const t = tripDict[b.locale], review = b.status === "completed" ? await getReviewFor(b.id) : null, q = await searchParams, invalid = q.review === "invalid";
  const expired = b.status === "quoted" && b.quote_valid_until < todayInRiyadh();
  const showDriver = b.status === "assigned" || b.status === "completed";
  const open = !["completed", "cancelled"].includes(b.status), code = open ? await getShareCode(b.id) : null;
  const progress = b.status === "assigned" ? await getDrive(b.id) : null;
  const chat = await getMessages(b.id), said = q.message === "sent" || q.message === "invalid" || q.message === "limited" ? q.message : null;
  return (
    <div className="wrap grid items-start gap-12 py-12 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="text-soft">{t.ref} <bdi dir="ltr" className="font-medium text-ink">{b.ref}</bdi></p>
        <h1 className="mt-2 text-4xl text-brand">{t.head[b.status]}</h1>
        <p className="mt-4 max-w-[56ch] text-lg">{expired ? t.expired : t.text[b.status]}</p>

        {b.status === "assigned" && <TripProgress d={progress} locale={b.locale} />}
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
            {open && b.passengers > 1 && <SplitPrice amount={b.quote_amount} currency={b.quote_currency} people={b.passengers} locale={b.locale} />}
          </section>
        )}
        {showDriver && <section className="mt-8"><Facts items={[[t.driver, b.driver_name], [t.phone, b.driver_phone, true], [t.vehicle, b.vehicle_model], [t.plate, b.plate, true]]} /></section>}
        {b.meeting_place && ["confirmed", "assigned"].includes(b.status) && <section className="mt-8 rounded-xl border-2 border-brand p-6"><h2 className="text-xl">{t.meet.h}</h2><p dir="auto" className="mt-2 text-lg">{b.meeting_place}</p>{b.meeting_map && <a className="btn btn-line mt-4" href={b.meeting_map} target="_blank" rel="noopener noreferrer">{t.meet.map}</a>}</section>}
        {b.status === "completed" && <ReviewBox b={b} review={review} invalid={invalid} />}
        {open && <ShareTrip b={b} code={code} stopped={q.share === "off"} />}
        {open && <TripChecklist id={b.ref} items={checklist(b)} locale={b.locale} />}
        <DraftSent />
        <ManageTrip b={b} result={typeof q.manage === "string" ? q.manage : undefined} />
        <section id="messages" className="mt-10 scroll-mt-24">
          <h2 className="text-2xl">{t.chat.h}</h2>
          <div className="mt-4">{chat.length ? <Messages list={chat} mine="customer" names={{ customer: t.chat.you, office: t.chat.us }} locale={b.locale} /> : <p className="text-soft">{b.email && customerEmailReady() ? t.chat.emptyMail : t.chat.empty}</p>}</div>
          {said && <p role="status" className={`mt-4 font-medium ${said === "sent" ? "text-brand" : "text-alert"}`}>{t.chat[said]}</p>}
          <form action={sendMessage} className="mt-5 grid gap-3">
            <input type="hidden" name="token" value={b.token} />
            <div><label className="label" htmlFor="c-text">{t.chat.label}</label><textarea id="c-text" name="text" required minLength={2} maxLength={1000} rows={3} dir="auto" className="field" /></div>
            <button className="btn btn-blue justify-self-start">{t.chat.send}</button>
          </form>
        </section>
        {site.whatsapp && <a className="btn btn-line mt-8" href={waLink(`${b.ref}: `)}>{t.wa}</a>}
      </div>
      <section>
        <h2 className="text-2xl">{t.request}</h2>
        <p className="mb-4 mt-2 text-lg font-medium text-brand">{routeLabel(b, b.locale)}</p>
        <TripFacts b={b} />
        <p className="mt-4 text-sm text-soft">{t.partnerNote}</p>
        {open && <><TripMap b={b} /><TripRoad b={b} /></>}
      </section>
    </div>
  );
}
