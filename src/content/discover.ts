import type { Locale } from "./places";

/** Words for the short booking box, service cards, related pages, more cities and the tour filter. */
const en = {
  way: "Direction", swap: "Swap direction", quick: "Date, time and people",
  details: "View details", quote: "Request a quote", fits: (n: number) => `Up to ${n} people in one vehicle`,
  related: "Goes well with this trip", moreCities: "More cities", cities: "Cities on this trip",
  length: "Length", from: "Starts in", border: "Border", any: "Any", oneDay: "One day", short: "2 to 4 days", long: "5 days or more", home: "Inside Saudi Arabia", cross: "Across a border", filter: "Filter tour plans",
  found: (n: number) => (n === 1 ? "1 tour plan" : `${n} tour plans`), none: "No plan matches. Choose fewer filters, or build your own trip.", own: "Plan several cities",
};
export type DiscoverText = typeof en;
const ar: DiscoverText = {
  way: "الاتجاه", swap: "عكس الاتجاه", quick: "التاريخ والوقت وعدد الركاب",
  details: "عرض التفاصيل", quote: "اطلب عرض سعر", fits: (n) => (n < 11 ? `حتى ${n} أشخاص في سيارة واحدة` : `حتى ${n} شخصًا في سيارة واحدة`),
  related: "صفحات تناسب هذه الرحلة", moreCities: "مدن أخرى", cities: "مدن هذه الرحلة",
  length: "المدة", from: "تبدأ من", border: "الحدود", any: "الكل", oneDay: "يوم واحد", short: "من يومين إلى 4 أيام", long: "5 أيام أو أكثر", home: "داخل السعودية", cross: "تعبر الحدود", filter: "تصفية البرامج",
  found: (n) => (n === 1 ? "برنامج واحد" : n === 2 ? "برنامجان" : `${n} برامج`), none: "لا يوجد برنامج مطابق. قلل خيارات التصفية أو صمم رحلتك بنفسك.", own: "خطط لعدة مدن",
};
export const discover: Record<Locale, DiscoverText> = { en, ar };
