import type { Locale } from "./places";
import type { PhotoId } from "./photos";

export type Kind = "city" | "route" | "airport" | "tour" | "guide" | "more";
export const kindOrder: Kind[] = ["city", "route", "airport", "tour", "guide", "more"];

const en = {
  // search
  search: "Search", whereTo: "Where to?", hint: "City, airport, route or tour", all: "All", close: "Close", clear: "Clear",
  kinds: { city: "Cities", route: "Routes", airport: "Airports", tour: "Tours", guide: "Guides", more: "Cars and services" } as Record<Kind, string>,
  one: { city: "City", route: "Route", airport: "Airport", tour: "Tour plan", guide: "City guide", more: "Service" } as Record<Kind, string>,
  popular: "Popular", found: (n: number) => (n === 1 ? "1 result" : `${n} results`), nothing: "No page with that name.", plan: "Plan a drive between any two cities", failed: "Search did not load. Please check your connection.",
  // save and share
  save: "Save", saved: "Saved", saveIt: (x: string) => `Save ${x}`, unsaveIt: (x: string) => `Remove ${x} from saved`, share: "Share", copied: "Link copied",
  savedTitle: "Saved places and routes", savedText: "Your saved cities, routes and tour plans, kept on this device.", savedH: "Your saved places",
  savedIntro: "Press the heart on any city, route or tour, and it waits for you here. The list stays on this device, and no account is needed.",
  empty: "Nothing saved yet", emptyText: "Search for a city, or press the heart on one of these.", remove: "Remove", clearAll: "Remove all", shareList: "Share this list",
  sharedH: "A list shared with you", sharedText: "Save it to keep it on this device.", saveAll: "Save all", mine: "See my own list",
  multi: (n: number) => `Turn these ${n} cities into one trip`, plan2: "Plan this trip", multiText: "We put them in the order you saved them. You can change the order and add nights.",
  recent: "Recently viewed", forget: "Clear",
  // page tabs
  tabs: "On this page", overview: "Overview", stops: "Stops", how: "How to get there", faq: "Questions", trips: "Where to go", photos: "Photos", sights: "Sights", dayplan: "Day plan", drives: "Drives", included: "What is included", good: "Good to know",
  // photos
  photosH: (x: string) => `Photos of ${x} and nearby`, allPhotos: (n: number) => `See all ${n} photos`, open: "Open photo", prev: "Previous photo", next: "Next photo", by: "Photo:",
  // filters
  filters: "Filter routes", distance: "Distance", border: "Border", any: "Any", near: "Up to 500 km", mid: "500 to 1,000 km", far: "Over 1,000 km", home: "Inside Saudi Arabia", cross: "Across a border", none: "No route matches both filters.",
};
export type ExploreText = typeof en;
const ar: ExploreText = {
  search: "بحث", whereTo: "إلى أين؟", hint: "مدينة أو مطار أو طريق أو برنامج", all: "الكل", close: "إغلاق", clear: "مسح",
  kinds: { city: "المدن", route: "الطرق", airport: "المطارات", tour: "البرامج", guide: "الأدلة", more: "السيارات والخدمات" },
  one: { city: "مدينة", route: "طريق", airport: "مطار", tour: "برنامج رحلة", guide: "دليل مدينة", more: "خدمة" },
  popular: "الأكثر طلبًا", found: (n) => (n === 1 ? "نتيجة واحدة" : n === 2 ? "نتيجتان" : n < 11 ? `${n} نتائج` : `${n} نتيجة`), nothing: "لا توجد صفحة بهذا الاسم.", plan: "خطط لرحلة بين أي مدينتين", failed: "لم يعمل البحث. تحقق من اتصالك.",
  save: "حفظ", saved: "محفوظ", saveIt: (x) => `حفظ ${x}`, unsaveIt: (x) => `إزالة ${x} من المحفوظات`, share: "مشاركة", copied: "نُسخ الرابط",
  savedTitle: "المدن والطرق المحفوظة", savedText: "المدن والطرق والبرامج التي حفظتها على هذا الجهاز.", savedH: "محفوظاتك",
  savedIntro: "اضغط القلب على أي مدينة أو طريق أو برنامج لتجده هنا. تبقى القائمة على هذا الجهاز، ولا تحتاج إلى حساب.",
  empty: "لم تحفظ شيئًا بعد", emptyText: "ابحث عن مدينة، أو اضغط القلب على إحدى هذه المدن.", remove: "إزالة", clearAll: "إزالة الكل", shareList: "شارك هذه القائمة",
  sharedH: "قائمة أُرسلت إليك", sharedText: "احفظها لتبقى على هذا الجهاز.", saveAll: "حفظ الكل", mine: "عرض قائمتي",
  multi: (n) => `اجمع هذه المدن (${n}) في رحلة واحدة`, plan2: "خطط لهذه الرحلة", multiText: "نرتبها كما حفظتها، ويمكنك تغيير الترتيب وإضافة الليالي.",
  recent: "شاهدتها مؤخرًا", forget: "مسح",
  tabs: "في هذه الصفحة", overview: "نظرة عامة", stops: "التوقفات", how: "كيف تصل", faq: "الأسئلة", trips: "إلى أين تذهب", photos: "الصور", sights: "المعالم", dayplan: "البرنامج اليومي", drives: "الطرق", included: "ما يشمله السعر", good: "معلومات مفيدة",
  photosH: (x) => `صور ${x} وما حولها`, allPhotos: (n) => `عرض كل الصور (${n})`, open: "فتح الصورة", prev: "الصورة السابقة", next: "الصورة التالية", by: "تصوير:",
  filters: "تصفية الطرق", distance: "المسافة", border: "المنفذ", any: "الكل", near: "حتى 500 كم", mid: "من 500 إلى 1,000 كم", far: "أكثر من 1,000 كم", home: "داخل السعودية", cross: "عبر الحدود", none: "لا يوجد طريق يطابق الاختيارين.",
};
export const explore: Record<Locale, ExploreText> = { en, ar };

/** Pictures of a city and of what lies near it, best first. A gallery needs three. */
export const placePhotos: Record<string, PhotoId[]> = {
  makkah: ["makkah", "taif", "badr"], madinah: ["madinah", "madinah-umbrellas", "badr", "khaybar", "hejaz-station"], jeddah: ["jeddah", "balad", "jeddah-airport", "jeddah-hall"],
  riyadh: ["riyadh", "riyadh-night", "ushaiger", "riyadh-airport"], dammam: ["dammam", "khobar", "causeway", "dammam-airport"], khobar: ["khobar", "causeway", "dammam", "causeway-road"], alahsa: ["alahsa", "qarah", "khobar"],
  taif: ["taif", "wahbah", "highway"], abha: ["abha", "rijal", "theeain"], tabuk: ["hejaz-station", "tayma", "petra"], hail: ["hail", "jubbah", "dates"], qassim: ["qassim", "dates", "ushaiger"], yanbu: ["yanbu", "badr", "madinah"], jazan: ["jazan", "rijal", "abha"],
  alula: ["alula", "hejaz-station", "khaybar", "tayma"], manama: ["bahrain", "causeway", "causeway-road"], dubai: ["dubai", "dubai-night", "zayed", "abudhabi"], abudhabi: ["abudhabi", "zayed", "dubai"], amman: ["amman", "petra", "tayma"],
};
