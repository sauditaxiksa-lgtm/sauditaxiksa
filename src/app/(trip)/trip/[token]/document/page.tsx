import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/PrintButton";
import { Facts, TripFacts } from "@/components/TripFacts";
import { drive } from "@/content/drive";
import { tripDict } from "@/content/trip-dict";
import { getBookingByToken } from "@/lib/bookings";
import { money, routeLabel } from "@/lib/messages";
import { refundNote } from "@/lib/refund";
import { phoneText, site } from "@/lib/site";

/** Printable quote or receipt. The browser saves it as PDF, which also renders Arabic names correctly. */
export default async function Page({ params }: PageProps<"/trip/[token]/document">) {
  const b = await getBookingByToken((await params).token);
  if (!b || b.quote_amount == null || b.status === "cancelled") notFound();
  const t = tripDict[b.locale], receipt = b.amount_paid > 0;
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-10 print:p-0">
      <div className="no-print mb-8 flex flex-wrap items-center gap-5"><PrintButton label={t.print} /><Link className="link" href={`/trip/${b.token}`}>{t.back}</Link></div>
      <header className="flex flex-wrap justify-between gap-6 border-b-4 border-brand pb-6">
        <div>
          <p className="text-2xl font-semibold text-brand">{site.name}</p>
          {site.legalName && <p>{site.legalName}</p>}
          {site.crNumber && <p className="text-sm text-soft">CR {site.crNumber}</p>}
          {site.tgaLicence && <p className="text-sm text-soft">TGA {site.tgaLicence}</p>}
          {site.email && <p className="text-sm text-soft">{site.email}</p>}
          {phoneText && <p className="text-sm text-soft"><span dir="ltr">{phoneText}</span></p>}
        </div>
        <div className="text-end">
          <h1 className="text-2xl">{receipt ? t.receipt : t.quote}</h1>
          <p><bdi dir="ltr">{b.ref}</bdi></p>
          <p className="text-sm text-soft">{t.issued} <bdi dir="ltr">{(receipt ? b.paid_at : b.quoted_at).slice(0, 10)}</bdi></p>
        </div>
      </header>
      <h2 className="mb-3 mt-8 text-xl text-brand">{routeLabel(b, b.locale)}</h2>
      <Facts items={[[t.customer, b.name], [t.phone, b.phone, true], [drive[b.locale].companyFact, b.company_name], [drive[b.locale].refOwn, b.company_ref]]} />
      <TripFacts b={b} />
      {b.quote_includes && <><h2 className="mt-6 text-lg">{t.includes}</h2><p className="mt-1 whitespace-pre-line">{b.quote_includes}</p></>}
      <div className="mt-8 ms-auto max-w-sm">
        <Facts items={[
          [t.price, money(b.quote_amount, b.quote_currency), true],
          ...(receipt ? [[t.paid, money(b.amount_paid, b.quote_currency), true], [t.balance, money(b.quote_amount - b.amount_paid, b.quote_currency), true]] as [string, string, boolean][] : [[t.validUntil, b.quote_valid_until, true]] as [string, string, boolean][]),
        ]} />
      </div>
      {b.status === "quoted" && <p className="mt-8 text-sm">{refundNote(b)}</p>}
      <p className="mt-8 text-sm text-soft">{t.partnerNote}</p>
    </div>
  );
}
