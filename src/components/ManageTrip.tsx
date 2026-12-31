import { tripDict } from "@/content/trip-dict";
import { askChange, cancelTrip } from "@/lib/actions";
import type { Booking } from "@/lib/bookings";
import { canCancel, refundNote } from "@/lib/refund";

/** What a customer can do alone: add the trip to a calendar, ask for a change, or cancel. */
export function ManageTrip({ b, result }: { b: Booking; result?: string }) {
  const t = tripDict[b.locale].manage, open = ["new", "quoted", "confirmed", "assigned"].includes(b.status), booked = b.status === "confirmed" || b.status === "assigned";
  const said = result === "changed" ? t.changed : result === "refund" ? t.cancelledRefund : result === "norefund" ? t.cancelledNone : result === "cancelled" ? t.cancelled : result === "invalid" ? t.invalid : result === "limited" ? t.limited : result === "late" ? t.late : "";
  if (!open && !said) return null;
  const row = "border-b border-line", sum = "flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-medium hover:text-brand [&::-webkit-details-marker]:hidden";
  const plus = <svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0 text-brand" aria-hidden="true"><path d="M0 8h16" stroke="currentColor" strokeWidth="2" /><path d="M8 0v16" stroke="currentColor" strokeWidth="2" className="group-open:hidden" /></svg>;
  const token = <input type="hidden" name="token" value={b.token} />;
  return (
    <section id="manage" className="mt-10 scroll-mt-24">
      {said && <p role="status" className={`mb-6 rounded-lg p-4 font-medium ${["invalid", "limited", "late"].includes(result!) ? "border border-alert text-alert" : "bg-mist text-brand"}`}>{said}</p>}
      {open && <>
        <h2 className="text-2xl">{t.h}</h2>
        <div className="mt-4 border-t border-line">
          {booked && <p className={row}><a href={`/trip/${b.token}/calendar/`} className={sum}>{t.calendar}<svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-brand" aria-hidden="true"><path d="M8 1v11M3.5 8 8 12.5 12.5 8M1 17h14" /></svg></a></p>}
          <details className={`group ${row}`}><summary className={sum}>{t.change}{plus}</summary>
            <form action={askChange} className="grid gap-4 pb-6">{token}
              <div><label className="label" htmlFor="m-text">{t.changeLabel}</label><textarea id="m-text" name="text" required minLength={5} maxLength={1000} rows={4} dir="auto" className="field" aria-describedby="m-hint" /><p id="m-hint" className="mt-1 text-sm text-soft">{t.changeHint}</p></div>
              <button className="btn btn-blue justify-self-start">{t.changeSend}</button>
            </form></details>
          {canCancel(b) && <details className={`group ${row}`}><summary className={sum}>{t.cancel}{plus}</summary>
            <form action={cancelTrip} className="grid gap-4 pb-6">{token}
              <p className="font-medium">{booked ? refundNote(b) : t.free}</p>
              <div><label className="label" htmlFor="m-reason">{t.reason} <span className="font-normal text-soft">({t.optional})</span></label><input id="m-reason" name="reason" maxLength={300} className="field" /></div>
              <label className="flex items-start gap-3"><input type="checkbox" name="sure" value="yes" required className="mt-1.5 size-4 shrink-0 accent-brand" />{t.sure}</label>
              <button className="btn btn-line justify-self-start text-alert">{t.cancelSend}</button>
            </form></details>}
        </div>
      </>}
    </section>
  );
}
