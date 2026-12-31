import { pick } from "./launch";
import type { Locale } from "./places";

/** Labels used by the page templates. Home, form and menu text is in dict.ts. */
const en = {
  home: "Home", breadcrumb: "Breadcrumb", getPrice: pick("Get a fixed price", "Send a request"), aPrice: pick("Get a price", "Request"), questions: "Questions", to: "to", and: " and ", comma: ", ",
  km: (n: string) => `about ${n} km`, noBorder: "No border", borderLink: "Border crossing",
  distance: "Distance", driving: "Driving time", border: "Border", none: "None", direction: "Direction", bothWays: "Both ways",
  routeMap: (a: string, b: string) => `Map of the road from ${a} to ${b}`, routeFaq: "Questions about this route", pick: (v: string) => `Our pick: ${v}`, aboutVehicle: "About this vehicle",
  moreFrom: "More trips from ", corridorNote: "Border rules, crossings and permits for this corridor: ", together: "Often planned together", routeCta: pick("Send your date and we reply with one price for the whole vehicle.", "Send your date and we contact you when our service opens."),
  onRequest: pick("Price on request", "Not running yet"), onRequestText: pick("Send the date and passenger count. You get one fixed price for the whole vehicle, and nothing is booked until you accept.", "Send the date and passenger count. We contact you when our service opens. Nothing is booked and nothing is charged."),
  oneWayPrice: "One-way price per vehicle", vehicle: "Vehicle", price: "Price", upTo: (n: number) => `up to ${n} people`, priceNote: "Your written quote confirms the final price for your date.", bookTrip: "Book this trip",
  locGo: (c: string) => `Where you can go from ${c}`, locGoText: "All trips also run in the opposite direction. Distances are approximate and one way.",
  landing: (a: string) => `Landing at ${a}? See `, landingLink: (c: string) => `transfers from ${c} Airport to other cities`, locFaq: (c: string) => `Questions about trips from ${c}`,
  share: { q: "Will we share the car with other people?", a: "No. The car is booked for you alone. We do not sell single seats." }, otherLoc: "Other locations", locCta: (c: string) => `Leaving from ${c}?`, locCtaText: "Tell us where to and when. You see the price before you decide.", allLoc: "All locations",
  saudi: "Saudi Arabia", abroad: "Gulf states and Jordan", inside: "Inside Saudi Arabia",
  passengers: "Passengers", largeBags: "Large bags", max: (n: number) => `up to ${n}`, example: "Example", booking: "Booking", whole: "Whole vehicle, private", good: "A good choice for", not: "Better not for",
  photoNote: "The photo shows an example. The model and plate number are confirmed before pickup.", suits: "Trips it suits", compare: "Compare with", seatsBags: (s: number, b: number) => `${s} seats, ${b} bags`,
  sizeCta: ["Is this the right size?", "Tell us how many people and bags. We say so if another class fits better."], seatsLine: (s: number, b: number, best: string) => `${s} passengers, ${b} large bags. ${best}.`, details: "Details", detailsOf: (v: string) => ` of ${v}`, priceFor: (v: string) => ` for ${v}`,
  decide: "Send the details now and decide when you see the price.",
  chooseCorridor: "Choose a corridor", mapOf: (n: string) => `Map: ${n}`, common: "Common questions", whereCross: "Where you cross", outbound: "Outbound trip", opposite: "Opposite direction", onCorridor: "Routes on this corridor", corridorCta: "Availability is subject to permits on your date.",
  saAirports: "The four main airports", allAirports: "All Saudi airports", regionH: "The other 24 Saudi airports", regions: { west: "West and Red Sea coast", north: "North", centre: "Centre and east", south: "South" }, regionText: "Some of these have only a few flights a day. Check the airline's timetable before you book the car.", otherAirports: "Airports in neighbouring countries", otherAirportsText: "Start or finish a cross-border trip at any of these. Rides inside those cities are not available.",
  airH1: (c: string) => `Private taxi from ${c} Airport to other cities`, airFrom: (code: string) => `From ${code} to other cities`, airText: (c: string) => `We drive on to another city or country. Rides within ${c} are not available. Distances are approximate and one way.`, airFaq: (c: string) => `${c} Airport questions`, airport: (c: string) => `${c} Airport`, airCta: "Add your flight number and we plan around it.",
  updated: "Last updated", updatedOn: "31 December 2026",
  newTrip: "New trip", newTripText: "Route, date, passengers and bags. It takes about two minutes.", openForm: "Open the booking form", oldTrip: "Existing trip", oldTripText: "Open it with your reference, which starts with STK, and your phone number. Or write to us with the reference.", refText: "Hello, my reference is STK-",
};
export type Ui = Omit<typeof en, "km"> & { km: (n: string) => string };

