import type { Locale } from "./places";

/** Words for comparing cars, for a request that was not finished, and for the list before a trip. */
const en = {
  show: "Show", people: "People", bags: "Large bags", fits: "Fits your group", best: "Best fit", small: "Too small", none: "This group needs more than one vehicle. Send the details and we plan them together.", ask: "Send the details",
  rows: { model: "Model", seats: "People, at most", bags: "Large bags, at most", best: "Suits", good: "Good for", not: "Less suited to", note: "Worth knowing" }, row: "Compared by", details: "Details", price: "Get a price", swipe: "Swipe to see every car.", compare: "Compare all cars side by side", compareText: "Enter your people and bags, and see which cars fit.",
  resumeH: "Finish your request", resumeText: "Your cities and dates are still here.", resume: "Continue", drop: "Remove",
  listH: "Before you travel", listText: "Tick what is done. The ticks stay on this device.", done: (a: number, b: number) => `${a} of ${b} done`,
  items: {
    passport: "Passport or GCC ID for each traveller, children too, and valid for the whole trip.", enter: (c: string) => `Permission for each traveller to enter ${c}. Check the visa rules for every nationality in the group.`, border: "Keep the travel documents in the car with you, not in a suitcase.",
    address: "Send us the exact pickup and drop-off address.", flight: "Send us your flight number, so we know when you land.", seats: "Tell us the ages of the children, so that the right seats are in the car.",
    umrah: "For Umrah: check in the official Nusuk app whether you need a permit.", ihram: "For Umrah: keep your ihram clothes in a hand bag, so that you can change at the miqat.", ihramFly: "For Umrah by plane: enter ihram before landing in Jeddah, because the miqat is passed in the air.",
    plate: "On the day: compare the plate number with the one on this page before you get in.", phone: "Keep your phone on before pickup. The driver may call you.",
  },
};
export type HelperText = typeof en;
const ar: HelperText = {
  show: "عرض", people: "عدد الأشخاص", bags: "الحقائب الكبيرة", fits: "تناسب مجموعتك", best: "الأنسب", small: "أصغر من المطلوب", none: "تحتاج هذه المجموعة إلى أكثر من سيارة. أرسل التفاصيل ونخطط لها معًا.", ask: "أرسل التفاصيل",
  rows: { model: "الطراز", seats: "أقصى عدد للأشخاص", bags: "أقصى عدد للحقائب الكبيرة", best: "تناسب", good: "مناسبة لـ", not: "أقل ملاءمة لـ", note: "معلومة مفيدة" }, row: "وجه المقارنة", details: "التفاصيل", price: "اطلب السعر", swipe: "اسحب لترى كل السيارات.", compare: "قارن كل السيارات جنبًا إلى جنب", compareText: "أدخل عدد الأشخاص والحقائب لترى السيارات المناسبة.",
  resumeH: "أكمل طلبك", resumeText: "المدن والتواريخ التي اخترتها ما زالت محفوظة.", resume: "متابعة", drop: "إزالة",
  listH: "قبل السفر", listText: "ضع علامة على ما أنجزته. تبقى العلامات على هذا الجهاز.", done: (a, b) => `أُنجز ${a} من ${b}`,
  items: {
    passport: "جواز سفر أو هوية خليجية لكل مسافر، والأطفال أيضًا، سارية طوال الرحلة.", enter: (c) => `إذن دخول لكل مسافر إلى: ${c}. تحقق من شروط التأشيرة لكل جنسية في المجموعة.`, border: "احتفظ بوثائق السفر معك داخل السيارة وليس في الحقيبة الكبيرة.",
    address: "أرسل لنا عنوان الانطلاق والوصول بالتحديد.", flight: "أرسل لنا رقم رحلتك الجوية لنعرف موعد هبوطك.", seats: "أخبرنا بأعمار الأطفال لنجهز المقاعد المناسبة.",
    umrah: "للعمرة: تحقق في تطبيق نسك الرسمي هل تحتاج إلى تصريح.", ihram: "للعمرة: ضع ملابس الإحرام في حقيبة يد لتبدلها في الميقات.", ihramFly: "للعمرة بالطائرة: أحرم قبل الهبوط في جدة، لأن الميقات يُجتاز في الجو.",
    plate: "يوم الرحلة: قارن رقم اللوحة بالرقم الظاهر في هذه الصفحة قبل الركوب.", phone: "أبقِ هاتفك مفتوحًا قبل الموعد، فقد يتصل بك السائق.",
  },
};
export const helperText: Record<Locale, HelperText> = { en, ar };
