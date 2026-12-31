import type { Locale } from "./places";

/** What a quote covers and what travellers arrange themselves. Says what the quote lists, never a price. */
const en = {
  h: "What your price covers", yesH: "Written in your quote", noH: "You arrange yourself",
  yes: ["The car and driver, for your group only", "Fuel and road tolls", "Short breaks for prayer and rest"],
  wait: "How long the driver waits at pickup", landed: "How long the driver waits after you land", border: "How much border waiting is included, and whether you change cars there",
  no: ["Meals and entrance tickets", "Your hotel, if you stay overnight"], visa: "Visas, entry permits and their fees",
  refund: "Cancel at least 7 days before the trip and you get a full refund.", policy: "Cancellation policy",
};
export type CoversText = typeof en;
const ar: CoversText = {
  h: "ماذا يشمل السعر", yesH: "مكتوب في عرض السعر", noH: "ترتبه بنفسك",
  yes: ["السيارة والسائق لمجموعتك فقط", "الوقود ورسوم الطرق", "وقفات قصيرة للصلاة والراحة"],
  wait: "مدة انتظار السائق عند الانطلاق", landed: "مدة انتظار السائق بعد هبوط طائرتك", border: "مدة الانتظار المشمولة في المنفذ، وهل تتغير السيارة هناك",
  no: ["الوجبات وتذاكر الدخول", "الفندق إذا كنت ستبيت في الطريق"], visa: "التأشيرات وتصاريح الدخول ورسومها",
  refund: "ألغِ قبل الرحلة بسبعة أيام على الأقل وتسترد المبلغ كاملًا.", policy: "سياسة الإلغاء",
};
export const covers: Record<Locale, CoversText> = { en, ar };
