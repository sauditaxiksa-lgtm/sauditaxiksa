/**
 * The site is open for bookings while NEXT_PUBLIC_SERVICE_OPEN=yes in .env.production.
 * With it blank the site only collects requests: a notice shows on every page, no price can be
 * sent or accepted, and no trip can be confirmed. Publish again after changing it.
 */
export const serviceOpen = process.env.NEXT_PUBLIC_SERVICE_OPEN === "yes";
/** The first text once the service is open, the second until then. */
export const pick = <T,>(open: T, before: T) => (serviceOpen ? open : before);

export const notice = {
  en: { bar: "We are not running trips yet. Send your request and we will contact you when our service opens. No payment is taken.", next: "We are not running trips yet. We have saved your request and will contact you when our service opens. Nothing is booked and there is nothing to pay." },
  ar: { bar: "لم نبدأ تشغيل الرحلات بعد. أرسل طلبك وسنتواصل معك عند بدء الخدمة. لا نستلم أي مبالغ.", next: "لم نبدأ تشغيل الرحلات بعد. حفظنا طلبك وسنتواصل معك عند بدء الخدمة. لا يوجد حجز ولا أي مبلغ مطلوب." },
};

/** Added on 31 December 2026, when airlines had suspended some flights. Set to false when travel is back to normal. */
export const travelNoticeOn: boolean = true;
export const travelNotice = {
  en: { h: "Before you travel:", text: "Some flights to and from Saudi Arabia are suspended or changed at the moment. Check with your airline, and read your government's travel advice and the official Saudi announcements, before you book and again on the day." },
  ar: { h: "قبل السفر:", text: "بعض الرحلات الجوية من السعودية وإليها متوقفة أو تغيرت مواعيدها حاليًا. راجع شركة الطيران وإرشادات السفر من حكومتك والإعلانات الرسمية في المملكة قبل الحجز ومرة أخرى يوم السفر." },
};
