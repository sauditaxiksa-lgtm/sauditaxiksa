import type { Locale } from "./places";

/** Wishes the customer can tick. The ids are stored with the booking. */
export const wishIds = ["quiet", "cool", "breaks", "english", "arabic", "urdu"] as const;
type Wish = (typeof wishIds)[number];
/** The four moments of a drive, in order. */
export const steps = ["way", "arrived", "started", "ended"] as const;
export type Step = (typeof steps)[number];

const en = {
  wishH: "Wishes for the drive", wishHint: "We pass them on to the driver. A language depends on who is free that day, and we tell you with the price.", wish: { quiet: "Quiet drive", cool: "Cool cabin", breaks: "Extra short breaks", english: "Driver who speaks English", arabic: "Driver who speaks Arabic", urdu: "Driver who speaks Urdu" } as Record<Wish, string>, wishFact: "Wishes",
  sign: "Name for the driver's sign", signHint: "Fill this in to have the driver wait inside with your name on a sign. Some airports do not allow it, so your price says whether it is included.", signFact: "Name on the sign",
  company: "This is a business trip", companyName: "Company name", companyRef: "Your reference", companyHint: "Both are printed on the quote and the receipt. The reference can be a cost centre or an order number.", companyFact: "Company", refFact: "Their reference", refOwn: "Your reference",
  liveH: "Follow the drive", back: "Way back", step: { way: "The driver is on the way to you", arrived: "The driver has arrived", started: "The drive has started", ended: "Arrived at the destination" } as Record<Step, string>, live: "Saudi time. This page updates by itself.",
};
type Words = typeof en;
const ar: Words = {
  wishH: "رغباتك أثناء الرحلة", wishHint: "ننقلها إلى السائق. وتعتمد اللغة على السائق المتاح في ذلك اليوم، ونخبرك بذلك مع السعر.", wish: { quiet: "رحلة هادئة", cool: "سيارة باردة", breaks: "استراحات قصيرة إضافية", english: "سائق يتحدث الإنجليزية", arabic: "سائق يتحدث العربية", urdu: "سائق يتحدث الأردية" }, wishFact: "الرغبات",
  sign: "الاسم على لوحة السائق", signHint: "اكتبه إذا أردت أن ينتظرك السائق في الداخل بلوحة عليها اسمك. بعض المطارات لا تسمح بذلك، ولهذا يوضح عرض السعر إن كان مشمولًا.", signFact: "الاسم على اللوحة",
  company: "هذه رحلة عمل", companyName: "اسم الشركة", companyRef: "رقمكم المرجعي", companyHint: "يُطبع الاثنان على عرض السعر والإيصال. ويمكن أن يكون الرقم مركز تكلفة أو رقم أمر شراء.", companyFact: "الشركة", refFact: "رقمهم المرجعي", refOwn: "رقمكم المرجعي",
  liveH: "تابع الرحلة", back: "رحلة العودة", step: { way: "السائق في الطريق إليك", arrived: "وصل السائق", started: "بدأت الرحلة", ended: "تم الوصول إلى الوجهة" }, live: "بتوقيت السعودية. تتحدث هذه الصفحة تلقائيًا.",
};
export const drive: Record<Locale, Words> = { en, ar };

/** The driver's own page. Urdu as well, because many drivers read it best. */
export const driverLangs = { en: "English", ar: "العربية", ur: "اردو" } as const;
export type DriverLang = keyof typeof driverLangs;
const d = {
  h: "Your trip", pickup: "Pickup", pickup2: "Second pickup", drop: "Drop-off", when: "Date and time", back: "Way back", meet: "Where to wait", map: "Open in maps", flight: "Flight", stops: "Stops", people: "Passengers", bags: "Large bags", seats: "Child seats", notes: "Notes from the customer", wishes: "Wishes", passenger: "Passenger", call: "Call", chat: "WhatsApp", sign: "Show the name sign", close: "Close",
  tap: { way: "I am on my way", arrived: "I have arrived", started: "Passenger is in the car", ended: "We have arrived at the destination" } as Record<Step, string>, note: "The passenger sees each step at once. Do not use the phone while driving.", undo: "Undo the last step", startBack: "Start the way back", early: "The buttons work from the day before the trip.", done: "All done. Thank you.", over: "This trip is closed.", stale: "That step was already saved.", language: "Language", steps: "Steps",
};
const dar: typeof d = {
  h: "رحلتك", pickup: "الانطلاق", pickup2: "عنوان انطلاق ثانٍ", drop: "الوصول", when: "التاريخ والوقت", back: "رحلة العودة", meet: "مكان الانتظار", map: "فتح الخريطة", flight: "رقم الرحلة الجوية", stops: "التوقفات", people: "الركاب", bags: "الحقائب الكبيرة", seats: "مقاعد الأطفال", notes: "ملاحظات العميل", wishes: "الرغبات", passenger: "الراكب", call: "اتصال", chat: "واتساب", sign: "عرض لوحة الاسم", close: "إغلاق",
  tap: { way: "أنا في الطريق", arrived: "وصلت", started: "الراكب في السيارة", ended: "وصلنا إلى الوجهة" }, note: "يرى الراكب كل خطوة فورًا. لا تستخدم الهاتف أثناء القيادة.", undo: "تراجع عن آخر خطوة", startBack: "ابدأ رحلة العودة", early: "تعمل الأزرار ابتداءً من اليوم السابق للرحلة.", done: "انتهت المهمة. شكرًا لك.", over: "هذه الرحلة مغلقة.", stale: "هذه الخطوة محفوظة من قبل.", language: "اللغة", steps: "الخطوات",
};
const dur: typeof d = {
  h: "آپ کا سفر", pickup: "روانگی", pickup2: "دوسرا پتہ", drop: "منزل", when: "تاریخ اور وقت", back: "واپسی", meet: "انتظار کی جگہ", map: "نقشہ کھولیں", flight: "فلائٹ", stops: "راستے میں رکنا", people: "مسافر", bags: "بڑے بیگ", seats: "بچوں کی سیٹیں", notes: "گاہک کی ہدایات", wishes: "گاہک کی پسند", passenger: "مسافر", call: "کال کریں", chat: "واٹس ایپ", sign: "نام کا بورڈ دکھائیں", close: "بند کریں",
  tap: { way: "میں راستے میں ہوں", arrived: "میں پہنچ گیا ہوں", started: "مسافر گاڑی میں بیٹھ گیا", ended: "ہم منزل پر پہنچ گئے" }, note: "مسافر کو ہر قدم فوراً نظر آتا ہے۔ گاڑی چلاتے وقت فون استعمال نہ کریں۔", undo: "آخری قدم واپس لیں", startBack: "واپسی کا سفر شروع کریں", early: "بٹن سفر سے ایک دن پہلے کام کرنا شروع کرتے ہیں۔", done: "کام مکمل ہو گیا۔ شکریہ۔", over: "یہ سفر بند ہو چکا ہے۔", stale: "یہ قدم پہلے ہی محفوظ ہے۔", language: "زبان", steps: "مراحل",
};
export const driverWords: Record<DriverLang, typeof d> = { en: d, ar: dar, ur: dur };
export const urduWish: Record<Wish, string> = { quiet: "خاموش سفر", cool: "ٹھنڈی گاڑی", breaks: "زیادہ وقفے", english: "انگریزی بولنے والا ڈرائیور", arabic: "عربی بولنے والا ڈرائیور", urdu: "اردو بولنے والا ڈرائیور" };
export const wishList = (json: string | null) => (JSON.parse(json || "[]") as string[]).filter((x): x is Wish => (wishIds as readonly string[]).includes(x));
