import type { Faq } from "./corridors";
import type { PhotoId } from "./photos";
import type { Locale } from "./places";
import { dayTours } from "./tours-day";

export { legsOf } from "./tour-plan";

export type TourText = { name: string; title: string; h1: string; description: string; intro: string; plan: [title: string, text: string][]; /** Times of day beside the steps of a one-day plan, in place of "Day 1". */ times?: string[]; know: { h: string; p: string[] }[]; faqs: Faq[] };
/** A round trip over several days. It starts and ends in the same city; `via` lists the cities between, and `to` is the main one.
 * With `open` it ends in the last city of `via` instead, and `see` is the city whose sights fill the day. */
export type Tour = { slug: string; start: string; via: string[]; to: string; see?: string; open?: boolean; days: number; photo: PhotoId; second: PhotoId; en: TourText; ar: TourText };

export const tours: Tour[] = [
  {
    slug: "umrah-and-taif", start: "jed", via: ["makkah", "taif"], to: "makkah", days: 4, photo: "makkah", second: "taif",
    en: {
      name: "Umrah and Taif", title: "Umrah and Taif trip: 4-day plan from Jeddah", h1: "Umrah and Taif: a 4-day trip from Jeddah", description: "A four-day plan for Umrah and the mountains of Taif by private car from Jeddah or its airport. Day by day, with distances, miqat advice and one price.",
      intro: "Two nights in Makkah for your Umrah, then a night in the cool air of Taif before you go home.",
      plan: [
        ["Jeddah to Makkah", "We meet you at the airport or your door and drive to your hotel in Makkah. Perform Umrah in the evening or after a rest."],
        ["A full day in Makkah", "The day is yours for prayer in the Haram. No car is needed, because the streets around it are best walked."],
        ["Makkah to Taif", "Leave after the morning prayer and climb Al Hada to the viewpoints. Spend the afternoon in Al Shafa or the old souq."],
        ["Taif to Jeddah", "Breakfast in Taif, then down to Jeddah. Plan to reach the airport at least three hours before your flight."],
      ],
      know: [
        { h: "Ihram and miqat", p: ["If you fly in for Umrah, you pass the miqat in the air, so enter ihram before landing. For a second Umrah after Taif, ask us for a stop at the miqat of Qarn al-Manazil."] },
        { h: "Umrah permit", p: ["Book your Umrah in the official Nusuk app before you travel. We do not issue permits or visas. Makkah is open to Muslims only."] },
      ],
      faqs: [
        { q: "Can we stay longer in Makkah?", a: "Yes. Choose a later return date in the form, or write the nights you want in the notes. The price is worked out for your dates." },
        { q: "Is the hotel included?", a: "No. We provide the car and driver. You book your own hotels, so you can choose the class and location you like." },
      ],
    },
    ar: {
      name: "العمرة والطائف", title: "رحلة العمرة والطائف: برنامج 4 أيام من جدة", h1: "العمرة والطائف: برنامج 4 أيام من جدة", description: "برنامج أربعة أيام للعمرة وجبال الطائف بسيارة خاصة من جدة أو مطارها. يومًا بيوم مع المسافات ونصائح الميقات وسعر واحد.",
      intro: "ليلتان في مكة المكرمة لأداء العمرة، ثم ليلة في هواء الطائف البارد قبل العودة.",
      plan: [
        ["من جدة إلى مكة", "نستقبلك في المطار أو عند بابك ونوصلك إلى فندقك في مكة. تؤدي العمرة مساءً أو بعد الراحة."],
        ["يوم كامل في مكة", "اليوم لك للصلاة في الحرم. لا حاجة إلى سيارة، فالمشي أسهل في الشوارع المحيطة به."],
        ["من مكة إلى الطائف", "ننطلق بعد صلاة الفجر ونصعد طريق الهدا إلى المطلات. وبعد الظهر للشفا أو السوق القديم."],
        ["من الطائف إلى جدة", "الإفطار في الطائف ثم النزول إلى جدة. احرص على الوصول إلى المطار قبل الرحلة بثلاث ساعات على الأقل."],
      ],
      know: [
        { h: "الإحرام والميقات", p: ["القادم جوًا للعمرة يمر بالميقات في الطائرة، فليحرم قبل الهبوط. ولعمرة ثانية بعد الطائف اطلب منا التوقف في ميقات قرن المنازل."] },
        { h: "تصريح العمرة", p: ["احجز العمرة في تطبيق نُسك الرسمي قبل السفر. نحن لا نصدر تصاريح ولا تأشيرات. ودخول مكة المكرمة للمسلمين فقط."] },
      ],
      faqs: [
        { q: "هل يمكن البقاء مدة أطول في مكة؟", a: "نعم. اختر تاريخ عودة لاحقًا في النموذج أو اكتب عدد الليالي في الملاحظات، ويُحسب السعر بحسب تواريخك." },
        { q: "هل الفندق مشمول؟", a: "لا. نوفر السيارة والسائق، وتحجز فندقك بنفسك لتختار الفئة والموقع المناسبين." },
      ],
    },
  },
  {
    slug: "makkah-and-madinah", start: "jed", via: ["makkah", "madinah"], to: "makkah", days: 7, photo: "madinah-umbrellas", second: "makkah",
    en: {
      name: "Makkah and Madinah", title: "Makkah and Madinah trip: 7-day Umrah plan", h1: "Makkah and Madinah: a 7-day Umrah trip", description: "A week for both holy cities by private car from Jeddah Airport: three nights in Makkah, three in Madinah, the drive between them and what to book first.",
      intro: "The classic Umrah week. Three nights in each city, one private car for each drive, and no luggage on trains or buses.",
      plan: [
        ["Jeddah to Makkah", "Pickup at the airport and straight to your hotel. Umrah after you have rested."],
        ["Makkah", "A day for prayer and family."],
        ["Makkah", "A second quiet day. Pack in the evening for the drive north."],
        ["Makkah to Madinah", "Leave in the morning and arrive in the afternoon, with a stop for a meal on the way. You can ask for a detour through Badr."],
        ["Madinah", "The Prophet's Mosque, and your Rawdah slot if you have one."],
        ["Madinah", "Quba early in the morning and Uhud before the heat, with local transport."],
        ["Madinah to Jeddah", "Back to Jeddah or its airport. If your flight leaves from Madinah, tell us and this drive falls away."],
      ],
      know: [
        { h: "Fly into one city and out of the other", p: ["Landing in Jeddah and flying home from Madinah saves the last long drive. Write it in the notes, and we price only the trips you need."] },
        { h: "Two bookings in Nusuk", p: ["Umrah and the Rawdah are booked separately in the official Nusuk app. Rawdah slots go first, so take care of that one early."] },
      ],
      faqs: [
        { q: "Should we start in Madinah or in Makkah?", a: "Both work. Starting in Madinah lets you rest first and enter ihram at Dhul Hulayfah on the way to Makkah. Starting in Makkah gets the Umrah done early." },
        { q: "Is the train better between Makkah and Madinah?", a: "For one or two people with light bags it often is. A family with children and suitcases usually finds one car from hotel to hotel easier." },
      ],
    },
    ar: {
      name: "مكة والمدينة", title: "رحلة مكة والمدينة: برنامج عمرة 7 أيام", h1: "مكة والمدينة: برنامج عمرة 7 أيام", description: "أسبوع بين الحرمين بسيارة خاصة من مطار جدة: ثلاث ليالٍ في مكة وثلاث في المدينة، والطريق بينهما، وما الذي تحجزه أولًا.",
      intro: "أسبوع العمرة المعتاد: ثلاث ليالٍ في كل مدينة وسيارة خاصة لكل طريق، دون حمل الحقائب في القطارات والحافلات.",
      plan: [
        ["من جدة إلى مكة", "استقبال في المطار ثم إلى فندقك مباشرة. والعمرة بعد الراحة."],
        ["مكة المكرمة", "يوم للعبادة والعائلة."],
        ["مكة المكرمة", "يوم هادئ آخر. جهّز الحقائب مساءً للطريق شمالًا."],
        ["من مكة إلى المدينة", "الانطلاق صباحًا والوصول بعد الظهر مع توقف للطعام. ويمكنك طلب المرور ببدر."],
        ["المدينة المنورة", "المسجد النبوي، وموعد الروضة إن كان لديك تصريح."],
        ["المدينة المنورة", "قباء في الصباح الباكر وأُحد قبل اشتداد الحر، بمواصلات محلية."],
        ["من المدينة إلى جدة", "العودة إلى جدة أو مطارها. وإن كانت رحلتك الجوية من المدينة فأخبرنا لنحذف هذا الطريق."],
      ],
      know: [
        { h: "الوصول إلى مدينة والمغادرة من أخرى", p: ["الهبوط في جدة والعودة من مطار المدينة يوفر الطريق الطويل الأخير. اكتب ذلك في الملاحظات ونحسب الرحلات التي تحتاجها فقط."] },
        { h: "حجزان في نُسك", p: ["تُحجز العمرة والروضة كل على حدة في تطبيق نُسك الرسمي. مواعيد الروضة تنفد أولًا فاحجزها مبكرًا."] },
      ],
      faqs: [
        { q: "هل نبدأ بالمدينة أم بمكة؟", a: "كلاهما مناسب. البدء بالمدينة يتيح الراحة أولًا ثم الإحرام من ذي الحليفة في الطريق إلى مكة. والبدء بمكة يتيح أداء العمرة مبكرًا." },
        { q: "هل القطار أفضل بين مكة والمدينة؟", a: "لشخص أو شخصين بحقائب خفيفة غالبًا نعم. أما العائلة مع الأطفال والحقائب فتجد سيارة واحدة من الفندق إلى الفندق أسهل عادة." },
      ],
    },
  },
  {
    slug: "riyadh-to-alula", start: "riyadh", via: ["hail", "alula", "hail"], to: "alula", days: 5, photo: "alula", second: "hail",
    en: {
      name: "Hail and AlUla", title: "Riyadh to AlUla by road: a 5-day plan", h1: "Riyadh to AlUla by road: a 5-day trip", description: "A five-day road trip from Riyadh to AlUla through Hail by private car. Where to sleep, what to see and how long each drive takes, with one price.",
      intro: "The desert way to AlUla, with a night in Hail each way so that no day is too long.",
      plan: [
        ["Riyadh to Hail", "Past Qassim to the granite mountains of Aja. Dinner and a night in Hail."],
        ["Hail to AlUla", "Drive on in the morning and arrive in daylight. Sunset at Elephant Rock."],
        ["AlUla", "Hegra in the morning slot and the Old Town in the evening. Sites are visited with the official tours."],
        ["AlUla to Hail", "A slow morning, then back over the desert road. Qishlah and A'arif forts in Hail, if they are open."],
        ["Hail to Riyadh", "Stop in Qassim for dates and lunch, and reach Riyadh in the evening."],
      ],
      know: [
        { h: "Tickets first", p: ["Book your Hegra slot on the official Experience AlUla website before you fix the dates. Then send us the request."] },
        { h: "Best months", p: ["October to April. December to February is cold at night in Hail and AlUla, often close to freezing in Hail."] },
      ],
      faqs: [
        { q: "Is it better to fly from Riyadh to AlUla?", a: "For one or two people with little time, yes, if there is a flight on your day. For a family or a group, the road trip shows you more and costs one price for the whole car." },
        { q: "Does the driver stay with us?", a: "The driver stays for the trip and drives you from city to city. Inside AlUla you use the official tour transport." },
      ],
    },
    ar: {
      name: "حائل والعُلا", title: "من الرياض إلى العُلا برًا: برنامج 5 أيام", h1: "من الرياض إلى العُلا برًا: برنامج 5 أيام", description: "رحلة برية لخمسة أيام من الرياض إلى العُلا مرورًا بحائل بسيارة خاصة. أين تبيت وماذا تزور ومدة كل طريق، بسعر واحد.",
      intro: "طريق الصحراء إلى العُلا مع ليلة في حائل ذهابًا وإيابًا، حتى لا يطول أي يوم.",
      plan: [
        ["من الرياض إلى حائل", "مرورًا بالقصيم إلى جبال أجا الجرانيتية. العشاء والمبيت في حائل."],
        ["من حائل إلى العُلا", "الانطلاق صباحًا والوصول نهارًا. الغروب عند جبل الفيل."],
        ["العُلا", "الحِجر في موعد صباحي والبلدة القديمة مساءً. وزيارة المواقع ضمن الجولات الرسمية."],
        ["من العُلا إلى حائل", "صباح هادئ ثم العودة عبر طريق الصحراء. وقلعتا القشلة وأعيرف في حائل إن كانتا مفتوحتين."],
        ["من حائل إلى الرياض", "توقف في القصيم للتمر والغداء، والوصول إلى الرياض مساءً."],
      ],
      know: [
        { h: "التذاكر أولًا", p: ["احجز موعد الحِجر في الموقع الرسمي للعُلا قبل تثبيت التواريخ، ثم أرسل لنا الطلب."] },
        { h: "أفضل الشهور", p: ["من أكتوبر إلى أبريل. ويكون الليل باردًا في حائل والعُلا من ديسمبر إلى فبراير، وقد يقترب من التجمد في حائل."] },
      ],
      faqs: [
        { q: "هل الطيران من الرياض إلى العُلا أفضل؟", a: "لشخص أو شخصين مع وقت قصير نعم، إن وُجدت رحلة في يومكم. أما العائلة أو المجموعة فترى أكثر في الطريق وتدفع سعرًا واحدًا للسيارة كاملة." },
        { q: "هل يبقى السائق معنا؟", a: "يبقى السائق طوال الرحلة وينقلكم من مدينة إلى أخرى. وداخل العُلا تستخدمون مواصلات الجولات الرسمية." },
      ],
    },
  },
  {
    slug: "madinah-and-alula", start: "madinah", via: ["alula"], to: "alula", days: 3, photo: "hejaz-station", second: "alula",
    en: {
      name: "AlUla from Madinah", title: "AlUla from Madinah: a 3-day plan", h1: "AlUla from Madinah: a 3-day trip", description: "Add AlUla to your stay in Madinah: a three-day private trip with two nights, Hegra, the Old Town and Elephant Rock. Drives, timing and one price.",
      intro: "The easiest way to see AlUla if you are already in Madinah for Umrah. Two nights there and a half-day drive each way.",
      plan: [
        ["Madinah to AlUla", "Leave after breakfast and arrive in the early afternoon. Elephant Rock at sunset and dinner in the Old Town."],
        ["AlUla", "Hegra in the morning, then Dadan and Jabal Ikmah later in the day, all with the official tours."],
        ["AlUla to Madinah", "A viewpoint over the valley in the morning, then the road back in daylight."],
      ],
      know: [{ h: "Fits after Umrah", p: ["Keep Makkah and Madinah for the start of your visit and AlUla for the end. You can also fly home from AlUla or go on to Tabuk. Write it in the notes."] }],
      faqs: [
        { q: "Can we do it in two days?", a: "Yes, with one night and Hegra on the second morning. Three days are more relaxed, above all with children." },
        { q: "Can non-Muslims join in Madinah?", a: "Yes. Only the central Haram area of Madinah is for Muslims. We pick you up outside it, or at the airport." },
      ],
    },
    ar: {
      name: "العُلا من المدينة", title: "العُلا من المدينة المنورة: برنامج 3 أيام", h1: "العُلا من المدينة المنورة: برنامج 3 أيام", description: "أضف العُلا إلى إقامتك في المدينة المنورة: رحلة خاصة لثلاثة أيام وليلتين تشمل الحِجر والبلدة القديمة وجبل الفيل، مع مدة الطرق وسعر واحد.",
      intro: "أسهل طريقة لزيارة العُلا إن كنت في المدينة المنورة للعمرة. ليلتان هناك ونصف يوم قيادة في كل اتجاه.",
      plan: [
        ["من المدينة إلى العُلا", "الانطلاق بعد الإفطار والوصول أول الظهيرة. جبل الفيل عند الغروب والعشاء في البلدة القديمة."],
        ["العُلا", "الحِجر صباحًا ثم دادان وجبل عكمة آخر النهار، وكلها ضمن الجولات الرسمية."],
        ["من العُلا إلى المدينة", "إطلالة على الوادي صباحًا ثم طريق العودة نهارًا."],
      ],
      know: [{ h: "مناسبة بعد العمرة", p: ["اجعل مكة والمدينة في بداية زيارتك والعُلا في نهايتها. ويمكنك العودة جوًا من العُلا أو المتابعة إلى تبوك. اكتب ذلك في الملاحظات."] }],
      faqs: [
        { q: "هل تكفي يومان؟", a: "نعم، بليلة واحدة وزيارة الحِجر في الصباح الثاني. وثلاثة أيام أريح، خصوصًا مع الأطفال." },
        { q: "هل يمكن لغير المسلمين الانضمام من المدينة؟", a: "نعم. منطقة الحرم المركزية فقط للمسلمين. نستقبلكم خارجها أو في المطار." },
      ],
    },
  },
  {
    slug: "bahrain-weekend", start: "riyadh", via: ["manama"], to: "manama", days: 3, photo: "causeway", second: "bahrain",
    en: {
      name: "Bahrain weekend", title: "Bahrain weekend trip from Riyadh by car", h1: "Bahrain weekend: a 3-day trip from Riyadh", description: "A three-day weekend in Bahrain by private car from Riyadh, Dammam or Al Khobar. Causeway timing, what to see each day and the papers you need.",
      intro: "Two nights in Manama without queueing at an airport. Also works from Dammam, Al Khobar or Al Ahsa, where it is a much shorter drive.",
      plan: [
        ["Riyadh to Bahrain", "Leave in the morning to cross the King Fahd Causeway before the evening rush. Evening at Bab Al Bahrain and the souq."],
        ["Bahrain", "The National Museum and Muharraq's Pearling Path in the morning, Qal'at al-Bahrain before sunset. Use local taxis on the island."],
        ["Bahrain to Riyadh", "Set off before noon, because the way back is busiest in the evening at the end of the weekend."],
      ],
      know: [
        { h: "Papers for the border", p: ["Everybody needs a passport, or a GCC national ID, and a Bahrain visa where one is required. Residents of Saudi Arabia also need valid exit and re-entry permission. Check the official websites for your nationality."] },
        { h: "Starting from another city", p: ["Choose Dammam, Al Khobar or Al Ahsa as the start in the form. The plan stays the same."] },
      ],
      faqs: [
        { q: "Which day is best to cross the causeway?", a: "A morning in the middle of the week is quietest. If you can only go at the weekend, leave as early as you can on Thursday." },
        { q: "Does the driver take us around Bahrain?", a: "No. The car brings you to your hotel and collects you for the way home. Manama has plenty of local taxis." },
      ],
    },
    ar: {
      name: "عطلة البحرين", title: "عطلة نهاية الأسبوع في البحرين من الرياض", h1: "عطلة البحرين: برنامج 3 أيام من الرياض", description: "عطلة لثلاثة أيام في البحرين بسيارة خاصة من الرياض أو الدمام أو الخبر. أوقات الجسر وبرنامج كل يوم والوثائق المطلوبة.",
      intro: "ليلتان في المنامة دون انتظار في المطار. وتناسب أيضًا الدمام والخبر والأحساء حيث الطريق أقصر بكثير.",
      plan: [
        ["من الرياض إلى البحرين", "الانطلاق صباحًا لعبور جسر الملك فهد قبل زحام المساء. والأمسية في باب البحرين والسوق."],
        ["البحرين", "المتحف الوطني وطريق اللؤلؤ في المحرق صباحًا، وقلعة البحرين قبل الغروب. والتنقل داخل الجزيرة بسيارات أجرة محلية."],
        ["من البحرين إلى الرياض", "الانطلاق قبل الظهر، لأن زحام العودة يشتد مساءً في نهاية العطلة."],
      ],
      know: [
        { h: "وثائق الحدود", p: ["يحتاج كل مسافر إلى جواز سفر أو هوية وطنية لمواطني الخليج، وإلى تأشيرة البحرين إن لزمت. ويحتاج المقيم في السعودية إلى تأشيرة خروج وعودة سارية. راجع المواقع الرسمية بحسب جنسيتك."] },
        { h: "الانطلاق من مدينة أخرى", p: ["اختر الدمام أو الخبر أو الأحساء مكانًا للانطلاق في النموذج، ويبقى البرنامج كما هو."] },
      ],
      faqs: [
        { q: "ما أفضل يوم لعبور الجسر؟", a: "صباح أحد أيام وسط الأسبوع هو الأهدأ. وإن لم تستطع إلا في العطلة فانطلق يوم الخميس في أبكر وقت ممكن." },
        { q: "هل يتجول بنا السائق داخل البحرين؟", a: "لا. نوصلكم إلى الفندق ونأخذكم عند العودة. وسيارات الأجرة متوفرة في المنامة." },
      ],
    },
  },
  {
    slug: "asir-mountains", start: "jeddah", via: ["taif", "abha", "jazan"], to: "abha", days: 5, photo: "abha", second: "jazan",
    en: {
      name: "Asir mountains", title: "Abha and Asir road trip: 5 days from Jeddah", h1: "Asir mountains: a 5-day road trip from Jeddah", description: "A five-day loop from Jeddah through Taif, Abha and Jazan by private car: cool mountains, stone villages and the Red Sea coast, with one price for the car.",
      intro: "Up through Taif, along the ridge to Abha, down to the coast at Jazan and home by the sea. You never drive the same road twice.",
      plan: [
        ["Jeddah to Taif", "Climb to Taif in the morning, with time for Al Shafa and the old souq."],
        ["Taif to Abha", "The long mountain road through Al Baha country. Start early and arrive before the fog."],
        ["Abha", "A free day for Rijal Almaa or the Soudah viewpoints, with a local guide or rental car."],
        ["Abha to Jazan", "More than two thousand metres down to the warm coast. Fresh fish by the sea in the evening."],
        ["Jazan to Jeddah", "The flat coast road north. A long day, so leave after the morning prayer."],
      ],
      know: [
        { h: "When to go", p: ["June to September for the cool of Abha, when Jazan is hot and humid. In spring and autumn the whole loop is pleasant."] },
        { h: "Motion sickness", p: ["The descents have many bends. Tell us if somebody is sensitive, and the driver plans more breaks."] },
      ],
      faqs: [
        { q: "Can we skip Jazan and go back through Taif?", a: "Yes. Write it in the notes and we price that way instead." },
        { q: "Is the loop suitable for small children?", a: "Yes, with breaks. Ask for child seats in the form. A sixth day makes the last drive easier." },
      ],
    },
    ar: {
      name: "جبال عسير", title: "رحلة أبها وعسير البرية: 5 أيام من جدة", h1: "جبال عسير: رحلة برية 5 أيام من جدة", description: "جولة خمسة أيام من جدة عبر الطائف وأبها وجازان بسيارة خاصة: جبال باردة وقرى حجرية وساحل البحر الأحمر، بسعر واحد للسيارة.",
      intro: "صعودًا إلى الطائف ثم على الجبال إلى أبها، ونزولًا إلى ساحل جازان والعودة بمحاذاة البحر. لا تسلك الطريق نفسه مرتين.",
      plan: [
        ["من جدة إلى الطائف", "الصعود إلى الطائف صباحًا مع وقت للشفا والسوق القديم."],
        ["من الطائف إلى أبها", "طريق الجبال الطويل عبر منطقة الباحة. ننطلق مبكرًا لنصل قبل الضباب."],
        ["أبها", "يوم حر لرجال ألمع أو مطلات السودة مع مرشد محلي أو سيارة مستأجرة."],
        ["من أبها إلى جازان", "نزول أكثر من ألفي متر إلى الساحل الدافئ. وسمك طازج على البحر مساءً."],
        ["من جازان إلى جدة", "طريق الساحل المستوي شمالًا. يوم طويل، فننطلق بعد صلاة الفجر."],
      ],
      know: [
        { h: "متى تذهب", p: ["من يونيو إلى سبتمبر لبرودة أبها، وتكون جازان حينها حارة ورطبة. وفي الربيع والخريف تكون الجولة كلها لطيفة."] },
        { h: "دوار السفر", p: ["في المنحدرات منعطفات كثيرة. أخبرنا إن كان بينكم من يتأثر ليخطط السائق لتوقفات أكثر."] },
      ],
      faqs: [
        { q: "هل يمكن ترك جازان والعودة عبر الطائف؟", a: "نعم. اكتب ذلك في الملاحظات ونحسب السعر على هذا الأساس." },
        { q: "هل تناسب الجولة الأطفال الصغار؟", a: "نعم مع التوقفات. اطلب مقاعد الأطفال في النموذج. ويوم سادس يجعل الطريق الأخير أسهل." },
      ],
    },
  },
  ...dayTours,
];
export const getTour = (slug?: string | null) => tours.find((t) => t.slug === slug);

