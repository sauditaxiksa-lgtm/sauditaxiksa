const en = {
  ref: "Reference", request: "Your trip",
  head: {
    new: "We have your request", quoted: "Your fixed price is ready", confirmed: "Your trip is confirmed", assigned: "Your driver is assigned", completed: "Trip completed", cancelled: "This request is cancelled",
  } as Record<string, string>,
  text: {
    new: "We are checking availability with transport partners. The price will appear on this page, so keep the link.",
    quoted: "Read what is included, then accept if it suits you. If not, simply let it expire.",
    confirmed: "We are assigning the driver. The name, phone and plate number will appear here before pickup.",
    assigned: "Please check the plate number before you get in.",
    completed: "Thank you for travelling. Your receipt is below.",
    cancelled: "If this is a mistake, contact us with the reference above.",
  } as Record<string, string>,
  expired: "This price has expired. Contact us with your reference and we will check it again.",
  price: "Fixed price for the whole vehicle", validUntil: "Valid until", includes: "Included", accept: "Accept this price", acceptNote: "By accepting you agree to the terms, including the cancellation and refund policies.",
  driver: "Driver", phone: "Phone", vehicle: "Vehicle", plate: "Plate", date: "Pickup", returnTrip: "Return", pickup: "Pickup address", dropoff: "Drop-off address", people: "Passengers", bags: "Large bags", childSeats: "Child seats", flight: "Flight",
  quoteDoc: "View or save quote", receiptDoc: "View or save receipt", quote: "Quotation", receipt: "Receipt", customer: "Customer", issued: "Issued", paid: "Paid", balance: "Balance due", print: "Print or save as PDF", back: "Back to your trip",
  partnerNote: "The trip is carried out by an independent transport partner. SaudiTaxiKSA arranges the booking.", wa: "Ask about this trip on WhatsApp",
};
const ar: typeof en = {
  ref: "رقم الطلب", request: "رحلتك",
  head: { new: "استلمنا طلبك", quoted: "السعر الثابت جاهز", confirmed: "تم تأكيد رحلتك", assigned: "تم تعيين السائق", completed: "انتهت الرحلة", cancelled: "تم إلغاء الطلب" },
  text: {
    new: "نراجع التوفر مع شركاء النقل. سيظهر السعر في هذه الصفحة، فاحتفظ بالرابط.",
    quoted: "راجع ما يشمله السعر ثم وافق إذا كان مناسبًا. وإن لم يناسبك فاتركه حتى تنتهي صلاحيته.",
    confirmed: "نعمل على تعيين السائق. سيظهر الاسم والرقم ورقم اللوحة هنا قبل الموعد.",
    assigned: "يرجى التأكد من رقم اللوحة قبل الركوب.", completed: "شكرًا لسفرك معنا. الإيصال في الأسفل.", cancelled: "إذا كان هذا غير صحيح فتواصل معنا مع ذكر رقم الطلب.",
  },
  expired: "انتهت صلاحية هذا السعر. تواصل معنا مع ذكر رقم الطلب لنراجعه من جديد.",
  price: "السعر الثابت للسيارة كاملة", validUntil: "صالح حتى", includes: "يشمل", accept: "أوافق على السعر", acceptNote: "بالموافقة فإنك تقبل الشروط وسياستي الإلغاء والاسترداد.",
  driver: "السائق", phone: "الهاتف", vehicle: "السيارة", plate: "اللوحة", date: "الانطلاق", returnTrip: "العودة", pickup: "عنوان الانطلاق", dropoff: "عنوان الوصول", people: "الركاب", bags: "الحقائب الكبيرة", childSeats: "مقاعد الأطفال", flight: "الرحلة الجوية",
  quoteDoc: "عرض السعر أو حفظه", receiptDoc: "عرض الإيصال أو حفظه", quote: "عرض سعر", receipt: "إيصال", customer: "العميل", issued: "تاريخ الإصدار", paid: "المدفوع", balance: "المتبقي", print: "طباعة أو حفظ PDF", back: "العودة إلى رحلتك",
  partnerNote: "ينفذ الرحلة شريك نقل مستقل، وتتولى SaudiTaxiKSA ترتيب الحجز.", wa: "اسأل عن هذه الرحلة عبر واتساب",
};
export const tripDict = { en, ar };
