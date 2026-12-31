import type { Locale } from "./places";

/** Words of the two forms: finding a trip again, and asking for company, event and group transport. */
export const enquiryKinds = ["regular", "event", "group"] as const;
export type EnquiryKind = (typeof enquiryKinds)[number];

const en = {
  // my booking
  findH: "Open your trip", ref: "Booking reference", refHint: "It starts with STK and is on every message from us.", phone: "Phone number in the booking", phoneHint: "The number you gave in the form.", open: "Open my trip", opening: "Opening…",
  notFound: "No trip matches this reference and phone number. Check both and try again.", limited: "Too many tries. Please wait 15 minutes and try again.", failed: "Something went wrong on our side. Please try again in a minute.",
  seeH: "What you can do there", see: ["See the status of your request", "Read the price and accept it", "Find the driver and car once they are assigned", "Print your quotation or receipt"],
  lostH: "No reference?", lost: "Look for our email, or write to us from the address you used in the booking.", contact: "Contact us",
  // company
  formH: "Tell us what you need", kind: "What is it for?", kinds: { regular: "Regular company trips", event: "Event or delegation", group: "One trip for a group" } as Record<EnquiryKind, string>,
  company: "Company or organisation", name: "Your name", email: "Email", phoneB: "Phone or WhatsApp", people: "Number of people", start: "First travel date", optional: "optional",
  message: "Cities, dates and anything else", messageHint: "For example: Riyadh to Dammam every Sunday, back on Thursday, four people.", consent: "I agree that these details are used to answer this request.", send: "Send request", sending: "Sending…",
  sent: "Thank you, we have your request.", sentText: "We read it and answer by email with a price or a question.", invalid: "Please fill in your company, name, a valid email and phone number, and a few words about the trips, and tick the box.",
  routesH: "Routes between business cities", single: "Only one trip?", singleLink: "Use the booking form",
};
export type CompanyText = typeof en;
const ar: CompanyText = {
  findH: "افتح رحلتك", ref: "رقم الطلب", refHint: "يبدأ بـ STK وتجده في كل رسالة منا.", phone: "رقم الهاتف في الطلب", phoneHint: "الرقم الذي كتبته في النموذج.", open: "افتح رحلتي", opening: "جارٍ الفتح…",
  notFound: "لا توجد رحلة بهذا الرقم وهذا الهاتف. تحقق منهما وحاول مرة أخرى.", limited: "محاولات كثيرة. يرجى الانتظار 15 دقيقة ثم المحاولة.", failed: "حدث خطأ لدينا. يرجى المحاولة بعد دقيقة.",
  seeH: "ما الذي تجده هناك", see: ["حالة طلبك", "السعر وإمكانية قبوله", "بيانات السائق والسيارة بعد تعيينهما", "عرض السعر أو الإيصال للطباعة"],
  lostH: "ليس لديك رقم الطلب؟", lost: "ابحث عن رسالتنا في بريدك، أو راسلنا من العنوان الذي استخدمته في الطلب.", contact: "تواصل معنا",
  formH: "أخبرنا بما تحتاج إليه", kind: "ما الغرض؟", kinds: { regular: "رحلات منتظمة للشركة", event: "فعالية أو وفد", group: "رحلة واحدة لمجموعة" },
  company: "الشركة أو الجهة", name: "اسمك", email: "البريد الإلكتروني", phoneB: "الهاتف أو واتساب", people: "عدد الأشخاص", start: "تاريخ أول رحلة", optional: "اختياري",
  message: "المدن والتواريخ وأي تفاصيل أخرى", messageHint: "مثال: من الرياض إلى الدمام كل أحد والعودة الخميس، أربعة أشخاص.", consent: "أوافق على استخدام هذه البيانات للرد على هذا الطلب.", send: "إرسال الطلب", sending: "جارٍ الإرسال…",
  sent: "شكرًا لك، وصلنا طلبك.", sentText: "نقرؤه ونجيبك بالبريد الإلكتروني بسعر أو بسؤال.", invalid: "يرجى كتابة اسم الشركة واسمك وبريد ورقم هاتف صحيحين ونبذة عن الرحلات ووضع علامة الموافقة.",
  routesH: "طرق بين مدن الأعمال", single: "رحلة واحدة فقط؟", singleLink: "استخدم نموذج الحجز",
};
export const companyText: Record<Locale, CompanyText> = { en, ar };
export const companyRoutes = ["riyadh-to-dammam", "dammam-to-bahrain", "riyadh-to-bahrain", "riyadh-to-doha", "riyadh-to-qassim", "jeddah-to-yanbu"];