const en = {
  days: "Length", start: "Start and end", way: "From and to", dist: "Total driving", distDay: "Between the cities", car: "Car", carText: "Private, for your group only", n: (n: number) => (n === 1 ? "1 day" : `${n} days`), km: (n: string) => `about ${n} km`, day: (n: number) => `Day ${n}`, plan: "Day by day", planDay: "The day, step by step", legs: "The drives", extra: "The short drives between the sights come on top. They are counted in your price.", days1: "One-day trips", days1Text: "Your driver meets you, stays with you for a day of sights, and takes you on to the next city in the evening.",
  inH: "What you get", yes: ["One private car with driver for every drive in the plan", "One price for the whole vehicle, agreed before you book", "Your own departure times and stops", "The dates and nights can be changed"], yesDay: ["One private car with driver for the whole day", "Waiting time at the stops, and room for your luggage", "One price for the whole vehicle, agreed before you book", "The stops and times can be changed"], noH: "What you arrange yourself", no: ["Hotels and meals", "Visas, permits and entry tickets", "Transport and guides inside the cities"], noDay: ["Hotels and meals", "Visas, permits and entry tickets", "A tour guide: the driver drives and waits"],
  book: "Get a price for this plan", faq: "Questions about this trip", more: "Other tour plans", cta: "Want it a little different?", ctaText: "Change the start city, the nights or the stops in the request. We price the trip you really want.", link: "Ready tour plans", guides: "Read before you go",
};
const ar: typeof en = {
  days: "المدة", start: "البداية والنهاية", way: "من وإلى", dist: "مجموع القيادة", distDay: "المسافة بين المدن", car: "السيارة", carText: "خاصة لمجموعتك فقط", n: (n) => (n === 1 ? "يوم واحد" : n < 11 ? `${n} أيام` : `${n} يومًا`), km: (n) => `نحو ${n} كم`, day: (n) => `اليوم ${n}`, plan: "يومًا بيوم", planDay: "اليوم خطوة بخطوة", legs: "الطرق", extra: "تضاف إليها المسافات القصيرة بين المعالم، وهي محسوبة في سعرك.", days1: "رحلات اليوم الواحد", days1Text: "يستقبلك السائق ويبقى معك يومًا كاملًا بين المعالم، ثم يوصلك مساءً إلى المدينة التالية.",
  inH: "ما تحصل عليه", yes: ["سيارة خاصة مع سائق لكل طريق في البرنامج", "سعر واحد للسيارة كاملة تتفق عليه قبل الحجز", "أوقات انطلاق وتوقفات من اختيارك", "إمكانية تعديل التواريخ وعدد الليالي"], yesDay: ["سيارة خاصة مع سائق طوال اليوم", "وقت الانتظار عند المحطات ومكان لحقائبك", "سعر واحد للسيارة كاملة تتفق عليه قبل الحجز", "إمكانية تعديل المحطات والأوقات"], noH: "ما ترتبه بنفسك", no: ["الفنادق والوجبات", "التأشيرات والتصاريح وتذاكر الدخول", "المواصلات والمرشدون داخل المدن"], noDay: ["الفنادق والوجبات", "التأشيرات والتصاريح وتذاكر الدخول", "المرشد السياحي، فالسائق يقود وينتظر"],
  book: "اطلب سعر هذا البرنامج", faq: "أسئلة عن هذه الرحلة", more: "برامج أخرى", cta: "تريد برنامجًا مختلفًا قليلًا؟", ctaText: "غيّر مدينة الانطلاق أو الليالي أو التوقفات في الطلب، ونحسب سعر الرحلة التي تريدها فعلًا.", link: "برامج رحلات جاهزة", guides: "اقرأ قبل السفر",
};
export const tourUi: Record<Locale, typeof en> = { en, ar };
