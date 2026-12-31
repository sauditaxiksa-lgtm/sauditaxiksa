import { notice, pick } from "./launch";
const en = {
  ref: "Reference", request: "Your trip",
  head: {
    new: "We have your request", quoted: "Your fixed price is ready", confirmed: "Your trip is confirmed", assigned: "Your driver is assigned", completed: "Trip completed", cancelled: "This request is cancelled",
  } as Record<string, string>,
  text: {
    new: pick("We are checking availability. The price will appear on this page, so keep the link.", notice.en.next),
    quoted: "Read what is included, then accept if it suits you. If not, simply let it expire.",
    confirmed: "We are assigning the driver. The name, phone and plate number will appear here before pickup.",
    assigned: "Please check the plate number before you get in.",
    completed: "Thank you for travelling. Your receipt is below.",
    cancelled: "If this is a mistake, contact us with the reference above.",
  } as Record<string, string>,
  expired: "This price has expired. Contact us with your reference and we will check it again.",
  price: "Fixed price for the whole vehicle", validUntil: "Valid until", includes: "Included", accept: "Accept this price", acceptNote: "By accepting you agree to the terms, including the cancellation and refund policies.",
  driver: "Driver", phone: "Phone", vehicle: "Vehicle", plate: "Plate", date: "Pickup", plan: "Trip plan", stops: "Stops on the way", returnTrip: "Return", pickup: "Pickup address", pickup2: "Second pickup", dropoff: "Drop-off address", people: "Passengers", bags: "Large bags", childSeats: "Child seats", flight: "Flight",
  quoteDoc: "View or save quote", receiptDoc: "View or save receipt", quote: "Quotation", receipt: "Receipt", customer: "Customer", issued: "Issued", paid: "Paid", balance: "Balance due", print: "Print or save as PDF", back: "Back to your trip",
  traveller: "Traveller", travellerPhone: "Traveller's phone",
  manage: {
    h: "Manage your booking", calendar: "Add the trip to your calendar", change: "Ask for a change", changeLabel: "What should change?", changeHint: "Date, time, address, people or bags. Nothing changes until we confirm it, and the price can change with it.", changeSend: "Send the change", changed: "We have your message. We answer you before anything changes.",
    cancel: "Cancel this trip", free: "Nothing is booked yet, so cancelling costs nothing.", reason: "Reason", optional: "optional", sure: "Yes, cancel the whole trip.", cancelSend: "Cancel my trip",
    cancelled: "Your trip is cancelled. There is nothing to pay.", cancelledRefund: "Your trip is cancelled. You get back everything you paid, and we write to you about it.", cancelledNone: "Your trip is cancelled. It was less than 7 days before the trip, so there is no refund.",
    invalid: "Please fill in the field and tick the box, then try again.", limited: "You sent several messages already. Please wait an hour, or write to us.", late: "The pickup time has passed, so this trip can no longer be cancelled here. Please contact us.",
  },
  meet: { h: "Where to meet the driver", map: "Open in maps" },
  chat: { h: "Messages", change: "Change request", empty: "Ask us anything about this trip. The answer appears here.", emptyMail: "Ask us anything about this trip. The answer appears here, and we email you.", label: "Your message", send: "Send message", you: "You", us: "SaudiTaxiKSA", sent: "Your message is sent. The answer appears here.", invalid: "Write between 2 and 1,000 characters, then send it again.", limited: "You sent several messages already. Please wait an hour." },
  partnerNote: "Private trips only: one vehicle for one group.", wa: "Ask about this trip on WhatsApp",
};
const ar: typeof en = {
  ref: "رقم الطلب", request: "رحلتك",
  head: { new: "استلمنا طلبك", quoted: "السعر الثابت جاهز", confirmed: "تم تأكيد رحلتك", assigned: "تم تعيين السائق", completed: "انتهت الرحلة", cancelled: "تم إلغاء الطلب" },
  text: {
    new: pick("نراجع التوفر. سيظهر السعر في هذه الصفحة، فاحتفظ بالرابط.", notice.ar.next),
    quoted: "راجع ما يشمله السعر ثم وافق إذا كان مناسبًا. وإن لم يناسبك فاتركه حتى تنتهي صلاحيته.",
    confirmed: "نعمل على تعيين السائق. سيظهر الاسم والرقم ورقم اللوحة هنا قبل الموعد.",
    assigned: "يرجى التأكد من رقم اللوحة قبل الركوب.", completed: "شكرًا لسفرك معنا. الإيصال في الأسفل.", cancelled: "إذا كان هذا غير صحيح فتواصل معنا مع ذكر رقم الطلب.",
  },
  expired: "انتهت صلاحية هذا السعر. تواصل معنا مع ذكر رقم الطلب لنراجعه من جديد.",
  price: "السعر الثابت للسيارة كاملة", validUntil: "صالح حتى", includes: "يشمل", accept: "أوافق على السعر", acceptNote: "بالموافقة فإنك تقبل الشروط وسياستي الإلغاء والاسترداد.",
  driver: "السائق", phone: "الهاتف", vehicle: "السيارة", plate: "اللوحة", date: "الانطلاق", plan: "البرنامج", stops: "التوقفات", returnTrip: "العودة", pickup: "عنوان الانطلاق", pickup2: "عنوان انطلاق ثانٍ", dropoff: "عنوان الوصول", people: "الركاب", bags: "الحقائب الكبيرة", childSeats: "مقاعد الأطفال", flight: "الرحلة الجوية",
  quoteDoc: "عرض السعر أو حفظه", receiptDoc: "عرض الإيصال أو حفظه", quote: "عرض سعر", receipt: "إيصال", customer: "العميل", issued: "تاريخ الإصدار", paid: "المدفوع", balance: "المتبقي", print: "طباعة أو حفظ PDF", back: "العودة إلى رحلتك",
  traveller: "المسافر", travellerPhone: "هاتف المسافر",
  manage: {
    h: "إدارة حجزك", calendar: "أضف الرحلة إلى تقويمك", change: "اطلب تعديلًا", changeLabel: "ما الذي تريد تعديله؟", changeHint: "التاريخ أو الوقت أو العنوان أو عدد الركاب أو الحقائب. لا يتغير شيء قبل تأكيدنا، وقد يتغير السعر.", changeSend: "إرسال التعديل", changed: "وصلتنا رسالتك. نرد عليك قبل أن يتغير أي شيء.",
    cancel: "إلغاء الرحلة", free: "لم يتأكد الحجز بعد، فالإلغاء لا يكلف شيئًا.", reason: "السبب", optional: "اختياري", sure: "نعم، ألغِ الرحلة كاملة.", cancelSend: "إلغاء رحلتي",
    cancelled: "أُلغيت رحلتك، ولا يوجد ما تدفعه.", cancelledRefund: "أُلغيت رحلتك. تسترد كل ما دفعته، وسنراسلك بشأن ذلك.", cancelledNone: "أُلغيت رحلتك. بقي على موعدها أقل من 7 أيام، ولذلك لا يوجد استرداد.",
    invalid: "يرجى تعبئة الحقل ووضع العلامة ثم المحاولة مرة أخرى.", limited: "أرسلت عدة رسائل. يرجى الانتظار ساعة أو مراسلتنا.", late: "مضى موعد الانطلاق، فلا يمكن إلغاء الرحلة من هنا. يرجى التواصل معنا.",
  },
  meet: { h: "مكان لقاء السائق", map: "افتح في الخرائط" },
  chat: { h: "الرسائل", change: "طلب تعديل", empty: "اسألنا عن أي شيء يخص هذه الرحلة، وتظهر الإجابة هنا.", emptyMail: "اسألنا عن أي شيء يخص هذه الرحلة. تظهر الإجابة هنا ونرسلها إلى بريدك.", label: "رسالتك", send: "إرسال الرسالة", you: "أنت", us: "SaudiTaxiKSA", sent: "أُرسلت رسالتك. تظهر الإجابة هنا.", invalid: "اكتب من حرفين إلى 1,000 حرف ثم أرسلها مرة أخرى.", limited: "أرسلت عدة رسائل. يرجى الانتظار ساعة." },
  partnerNote: "رحلات خاصة فقط: سيارة واحدة لمجموعة واحدة.", wa: "اسأل عن هذه الرحلة عبر واتساب",
};
export const tripDict = { en, ar };