const ar: Ui = {
  home: "الرئيسية", breadcrumb: "مسار التنقل", getPrice: pick("احصل على سعر ثابت", "أرسل طلبك"), aPrice: pick("اطلب السعر", "أرسل طلبًا"), questions: "أسئلة شائعة", to: "إلى", and: " و", comma: "، ",
  km: (n) => `نحو ${n} كم`, noBorder: "دون حدود", borderLink: "عبور حدودي",
  distance: "المسافة", driving: "مدة القيادة", border: "المنفذ", none: "لا يوجد", direction: "الاتجاه", bothWays: "ذهابًا وعودة",
  routeMap: (a, b) => `خريطة الطريق من ${a} إلى ${b}`, routeFaq: "أسئلة عن هذا المسار", pick: (v) => `اختيارنا: ${v}`, aboutVehicle: "عن هذه السيارة",
  moreFrom: "رحلات أخرى من ", corridorNote: "قواعد الحدود والمنافذ والتصاريح لهذا المسار: ", together: "كثيرًا ما تُحجز معًا", routeCta: pick("أرسل تاريخك ونرد عليك بسعر واحد للسيارة كاملة.", "أرسل تاريخك وسنتواصل معك عند بدء الخدمة."),
  onRequest: pick("السعر عند الطلب", "لم تبدأ الخدمة بعد"), onRequestText: pick("أرسل التاريخ وعدد الركاب. يصلك سعر ثابت واحد للسيارة كاملة، ولا يوجد حجز قبل موافقتك.", "أرسل التاريخ وعدد الركاب وسنتواصل معك عند بدء الخدمة. لا يوجد حجز ولا أي مبلغ."),
  oneWayPrice: "سعر الذهاب للسيارة", vehicle: "السيارة", price: "السعر", upTo: (n) => `حتى ${n} ركاب`, priceNote: "يؤكد عرض السعر المكتوب السعر النهائي لتاريخك.", bookTrip: "احجز هذه الرحلة",
  locGo: (c) => `إلى أين يمكنك السفر من ${c}`, locGoText: "جميع الرحلات متاحة في الاتجاه المعاكس أيضًا. المسافات تقريبية وفي اتجاه واحد.",
  landing: (a) => `هل ستهبط في ${a}؟ راجع `, landingLink: (c) => `الرحلات من مطار ${c} إلى المدن الأخرى`, locFaq: (c) => `أسئلة عن الرحلات من ${c}`,
  share: { q: "هل يشاركنا السيارة أشخاص آخرون؟", a: "لا. السيارة محجوزة لك وحدك، ولا نبيع مقاعد منفردة." }, otherLoc: "مدن أخرى", locCta: (c) => `هل تنطلق من ${c}؟`, locCtaText: "أخبرنا بالوجهة والموعد، وترى السعر قبل أن تقرر.", allLoc: "كل المدن",
  saudi: "السعودية", abroad: "دول الخليج والأردن", inside: "داخل السعودية",
  passengers: "الركاب", largeBags: "الحقائب الكبيرة", max: (n) => `حتى ${n}`, example: "مثال", booking: "الحجز", whole: "السيارة كاملة وخاصة", good: "مناسبة لـ", not: "الأفضل تجنبها لـ",
  photoNote: "الصورة مثال. نؤكد الطراز ورقم اللوحة قبل موعد الانطلاق.", suits: "رحلات تناسبها", compare: "قارن مع", seatsBags: (s, b) => `المقاعد: ${s}، الحقائب: ${b}`,
  sizeCta: ["هل هذا الحجم مناسب؟", "أخبرنا بعدد الركاب والحقائب، ونقول لك إن كانت فئة أخرى أنسب."], seatsLine: (s, b, best) => `الركاب: ${s}، الحقائب الكبيرة: ${b}. ${best}.`, details: "التفاصيل", detailsOf: (v) => `: ${v}`, priceFor: (v) => `: ${v}`,
  decide: "أرسل التفاصيل الآن وقرر عندما ترى السعر.",
  chooseCorridor: "اختر المسار", mapOf: (n) => `خريطة: ${n}`, common: "أسئلة شائعة", whereCross: "أين تعبر", outbound: "رحلة الذهاب", opposite: "الاتجاه المعاكس", onCorridor: "رحلات على هذا المسار", corridorCta: "يعتمد التوفر على التصاريح في تاريخك.",
  saAirports: "المطارات الأربعة الرئيسية", allAirports: "كل مطارات السعودية", regionH: "بقية مطارات السعودية الـ24", regions: { west: "الغرب وساحل البحر الأحمر", north: "الشمال", centre: "الوسط والشرق", south: "الجنوب" }, regionText: "رحلات بعض هذه المطارات قليلة في اليوم. راجع جدول شركة الطيران قبل حجز السيارة.", otherAirports: "مطارات الدول المجاورة", otherAirportsText: "ابدأ رحلتك بين الدول من أي منها أو أنهها فيه. لا تتوفر رحلات داخل تلك المدن.",
  airH1: (c) => `سيارة خاصة من مطار ${c} إلى المدن الأخرى`, airFrom: (code) => `من مطار ${code} إلى المدن الأخرى`, airText: (c) => `ننقلك إلى مدينة أو دولة أخرى. لا تتوفر رحلات داخل ${c}. المسافات تقريبية وفي اتجاه واحد.`, airFaq: (c) => `أسئلة عن مطار ${c}`, airport: (c) => `مطار ${c}`, airCta: "أضف رقم رحلتك ونخطط على أساسه.",
  updated: "آخر تحديث", updatedOn: "31 ديسمبر 2026",
  newTrip: "رحلة جديدة", newTripText: "المسار والتاريخ والركاب والحقائب. يستغرق ذلك نحو دقيقتين.", openForm: "افتح نموذج الحجز", oldTrip: "رحلة قائمة", oldTripText: "افتحها برقم طلبك الذي يبدأ بـ STK ورقم هاتفك، أو راسلنا مع رقم الطلب.", refText: "مرحبًا، رقم طلبي هو STK-",
};
export const ui: Record<Locale, Ui> = { en, ar };
