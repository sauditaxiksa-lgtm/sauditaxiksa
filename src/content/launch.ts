/**
 * Until the company and its transport licence are in place the site only collects requests:
 * a notice shows on every page, no price can be sent or accepted, and no trip can be confirmed.
 * To open for bookings set NEXT_PUBLIC_SERVICE_OPEN=yes in .env.production and publish again.
 */
export const serviceOpen = process.env.NEXT_PUBLIC_SERVICE_OPEN === "yes";
/** The first text once the service is open, the second until then. */
export const pick = <T,>(open: T, before: T) => (serviceOpen ? open : before);

export const notice = {
  en: { bar: "We are not running trips yet. Send your request and we will contact you when our service opens. No payment is taken.", next: "We are not running trips yet. We have saved your request and will contact you when our service opens. Nothing is booked and there is nothing to pay." },
  ar: { bar: "لم نبدأ تشغيل الرحلات بعد. أرسل طلبك وسنتواصل معك عند بدء الخدمة. لا نستلم أي مبالغ.", next: "لم نبدأ تشغيل الرحلات بعد. حفظنا طلبك وسنتواصل معك عند بدء الخدمة. لا يوجد حجز ولا أي مبلغ مطلوب." },
};
