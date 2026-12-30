import type { Locale } from "./places";

const nights = (n: number) => (n === 1 ? "1 night" : `${n} nights`);
const en = {
  link: "Multi-city trip", linkText: "Going to three cities or more? Put them in order and see the whole trip.", name: "Multi-city trip",
  start: "Start", city: (n: number) => `City ${n}`, choose: "Choose a city or airport", nights, nightsLabel: "Nights", none: "No night", add: "Add a city", remove: "Remove", up: "Move up", down: "Move down", back: "Return to the start at the end",
  empty: "Choose a start and at least two cities to see the whole trip.", tryH: "Or start with one of these",
  close: "Two cities in a row are the same or too close together. We drive between cities, not inside them.",
  totalKm: "Total distance", totalHours: "Total driving", length: "Length", days: (n: number) => (n === 1 ? "1 day" : `${n} days`), borders: "Borders", drives: "The drives", mapLabel: (x: string) => `Map of the trip: ${x}`,
  long: "Long drive. Plan a night on the way.", send: "Get a price for this trip", sendNote: "One request and one price for all the drives.", many: "This group needs more than one vehicle. Send the details and we plan them together.",
  // when to leave
  leaveH: "When should I leave?", flight: "Flight departure time", arrive: "I want to arrive at", leaveBy: "Leave by", same: "the same day", before: (n: number) => (n === 1 ? "the day before" : `${n} days before`),
  partDrive: "Driving, slow estimate", partBreaks: "Breaks", partBorder: "Border, careful estimate", partMiqat: "Miqat stop", partAirport: "At the airport before the flight", partNight: "Night on the way", partSpare: "Spare time",
  time: (min: number) => { const h = Math.floor(min / 60), m = min % 60; return [h && `${h} h`, m && `${m} min`].filter(Boolean).join(" "); },
  zone: "Times are local. The UAE is one hour ahead of Saudi Arabia, and that is counted in.", leaveNote: "A careful guess, not a promise. On holidays and weekends, borders can take longer. We confirm the pickup time with you.", leaveBook: "Request with this pickup time",
  howH: (a: string, b: string) => `How to get from ${a} to ${b}`, few: "One or two people", group: "Four or more", leaveLink: "When should I leave?",
};
export type MultiText = typeof en;
const ar: MultiText = {
  link: "رحلة متعددة المدن", linkText: "تزور ثلاث مدن أو أكثر؟ رتبها وشاهد الرحلة كاملة.", name: "رحلة متعددة المدن",
  start: "الانطلاق", city: (n) => `المدينة ${n}`, choose: "اختر مدينة أو مطارًا", nights: (n) => (n === 1 ? "ليلة واحدة" : n === 2 ? "ليلتان" : n < 11 ? `${n} ليالٍ` : `${n} ليلة`), nightsLabel: "الليالي", none: "دون مبيت", add: "أضف مدينة", remove: "حذف", up: "نقل إلى أعلى", down: "نقل إلى أسفل", back: "العودة إلى نقطة الانطلاق في النهاية",
  empty: "اختر نقطة انطلاق ومدينتين على الأقل لترى الرحلة كاملة.", tryH: "أو ابدأ بإحدى هذه الرحلات",
  close: "مدينتان متتاليتان متطابقتان أو متقاربتان جدًا. رحلاتنا بين المدن وليس داخلها.",
  totalKm: "المسافة الكلية", totalHours: "مجموع القيادة", length: "المدة", days: (n) => (n === 1 ? "يوم واحد" : n === 2 ? "يومان" : n < 11 ? `${n} أيام` : `${n} يومًا`), borders: "المنافذ", drives: "الطرق", mapLabel: (x) => `خريطة الرحلة: ${x}`,
  long: "طريق طويل. خطط للمبيت في الطريق.", send: "اطلب سعر هذه الرحلة", sendNote: "طلب واحد وسعر واحد لكل الطرق.", many: "تحتاج هذه المجموعة إلى أكثر من سيارة. أرسل التفاصيل ونخطط لها معًا.",
  leaveH: "متى أنطلق؟", flight: "موعد إقلاع الطائرة", arrive: "أريد الوصول الساعة", leaveBy: "انطلق قبل", same: "في اليوم نفسه", before: (n) => (n === 1 ? "في اليوم السابق" : n === 2 ? "قبل يومين" : `قبل ${n} أيام`),
  partDrive: "القيادة بتقدير متحفظ", partBreaks: "التوقفات", partBorder: "المنفذ بتقدير حذر", partMiqat: "التوقف في الميقات", partAirport: "في المطار قبل الإقلاع", partNight: "المبيت في الطريق", partSpare: "وقت احتياطي",
  time: (min) => { const h = Math.floor(min / 60), m = min % 60; return [h && `${h} س`, m && `${m} د`].filter(Boolean).join(" "); },
  zone: "الأوقات محلية. تسبق الإمارات السعودية بساعة، وقد حُسب ذلك.", leaveNote: "تقدير حذر وليس وعدًا. قد تطول المنافذ في الإجازات وعطلات نهاية الأسبوع. ونؤكد معك وقت الانطلاق.", leaveBook: "اطلب بهذا الوقت",
  howH: (a, b) => `كيف تصل من ${a} إلى ${b}`, few: "شخص أو شخصان", group: "أربعة أشخاص أو أكثر", leaveLink: "متى أنطلق؟",
};
export const multi: Record<Locale, MultiText> = { en, ar };
