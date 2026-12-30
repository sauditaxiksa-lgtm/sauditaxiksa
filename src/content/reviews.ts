import type { Locale } from "./places";

const en = {
  link: "Reviews", formH: "How was your trip?", formP: "Your review helps other travellers. It appears on the site with the name you write below, the route and the month.",
  rating: "Your rating", of5: (n: number) => `${n} out of 5`, body: "Your review", bodyHint: "What went well, and what could be better? Please leave out phone numbers and full names.", author: "Name to show",
  consent: "I agree that this review is published on the website.", send: "Send review", invalid: "Choose a rating, write at least 10 characters and tick the box.",
  yours: "Your review", pending: "Thank you. We read every review before it appears, only to remove spam, insults and private details.", published: "Your review is on the site. Thank you.", hidden: "Your review is not shown on the site. Write to us if you want to know why.",
  title: "Customer reviews of SaudiTaxiKSA private trips", h1: "Customer reviews", description: "Reviews written by people who travelled with SaudiTaxiKSA. Each one belongs to a completed trip, and low ratings are published too.",
  intro: "Only a customer with a completed trip can write one, through the private link to that trip.",
  emptyH: "No reviews yet", emptyP: "The first ones will appear here once customers have finished their trips and written to us. We do not fill this page with invented ones.",
  average: (n: string) => `${n} out of 5`, total: (n: number) => (n === 1 ? "1 review" : `${n} reviews`), verified: "Completed trip", reply: "Answer from SaudiTaxiKSA",
  howH: "How reviews work", how: ["After a trip is completed, the customer gets a link to write one review for it.", "We read each review before it appears. We leave out spam, insults, private details and texts that are not about the trip.", "A low rating is never a reason to leave a review out.", "We do not pay for reviews or give discounts for them."],
  book: "Plan a trip",
};
export type ReviewText = typeof en;
const ar: ReviewText = {
  link: "التقييمات", formH: "كيف كانت رحلتك؟", formP: "تقييمك يساعد المسافرين الآخرين. يظهر في الموقع بالاسم الذي تكتبه أدناه مع المسار والشهر.",
  rating: "تقييمك", of5: (n) => `${n} من 5`, body: "رأيك", bodyHint: "ما الذي أعجبك وما الذي يمكن تحسينه؟ يرجى عدم كتابة أرقام هواتف أو أسماء كاملة.", author: "الاسم الذي يظهر",
  consent: "أوافق على نشر هذا التقييم في الموقع.", send: "إرسال التقييم", invalid: "اختر التقييم واكتب 10 أحرف على الأقل وضع علامة الموافقة.",
  yours: "تقييمك", pending: "شكرًا لك. نقرأ كل تقييم قبل ظهوره، لحذف الإعلانات والإساءات والبيانات الخاصة فقط.", published: "تقييمك منشور في الموقع. شكرًا لك.", hidden: "تقييمك غير ظاهر في الموقع. راسلنا إن أردت معرفة السبب.",
  title: "تقييمات العملاء لرحلات SaudiTaxiKSA", h1: "تقييمات العملاء", description: "تقييمات كتبها من سافروا مع SaudiTaxiKSA. كل تقييم مرتبط برحلة مكتملة، وننشر التقييمات المنخفضة أيضًا.",
  intro: "لا يكتب التقييم إلا عميل أكمل رحلته، من خلال الرابط الخاص بتلك الرحلة.",
  emptyH: "لا توجد تقييمات بعد", emptyP: "ستظهر أولى التقييمات هنا بعد أن يكمل العملاء رحلاتهم ويكتبوا لنا. ولا نملأ هذه الصفحة بتقييمات مختلقة.",
  average: (n) => `${n} من 5`, total: (n) => `عدد التقييمات: ${n}`, verified: "رحلة مكتملة", reply: "رد SaudiTaxiKSA",
  howH: "كيف تعمل التقييمات", how: ["بعد اكتمال الرحلة يصل العميل رابط لكتابة تقييم واحد لها.", "نقرأ كل تقييم قبل ظهوره، ونستبعد الإعلانات والإساءات والبيانات الخاصة وما لا يتعلق بالرحلة.", "التقييم المنخفض ليس سببًا لاستبعاده أبدًا.", "لا ندفع مقابل التقييمات ولا نقدم خصومات عليها."],
  book: "خطط رحلتك",
};
export const reviewText: Record<Locale, ReviewText> = { en, ar };
