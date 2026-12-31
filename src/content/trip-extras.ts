import type { Locale } from "./places";

/** Words for flexible dates, splitting the price, sharing a trip and what lies along the road. */
const en = {
  flexH: "Are your dates flexible?", flex: { "0": "Exact dates", "1": "1 day either way", "3": "3 days either way" } as Record<string, string>, flexHint: "If another day suits better, we tell you with the price.", flexFact: "Flexible by", flexDays: (n: number) => (n === 1 ? "1 day either way" : `${n} days either way`),
  splitH: "Split the price in your group", splitPeople: "People paying", splitEach: "each", splitNote: "Only to help you count. The price stays one amount for the whole vehicle.", less: "One fewer", more: "One more",
  shareH: "Let your family follow the trip", shareText: "Create a link that shows the route, time, meeting point and driver. It does not show the price, your phone number or your messages, and nothing can be changed with it.", shareMake: "Create a link", shareOn: "Anyone with this link can see the route, the addresses and the driver.", shareSend: "Send the link", shareOpen: "See what they see", shareStop: "Stop sharing", shareStopped: "The link no longer works.",
  viewTitle: "Shared trip", viewH: "The trip", viewText: "Somebody who is travelling with us shared this trip with you. You can only look at it.", soon: "The driver's name and plate number appear here once they are set.", over: "This trip is over.", off: "This trip was cancelled.", status: { new: "Requested", quoted: "Waiting for the traveller to accept the price", confirmed: "Confirmed", assigned: "Driver assigned", completed: "Completed", cancelled: "Cancelled" } as Record<string, string>, state: "Status",
  mapOf: "Map of your trip", alongH: "Along your road", alongText: "Want to stop somewhere? Write to us under Messages and we add it to the plan.", readH: "Read before you go",
};
export type TripExtras = typeof en;
const ar: TripExtras = {
  flexH: "هل مواعيدك مرنة؟", flex: { "0": "التاريخ محدد", "1": "يوم قبل أو بعد", "3": "3 أيام قبل أو بعد" }, flexHint: "إذا كان يوم آخر أنسب نخبرك به مع السعر.", flexFact: "مرونة الموعد", flexDays: (n) => (n === 1 ? "يوم قبل أو بعد" : `${n} أيام قبل أو بعد`),
  splitH: "قسّم السعر على مجموعتك", splitPeople: "عدد من سيدفع", splitEach: "لكل شخص", splitNote: "للمساعدة في الحساب فقط. يبقى السعر مبلغًا واحدًا للسيارة كاملة.", less: "أقل بواحد", more: "أكثر بواحد",
  shareH: "دع عائلتك تتابع الرحلة", shareText: "أنشئ رابطًا يعرض المسار والموعد ومكان اللقاء والسائق. لا يظهر فيه السعر ولا رقم هاتفك ولا رسائلك، ولا يمكن تغيير شيء من خلاله.", shareMake: "إنشاء رابط", shareOn: "كل من لديه هذا الرابط يمكنه رؤية المسار والعناوين والسائق.", shareSend: "إرسال الرابط", shareOpen: "شاهد ما يرونه", shareStop: "إيقاف المشاركة", shareStopped: "لم يعد الرابط يعمل.",
  viewTitle: "رحلة مشتركة معك", viewH: "الرحلة", viewText: "شاركك أحد المسافرين معنا هذه الرحلة. يمكنك مشاهدتها فقط.", soon: "يظهر اسم السائق ورقم اللوحة هنا عند تحديدهما.", over: "انتهت هذه الرحلة.", off: "أُلغيت هذه الرحلة.", status: { new: "تم الطلب", quoted: "بانتظار موافقة المسافر على السعر", confirmed: "مؤكدة", assigned: "تم تعيين السائق", completed: "انتهت", cancelled: "ملغاة" }, state: "الحالة",
  mapOf: "خريطة رحلتك", alongH: "على طريقك", alongText: "تريد التوقف في مكان؟ اكتب لنا في الرسائل ونضيفه إلى الخطة.", readH: "اقرأ قبل السفر",
};
export const tripExtras: Record<Locale, TripExtras> = { en, ar };
export const flexChoices = ["0", "1", "3"];
