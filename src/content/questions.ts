import type { Locale } from "./places";
const en = {
  link: "Ask a question", title: "Traveller questions about private trips", h1: "Traveller questions and answers", description: "Real questions from travellers about routes, borders, cars and prices in Saudi Arabia, the Gulf and Jordan, with answers from SaudiTaxiKSA.",
  intro: "Ask about a route, a border, luggage or timing. We answer here, so the next traveller finds it too.",
  listH: "Answered questions", empty: "No answered questions yet. Yours can be the first.", about: "About", answer: "Answer from SaudiTaxiKSA", more: "See all questions",
  hereH: "Questions from travellers", askHere: "Ask about this page",
  formH: "Ask your question", question: "Your question", qHint: "Please leave out phone numbers and booking details. For an existing booking, reply to our message instead.", name: "Name to show", email: "Email, if you want the answer sent to you", optional: "optional", emailHint: "Never shown on the site.",
  consent: "I agree that my question and the name above are published with the answer.", send: "Send question",
  sent: "Thank you, we have your question. It appears here once we have answered it.", invalid: "Write a question of at least 10 characters and your name, and tick the box.", limited: "That is a lot of questions in one hour. Please try again later.",
};
export type QuestionText = typeof en;
const ar: QuestionText = {
  link: "اسأل سؤالًا", title: "أسئلة المسافرين عن الرحلات الخاصة", h1: "أسئلة المسافرين وإجاباتها", description: "أسئلة حقيقية من المسافرين عن الطرق والمنافذ والسيارات والأسعار في السعودية والخليج والأردن، مع إجابات SaudiTaxiKSA.",
  intro: "اسأل عن طريق أو منفذ أو حقائب أو توقيت. نجيب هنا ليستفيد المسافر التالي أيضًا.",
  listH: "أسئلة تمت الإجابة عنها", empty: "لا توجد أسئلة مجابة بعد. قد يكون سؤالك الأول.", about: "عن", answer: "إجابة SaudiTaxiKSA", more: "كل الأسئلة",
  hereH: "أسئلة المسافرين", askHere: "اسأل عن هذه الصفحة",
  formH: "اكتب سؤالك", question: "سؤالك", qHint: "يرجى عدم كتابة أرقام الهواتف أو بيانات الحجز. وإن كان لديك حجز فأجب على رسالتنا مباشرة.", name: "الاسم الذي يظهر", email: "البريد الإلكتروني إن أردت وصول الإجابة إليك", optional: "اختياري", emailHint: "لا يظهر في الموقع أبدًا.",
  consent: "أوافق على نشر سؤالي والاسم أعلاه مع الإجابة.", send: "إرسال السؤال",
  sent: "شكرًا لك، وصلنا سؤالك. يظهر هنا بعد أن نجيب عنه.", invalid: "اكتب سؤالًا من 10 أحرف على الأقل واسمك وضع علامة الموافقة.", limited: "أسئلة كثيرة خلال ساعة واحدة. يرجى المحاولة لاحقًا.",
};
export const questionText: Record<Locale, QuestionText> = { en, ar };
