import type { Locale } from "./places";
import type { VehicleId } from "./vehicles";

/** Two facts for each card on the services page, all taken from the page behind it, and the largest vehicle that is usual for it. */
export const serviceFacts: Record<string, { largest: VehicleId; book?: string } & Record<Locale, [string, string]>> = {
  "/airport-transfers/": { largest: "coaster", book: "/book?from=jed", en: ["Pickup planned around your real landing time", "60 minutes of waiting free after landing"], ar: ["استقبال حسب وقت الهبوط الفعلي", "انتظار مجاني 60 دقيقة بعد الهبوط"] },
  "/services/umrah-transport/": { largest: "coaster", en: ["Miqat stop written into the booking", "All legs in one price"], ar: ["التوقف في الميقات مكتوب في الحجز", "كل الرحلات بسعر واحد"] },
  "/services/intercity/": { largest: "coaster", en: ["Door to door, at the time you choose", "Short breaks on the way"], ar: ["من الباب إلى الباب في الوقت الذي تختاره", "وقفات قصيرة في الطريق"] },
  "/cross-border/": { largest: "coaster", book: "/book", en: ["Border waiting written in the quote", "Guidance on border documents"], ar: ["مدة الانتظار في المنفذ مكتوبة في عرض السعر", "توضيح وثائق عبور الحدود"] },
  "/services/private-chauffeur/": { largest: "suv", en: ["You name the class of car", "The driver can wait and bring you back"], ar: ["أنت تحدد فئة السيارة", "يمكن للسائق أن ينتظرك ويعيدك"] },
  "/services/business-travel/": { largest: "coaster", en: ["One quote for the whole visit", "Quotation and receipt for your office"], ar: ["عرض سعر واحد للزيارة كاملة", "عرض سعر وإيصال لمكتبك"] },
  "/services/family-travel/": { largest: "minibus", en: ["Child seats on request", "A stop about every two hours"], ar: ["مقاعد أطفال عند الطلب", "وقفة كل ساعتين تقريبًا"] },
  "/services/group-transport/": { largest: "coaster", en: ["Several vehicles for larger groups", "Every pickup address planned"], ar: ["عدة سيارات للمجموعات الأكبر", "تخطيط لكل عناوين الانطلاق"] },
  "/services/umrah-by-road/": { largest: "coaster", en: ["Nights on the way planned with you", "The driver's nights are in the price"], ar: ["نخطط معك للمبيت في الطريق", "مبيت السائق ضمن السعر"] },
  "/services/return-and-multi-stop/": { largest: "coaster", en: ["All legs in one price", "We price waiting and a second car, and tell you the better one"], ar: ["كل الرحلات بسعر واحد", "نقارن بين انتظار السائق وإرسال سيارة ثانية ونخبرك بالأفضل"] },
  "/services/travel-agencies/": { largest: "coaster", en: ["A written price for each vehicle", "Your company name on the papers"], ar: ["سعر مكتوب لكل سيارة", "اسم شركتك على الأوراق"] },
  "/services/weddings/": { largest: "coaster", en: ["Several cars from several cities in one plan", "The way home booked together"], ar: ["عدة سيارات من عدة مدن بخطة واحدة", "العودة محجوزة مع الذهاب"] },
  "/services/events/": { largest: "coaster", en: ["Departure planned from the gate time", "The driver can wait until the end"], ar: ["وقت الانطلاق محسوب من فتح البوابات", "يمكن للسائق أن ينتظر حتى النهاية"] },
  "/services/roadshows/": { largest: "minibus", en: ["All cities in one price", "Room for samples and equipment"], ar: ["كل المدن بسعر واحد", "متسع للعينات والمعدات"] },
};
