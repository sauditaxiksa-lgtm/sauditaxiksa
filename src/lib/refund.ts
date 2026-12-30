import type { Booking } from "./bookings";

/** Customers who cancel get a full refund until this many days before the first pickup, and nothing after that. The policy pages state the same number. */
export const REFUND_DAYS = 7;

/** The refund rule for this booking, worked out from its pickup time. Shown before the customer accepts a price. */
export function refundNote(b: Booking) {
  const ar = b.locale === "ar", d = new Date(`${b.date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - REFUND_DAYS);
  const last = d.toISOString().slice(0, 10);
  const open = Date.now() <= Date.parse(`${last}T${b.time}:00+03:00`);
  if (open) return ar
    ? `يمكنك الإلغاء واسترداد كامل المبلغ حتى ${last} الساعة ${b.time}. وبعد ذلك لا يوجد استرداد إذا ألغيت.`
    : `You can cancel for a full refund until ${last}, ${b.time}. After that there is no refund if you cancel.`;
  return ar
    ? `تبدأ هذه الرحلة خلال أقل من ${REFUND_DAYS} أيام، ولذلك لا يوجد استرداد إذا ألغيت بعد قبول السعر.`
    : `This trip starts in less than ${REFUND_DAYS} days, so there is no refund if you cancel after accepting.`;
}
