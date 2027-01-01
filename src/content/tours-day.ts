import type { Tour } from "./tours";

/**
 * One-day trips, joined in tours.ts. A car and driver stay with one group from the pickup, through a day of sights, to another city.
 * They always end in another city (`open`), because we do not sell tours that stay inside one.
 */
export const dayTours: Tour[] = [
  {
    slug: "taif-day-trip", start: "tif", via: ["makkah"], to: "makkah", see: "taif", open: true, days: 1, photo: "taif", second: "highway",
    en: {
      name: "Taif day trip to Makkah", title: "Taif day trip with driver: airport to Makkah", h1: "Taif day trip: from Taif Airport to Makkah", description: "Land in Taif, see the city for a day with your own car and driver, and sleep in Makkah. Shubra Palace, Al Shafa, Al Hada, the souq and a stop at the miqat.",
      intro: "You land in Taif, and your driver is waiting. Your bags stay in the car while you see the city and the mountains, and in the evening you reach your hotel in Makkah.",
      times: ["Morning", "Late morning", "Midday", "Late afternoon", "Evening"],
      plan: [
        ["Pickup at Taif Airport", "The driver follows your flight and meets you at the airport. Have breakfast in the city, or go straight to the first stop."],
        ["Shubra Palace and the old souq", "A white palace from 1905 with carved wooden windows. Then the market for rose water, honey and spices. In the rose season, ask for a distillery first."],
        ["Al Shafa", "Up to the terraced farms and viewpoints above the city. It is cooler here, and good for lunch."],
        ["Al Hada and the miqat", "The edge of the mountain, with the road to Makkah winding down below you. If you go for Umrah, you bathe and enter ihram at the miqat on this road."],
        ["Arrival in Makkah", "Down the mountain and to the door of your hotel, or as near as the streets around the Haram allow."],
      ],
      know: [
        { h: "Umrah on the same day", p: ["Keep your ihram clothes in a small bag on top. Both roads from Taif to Makkah have a miqat: Wadi Muhrim by Al Hada, and Qarn al-Manazil by As Sayl. You do the sights first in normal clothes and enter ihram on the way down."] },
        { h: "If your flight lands after noon", p: ["Then leave out Al Shafa. Shubra Palace or the souq, and Al Hada before sunset, still make a good half day."] },
        { h: "Check on the day", p: ["Shubra Palace and the Al Hada cable car close at times for repairs. Fog can hide the view. If the Al Hada road is shut, the driver takes the longer As Sayl road."] },
      ],
      faqs: [
        { q: "Does the same car stay with us all day in Taif?", a: "Yes. The driver takes you from stop to stop and waits. Your luggage stays in the locked car, but keep passports and money with you." },
        { q: "Can we finish in Jeddah instead of Makkah?", a: "Yes. Choose Jeddah as the destination and write that you want a day in Taif first. This is also the way for visitors who are not Muslim, because Makkah is open to Muslims only." },
        { q: "Can we do it the other way, from Makkah to Taif Airport?", a: "Yes. Choose Makkah as the start and Taif Airport as the end, and tell us your flight time. We plan the day backwards from it." },
      ],
    },
    ar: {
      name: "يوم في الطائف ثم مكة", title: "جولة يوم في الطائف مع سائق: من المطار إلى مكة", h1: "جولة يوم في الطائف: من مطار الطائف إلى مكة", description: "اهبط في الطائف وشاهد معالمها يومًا كاملًا بسيارة خاصة مع سائق، وبت ليلتك في مكة. قصر شبرا والشفا والهدا والسوق القديم مع توقف عند الميقات.",
      intro: "تهبط في الطائف فتجد السائق بانتظارك. تبقى حقائبك في السيارة وأنت تزور المدينة والجبال، وفي المساء تصل إلى فندقك في مكة المكرمة.",
      times: ["الصباح", "الضحى", "الظهر", "آخر العصر", "المساء"],
      plan: [
        ["الاستقبال في مطار الطائف", "يتابع السائق موعد رحلتك ويستقبلك في المطار. تناول فطورك في المدينة أو انطلق مباشرة إلى أول محطة."],
        ["قصر شبرا والسوق القديم", "قصر أبيض من عام 1905 بنوافذ خشبية منقوشة. ثم السوق لماء الورد والعسل والبهارات. وفي موسم الورد اطلب زيارة معمل تقطير أولًا."],
        ["الشفا", "صعودًا إلى المدرجات الزراعية والمطلات فوق المدينة. الجو هنا أبرد والمكان مناسب للغداء."],
        ["الهدا والميقات", "حافة الجبل وطريق مكة يتعرج أسفل منك. ومن أراد العمرة اغتسل وأحرم من الميقات الواقع على هذا الطريق."],
        ["الوصول إلى مكة", "ننزل الجبل ونوصلك إلى باب فندقك، أو إلى أقرب نقطة تسمح بها الشوارع حول الحرم."],
      ],
      know: [
        { h: "العمرة في اليوم نفسه", p: ["ضع ملابس الإحرام في حقيبة صغيرة في متناول يدك. على كلا الطريقين من الطائف إلى مكة ميقات: وادي محرم على طريق الهدا، وقرن المنازل على طريق السيل. تزور المعالم أولًا بملابسك المعتادة ثم تحرم في طريق النزول."] },
        { h: "إذا هبطت رحلتك بعد الظهر", p: ["اترك الشفا. ويكفي قصر شبرا أو السوق ثم الهدا قبل الغروب لنصف يوم جميل."] },
        { h: "تأكد في يومك", p: ["يُغلق قصر شبرا وتلفريك الهدا أحيانًا للصيانة، وقد يحجب الضباب المنظر. وإذا أُغلق طريق الهدا سلك السائق طريق السيل الأطول."] },
      ],
      faqs: [
        { q: "هل تبقى السيارة نفسها معنا طوال اليوم في الطائف؟", a: "نعم. ينقلك السائق من محطة إلى أخرى وينتظرك. وتبقى حقائبك في السيارة المقفلة، لكن احمل معك الجوازات والنقود." },
        { q: "هل يمكن أن تنتهي الرحلة في جدة بدل مكة؟", a: "نعم. اختر جدة وجهة واكتب أنك تريد يومًا في الطائف أولًا. وهذا هو الخيار المناسب لغير المسلمين، لأن دخول مكة للمسلمين فقط." },
        { q: "هل يمكن عكس الرحلة من مكة إلى مطار الطائف؟", a: "نعم. اختر مكة نقطة انطلاق ومطار الطائف وجهة، واكتب موعد رحلتك لنرتب اليوم على أساسه." },
      ],
    },
  },
  {
    slug: "madinah-ziyarat-day-trip", start: "med", via: ["makkah"], to: "makkah", see: "madinah", open: true, days: 1, photo: "quba", second: "uhud",
    en: {
      name: "Madinah ziyarat day to Makkah", title: "Madinah ziyarat with driver: airport to Makkah", h1: "Madinah ziyarat in a day, then Makkah", description: "Land at Madinah Airport, visit Uhud, Qiblatain, the Prophet's Mosque and Quba with a private car and driver, enter ihram at Dhul Hulayfah and go on to Makkah.",
      intro: "For pilgrims with one day for Madinah. We meet you at the airport, take you to the places of ziyarat and drive on to Makkah, with a stop at the miqat.",
      times: ["Early morning", "Morning", "Midday", "Afternoon", "Evening"],
      plan: [
        ["Madinah Airport to Mount Uhud", "Uhud lies on the north side of the city, so it comes first. Give salam to the martyrs and look over the field from Archers' Hill, before the heat."],
        ["Qiblatain Mosque", "The mosque of the two prayer directions, where the qibla changed from Jerusalem to Makkah. Half an hour is enough."],
        ["The Prophet's Mosque", "Time for Dhuhr, for salam and for lunch. The driver lets you out near the courtyards and agrees with you where to meet again."],
        ["Quba, then the miqat", "Two rak'ahs in the first mosque of Islam. Then Dhul Hulayfah, just outside the city, with washrooms and a large mosque, where you enter ihram."],
        ["The road to Makkah", "About 450 km on a good motorway, with breaks for prayer and food. You reach your hotel late in the evening."],
      ],
      know: [
        { h: "Be honest about the day", p: ["It is a long one: four places in Madinah and about five hours on the road. With small children or elderly parents, one night in Madinah is kinder. Ask us for the longer plan."] },
        { h: "The Rawdah", p: ["It needs its own permit from the official Nusuk app, and the time is fixed. If you have a slot, send it to us and we plan the other stops around it. We do not issue permits."] },
        { h: "Which flight suits", p: ["Land by about eight in the morning. After a later flight, choose Uhud or Qiblatain, not both, so that you are not in a hurry at the Prophet's Mosque."] },
      ],
      faqs: [
        { q: "Does the driver explain the places?", a: "No. The driver drives, waits and knows where to stop. For the history, read our guides before you come or hire a licensed guide." },
        { q: "Can we do the ziyarat in Madinah without going on to another city?", a: "No, our trips always go on to another city. For a tour that stays inside Madinah, ask your hotel, or use a taxi or the city tour bus." },
        { q: "Can we spend the night in Madinah and leave the next day?", a: "Yes. Write it in the notes. We then drive you to Makkah on the day you choose, and can stop at Quba on the way out." },
      ],
    },
    ar: {
      name: "مزارات المدينة في يوم ثم مكة", title: "مزارات المدينة المنورة مع سائق: من المطار إلى مكة", h1: "مزارات المدينة المنورة في يوم ثم مكة", description: "من مطار المدينة إلى أُحد والقبلتين والمسجد النبوي وقباء بسيارة خاصة مع سائق، ثم الإحرام من ذي الحليفة ومتابعة الطريق إلى مكة المكرمة.",
      intro: "لمن لديه يوم واحد للمدينة المنورة. نستقبلك في المطار ونأخذك إلى المزارات ثم نكمل الطريق إلى مكة مع التوقف عند الميقات.",
      times: ["أول الصباح", "الضحى", "الظهر", "بعد الظهر", "المساء"],
      plan: [
        ["من مطار المدينة إلى جبل أُحد", "يقع أُحد شمال المدينة ولذلك نبدأ به. سلّم على الشهداء وانظر إلى ساحة الغزوة من جبل الرماة قبل اشتداد الحر."],
        ["مسجد القبلتين", "المسجد الذي تحولت فيه القبلة من بيت المقدس إلى مكة. تكفيه نصف ساعة."],
        ["المسجد النبوي", "وقت لصلاة الظهر والسلام على النبي صلى الله عليه وسلم والغداء. ينزلك السائق قرب الساحات وتتفقان على مكان اللقاء."],
        ["قباء ثم الميقات", "ركعتان في أول مسجد في الإسلام. ثم ذو الحليفة خارج المدينة مباشرة، وفيه مسجد كبير ودورات مياه، ومنه تحرم."],
        ["الطريق إلى مكة", "نحو 450 كم على طريق سريع جيد مع توقفات للصلاة والطعام. وتصل إلى فندقك في وقت متأخر من المساء."],
      ],
      know: [
        { h: "اليوم طويل", p: ["أربعة أماكن في المدينة ونحو خمس ساعات على الطريق. فإن كان معكم أطفال صغار أو كبار سن فالمبيت ليلة في المدينة أرفق بهم. اطلب منا البرنامج الأطول."] },
        { h: "الروضة الشريفة", p: ["تحتاج إلى تصريح خاص من تطبيق نُسك الرسمي وفي وقت محدد. إذا كان لديك موعد فأرسله إلينا لنرتب بقية المحطات حوله. ونحن لا نصدر التصاريح."] },
        { h: "أي رحلة جوية تناسب", p: ["اهبط قرابة الثامنة صباحًا أو قبلها. وإن تأخرت رحلتك فاختر أُحدًا أو القبلتين لا كليهما، حتى لا تستعجل في المسجد النبوي."] },
      ],
      faqs: [
        { q: "هل يشرح السائق الأماكن؟", a: "لا. السائق يقود وينتظر ويعرف أين يتوقف. أما التاريخ فاقرأ أدلتنا قبل قدومك أو استعن بمرشد مرخص." },
        { q: "هل يمكن زيارة مزارات المدينة دون السفر إلى مدينة أخرى؟", a: "لا، فرحلاتنا تنتهي دائمًا في مدينة أخرى. ولجولة داخل المدينة المنورة فقط اسأل فندقك أو استخدم سيارة أجرة أو حافلة الجولات." },
        { q: "هل يمكن المبيت في المدينة والمغادرة في اليوم التالي؟", a: "نعم. اكتب ذلك في الملاحظات، فنوصلك إلى مكة في اليوم الذي تختاره مع إمكانية التوقف في قباء عند الخروج." },
      ],
    },
  },
  {
    slug: "makkah-ziyarat-day-trip", start: "makkah", via: ["madinah"], to: "madinah", see: "makkah", open: true, days: 1, photo: "jabal-rahmah", second: "jabal-nour",
    en: {
      name: "Makkah ziyarat day to Madinah", title: "Makkah ziyarat with driver, then on to Madinah", h1: "Makkah ziyarat by private car, then Madinah", description: "See Jabal al-Nour, Mina, Arafat and Jabal Thawr with a private car and driver on the day you leave Makkah, and sleep in Madinah. One car, one price, your bags on board.",
      intro: "You have to travel to Madinah anyway. Start the day with the places of ziyarat around Makkah, with your luggage in the car, and reach Madinah in the evening.",
      times: ["After Fajr", "Morning", "Late morning", "Around noon", "Evening"],
      plan: [
        ["Pickup at your hotel in Makkah", "Check out early and bring all your bags. It is cooler now, and the roads are still empty."],
        ["Jabal al-Nour", "The mountain of the Cave of Hira, where the first verses of the Quran were revealed. You see it from below. The climb takes hours and does not fit into this day."],
        ["Mina, Muzdalifah and Arafat", "The places of Hajj, along one road. At Arafat you can stand at the foot of Jabal al-Rahmah and make dua."],
        ["Jabal Thawr, then the road", "The mountain where the Prophet, peace be upon him, and Abu Bakr sheltered on the way to Madinah. You see it from the road, and then set out for the same city."],
        ["Arrival in Madinah", "About 450 km, four and a half to five hours, with a stop for prayer and lunch. We take you to your hotel near the mosque."],
      ],
      know: [
        { h: "Ziyarat is a visit, not part of Umrah", p: ["Your Umrah is complete without these places. People go to remember what happened there. There is no special prayer that you have to say at any of them."] },
        { h: "If you want to climb to Hira", p: ["Do it on another day, before dawn, and only if you are fit. Our guide to Jabal al-Nour explains the path."] },
        { h: "Around Hajj", p: ["In the weeks before and after Hajj, Mina and Arafat are closed to visitors or open only with a permit. Entry to Makkah has its own rules then too."] },
      ],
      faqs: [
        { q: "Can we do the ziyarat and go to Jeddah Airport or Taif?", a: "Yes. Choose your destination in the form and write Makkah ziyarat in the notes. Arafat lies near the road to Taif, so that works especially well." },
        { q: "How long does the ziyarat in Makkah take?", a: "About three hours by car, with short stops. Leave by seven in the morning and you are in Madinah in the afternoon or early evening." },
        { q: "Is there one price for Jeddah, Makkah, ziyarat and Madinah together?", a: "Yes. Send all the trips and dates in one request, and you get one price for the whole journey." },
      ],
    },
    ar: {
      name: "مزارات مكة ثم المدينة", title: "مزارات مكة المكرمة مع سائق ثم إلى المدينة المنورة", h1: "مزارات مكة المكرمة بسيارة خاصة ثم المدينة المنورة", description: "زر جبل النور ومنى وعرفات وجبل ثور بسيارة خاصة مع سائق في يوم مغادرتك مكة، وبت ليلتك في المدينة المنورة. سيارة واحدة وسعر واحد وحقائبك معك.",
      intro: "ستسافر إلى المدينة المنورة على كل حال. فابدأ يومك بالمزارات حول مكة وحقائبك في السيارة، ثم صل إلى المدينة مساءً.",
      times: ["بعد الفجر", "الصباح", "الضحى", "قرابة الظهر", "المساء"],
      plan: [
        ["الانطلاق من فندقك في مكة", "سلّم الغرفة مبكرًا وأحضر كل حقائبك. الجو الآن أبرد والطرق ما زالت خالية."],
        ["جبل النور", "جبل غار حراء حيث نزلت أول آيات القرآن الكريم. تراه من الأسفل، فالصعود يستغرق ساعات ولا يتسع له هذا اليوم."],
        ["منى ومزدلفة وعرفات", "مشاعر الحج على طريق واحد. وفي عرفات يمكنك الوقوف أسفل جبل الرحمة والدعاء."],
        ["جبل ثور ثم الطريق", "الجبل الذي أوى إليه النبي صلى الله عليه وسلم وأبو بكر رضي الله عنه في طريق الهجرة. تراه من الطريق ثم تنطلق إلى المدينة نفسها."],
        ["الوصول إلى المدينة المنورة", "نحو 450 كم في أربع ساعات ونصف إلى خمس مع توقف للصلاة والغداء. ونوصلك إلى فندقك قرب المسجد النبوي."],
      ],
      know: [
        { h: "الزيارة ليست من أعمال العمرة", p: ["عمرتك تامة دون هذه الأماكن. يزورها الناس لتذكر ما حدث فيها، ولا يلزمك دعاء أو صلاة مخصوصة عندها."] },
        { h: "إن أردت صعود غار حراء", p: ["فاجعله في يوم آخر قبل الفجر، وإن كنت قادرًا بدنيًا فقط. ويشرح دليلنا لجبل النور الطريق."] },
        { h: "قرب موسم الحج", p: ["في الأسابيع التي تسبق الحج وتليه تُغلق منى وعرفات أمام الزوار أو تُفتح بتصريح فقط. ولدخول مكة حينها شروطه أيضًا."] },
      ],
      faqs: [
        { q: "هل يمكن زيارة المزارات ثم الذهاب إلى مطار جدة أو الطائف؟", a: "نعم. اختر وجهتك في النموذج واكتب مزارات مكة في الملاحظات. وعرفات قريبة من طريق الطائف فيناسبها ذلك كثيرًا." },
        { q: "كم تستغرق مزارات مكة؟", a: "نحو ثلاث ساعات بالسيارة مع توقفات قصيرة. انطلق قبل السابعة صباحًا لتصل إلى المدينة بعد الظهر أو أول المساء." },
        { q: "هل يوجد سعر واحد لجدة ومكة والمزارات والمدينة معًا؟", a: "نعم. أرسل كل الرحلات والتواريخ في طلب واحد ويصلك سعر واحد للرحلة كلها." },
      ],
    },
  },
  {
    slug: "jeddah-day-trip", start: "makkah", via: ["jed"], to: "jed", see: "jeddah", open: true, days: 1, photo: "jeddah-pier", second: "naseef-house",
    en: {
      name: "Jeddah day trip from Makkah", title: "Jeddah day trip from Makkah to the airport", h1: "Jeddah day trip from Makkah, ending at the airport", description: "Flying home at night after Umrah? Leave Makkah with your bags, see Al-Balad, the Corniche and King Fahd's Fountain with a private driver, then go to Jeddah Airport.",
      intro: "Hotels in Makkah want the room back around noon, and many flights leave at night. Use the hours between for old Jeddah and the Red Sea, with your luggage safe in the car.",
      times: ["Around noon", "Afternoon", "Before sunset", "After sunset", "Night"],
      plan: [
        ["Pickup at your hotel in Makkah", "After your last prayer and check-out. The road down to Jeddah takes a little over an hour."],
        ["Al-Balad, old Jeddah", "Coral-stone houses with wooden balconies, Naseef House and the spice market. The driver waits at the edge of the old streets, and you walk."],
        ["The Corniche and Al Rahma Mosque", "The white mosque by the sea and the Jeddah Waterfront, with paths, lawns and play areas. Both look west to the sunset."],
        ["King Fahd's Fountain", "The tallest fountain in the world is lit after dark. Dinner by the water, if your flight allows it."],
        ["Jeddah Airport", "You arrive at your terminal at least three hours before take-off. Tell us the terminal when you book."],
      ],
      know: [
        { h: "Work back from your flight", p: ["Send us the flight number. With a flight before nine in the evening, choose Al-Balad or the Corniche, not both. With a flight after midnight, there is time for everything and a calm dinner."] },
        { h: "Zamzam and luggage", p: ["Airlines have their own rule for Zamzam water, so ask yours before you fly. Count your bags in the form, since they travel with you all day and the car must have room for them."] },
        { h: "Traffic", p: ["On Thursday, Friday and Saturday evenings the Corniche road is slow. We leave earlier for the airport on those days."] },
      ],
      faqs: [
        { q: "Is our luggage safe while we walk?", a: "The driver stays with the car or locks it. Keep passports, phones, money and medicine with you, as on any trip." },
        { q: "Can we do this after landing in Jeddah, before Umrah?", a: "Most pilgrims go straight to Makkah, because the miqat is passed in the air and they arrive in ihram. The day in Jeddah is easier after Umrah." },
        { q: "Can we end in Madinah and not at the airport?", a: "Yes. Choose Madinah as the destination and write the stops in the notes. The drive from Jeddah takes about four more hours, so start in the morning." },
      ],
    },
    ar: {
      name: "يوم في جدة من مكة", title: "جولة يوم في جدة من مكة إلى المطار مع سائق", h1: "جولة يوم في جدة من مكة تنتهي في المطار", description: "رحلتك ليلًا بعد العمرة؟ غادر مكة بحقائبك وزر البلد والكورنيش ونافورة الملك فهد بسيارة خاصة مع سائق، ثم نوصلك إلى مطار جدة.",
      intro: "تطلب فنادق مكة تسليم الغرفة قرابة الظهر، وكثير من الرحلات يقلع ليلًا. استثمر الساعات بينهما في جدة التاريخية وعلى البحر الأحمر، وحقائبك معك في السيارة.",
      times: ["قرابة الظهر", "بعد الظهر", "قبل الغروب", "بعد الغروب", "الليل"],
      plan: [
        ["الانطلاق من فندقك في مكة", "بعد آخر صلاة لك وتسليم الغرفة. ويستغرق الطريق إلى جدة أكثر من ساعة بقليل."],
        ["البلد، جدة التاريخية", "بيوت الحجر المرجاني برواشينها الخشبية وبيت نصيف وسوق البهارات. ينتظر السائق عند طرف المنطقة القديمة وتتجول مشيًا."],
        ["الكورنيش ومسجد الرحمة", "المسجد الأبيض على البحر وواجهة جدة البحرية بممراتها ومسطحاتها الخضراء وملاعب الأطفال. وكلاهما يطل على الغروب."],
        ["نافورة الملك فهد", "أعلى نافورة في العالم تضاء بعد حلول الظلام. والعشاء على البحر إن سمح موعد رحلتك."],
        ["مطار جدة", "تصل إلى صالتك قبل الإقلاع بثلاث ساعات على الأقل. اكتب لنا رقم الصالة عند الحجز."],
      ],
      know: [
        { h: "ابدأ الحساب من موعد رحلتك", p: ["أرسل رقم الرحلة. إن كان الإقلاع قبل التاسعة مساءً فاختر البلد أو الكورنيش لا كليهما. وإن كان بعد منتصف الليل فالوقت يكفي لكل شيء ولعشاء هادئ."] },
        { h: "ماء زمزم والحقائب", p: ["لكل شركة طيران شروطها في نقل ماء زمزم، فاسأل شركتك قبل السفر. واكتب عدد الحقائب بدقة في النموذج، فهي معك طوال اليوم ويجب أن تتسع لها السيارة."] },
        { h: "الزحام", p: ["يبطئ السير على الكورنيش مساء الخميس والجمعة والسبت، ولذلك نغادر إلى المطار أبكر في هذه الأيام."] },
      ],
      faqs: [
        { q: "هل حقائبنا آمنة أثناء التجول؟", a: "يبقى السائق مع السيارة أو يقفلها. واحمل معك الجوازات والهواتف والنقود والأدوية كما في أي رحلة." },
        { q: "هل يمكن ذلك بعد الوصول إلى جدة وقبل العمرة؟", a: "يتجه معظم المعتمرين مباشرة إلى مكة، لأن الميقات يُمر به جوًا فيصلون محرمين. لذلك يكون يوم جدة أسهل بعد العمرة." },
        { q: "هل يمكن أن تنتهي الرحلة في المدينة المنورة بدل المطار؟", a: "نعم. اختر المدينة المنورة وجهة واكتب المحطات في الملاحظات. والطريق من جدة نحو أربع ساعات أخرى، فانطلق صباحًا." },
      ],
    },
  },
  {
    slug: "al-ahsa-day-trip", start: "dmm", via: ["alahsa", "riyadh"], to: "riyadh", see: "alahsa", open: true, days: 1, photo: "qarah", second: "jawatha",
    en: {
      name: "Al Ahsa day trip to Riyadh", title: "Al Ahsa day trip: Dammam Airport to Riyadh", h1: "Al Ahsa day trip, from Dammam Airport to Riyadh", description: "Land in Dammam, spend the day in the Al Ahsa oasis with a private car and driver, and sleep in Riyadh. Al Qarah caves, Ibrahim Palace and Al Qaisariyah Souq.",
      intro: "The oasis lies between Dammam and Riyadh, so a day there costs you only a small bend in the road. Caves, palms, an old fort and a covered market.",
      times: ["Morning", "Late morning", "Midday", "Afternoon", "Evening"],
      plan: [
        ["Pickup at Dammam Airport", "Your driver meets you at arrivals, and you drive south for about an hour and a half."],
        ["Al Qarah Mountain", "Tall, narrow caves in the middle of the palms that stay at about 20 degrees, even in summer. Shoes that do not slip are best."],
        ["Lunch and Ibrahim Palace", "Hasawi rice in Hofuf, then the fort from the 1550s with a white domed mosque inside its walls."],
        ["Al Qaisariyah Souq", "A covered market from 1822. Look for the bisht, Khalas dates and coffee. Many shops rest in the early afternoon and open again after Asr."],
        ["The road to Riyadh", "About 330 km, a little over three hours, with a stop for prayer and tea. We take you to your hotel."],
      ],
      know: [
        { h: "Mosque or market", p: ["Jawatha Mosque, one of the first mosques in Islam, is about 20 km outside Hofuf. If you would like to see it, leave out Ibrahim Palace and tell us in the notes."] },
        { h: "Summer days", p: ["From June to August it is often above 45 degrees. Then the caves are the best place at midday, and the souq is for the evening."] },
      ],
      faqs: [
        { q: "Can we finish in Doha and not in Riyadh?", a: "Yes, Al Ahsa is on that road too. Choose Doha as the destination and write the stops in the notes. You need the right papers for Qatar, and we check the border part before we confirm." },
        { q: "Can we start from Al Khobar or Bahrain?", a: "Yes. Choose your own start in the form and write that you want the day in Al Ahsa. From Bahrain, allow extra time for the causeway." },
      ],
    },
    ar: {
      name: "يوم في الأحساء ثم الرياض", title: "جولة يوم في الأحساء: من مطار الدمام إلى الرياض", h1: "جولة يوم في الأحساء من مطار الدمام إلى الرياض", description: "اهبط في الدمام واقضِ يومك في واحة الأحساء بسيارة خاصة مع سائق وبت في الرياض. مغارات جبل القارة وقصر إبراهيم وسوق القيصرية.",
      intro: "تقع الواحة بين الدمام والرياض، فلا يكلفك يوم فيها إلا انعطافًا صغيرًا عن الطريق. مغارات ونخيل وحصن قديم وسوق مسقوف.",
      times: ["الصباح", "الضحى", "الظهر", "العصر", "المساء"],
      plan: [
        ["الاستقبال في مطار الدمام", "يستقبلك السائق في صالة الوصول، ثم نتجه جنوبًا نحو ساعة ونصف."],
        ["جبل القارة", "مغارات عالية ضيقة وسط النخيل تبقى عند نحو 20 درجة حتى في الصيف. والأفضل حذاء لا ينزلق."],
        ["الغداء وقصر إبراهيم", "أرز حساوي في الهفوف، ثم الحصن العائد إلى خمسينيات القرن السادس عشر وفي داخله مسجد أبيض بقبة."],
        ["سوق القيصرية", "سوق مسقوف من عام 1822. ابحث عن البشت الحساوي وتمر الخلاص والقهوة. ويغلق كثير من المتاجر أول الظهر ثم يفتح بعد العصر."],
        ["الطريق إلى الرياض", "نحو 330 كم في أكثر من ثلاث ساعات بقليل، مع توقف للصلاة والشاي. ونوصلك إلى فندقك."],
      ],
      know: [
        { h: "المسجد أم القصر", p: ["يبعد مسجد جواثا، وهو من أوائل المساجد في الإسلام، نحو 20 كم عن الهفوف. إن أردت زيارته فاستبدل به قصر إبراهيم واكتب ذلك في الملاحظات."] },
        { h: "أيام الصيف", p: ["من يونيو إلى أغسطس تتجاوز الحرارة 45 درجة كثيرًا. عندها تكون المغارات أفضل مكان وقت الظهر، والسوق للمساء."] },
      ],
      faqs: [
        { q: "هل يمكن أن تنتهي الرحلة في الدوحة بدل الرياض؟", a: "نعم، فالأحساء على ذلك الطريق أيضًا. اختر الدوحة وجهة واكتب المحطات في الملاحظات. تحتاج إلى مستندات دخول قطر، ونتحقق من جزء الحدود قبل التأكيد." },
        { q: "هل يمكن الانطلاق من الخبر أو البحرين؟", a: "نعم. اختر نقطة انطلاقك في النموذج واكتب أنك تريد يومًا في الأحساء. ومن البحرين أضف وقتًا لعبور الجسر." },
      ],
    },
  },
  {
    slug: "rijal-almaa-day-trip", start: "ahb", via: ["jazan"], to: "jazan", see: "abha", open: true, days: 1, photo: "rijal-terraces", second: "abha",
    en: {
      name: "Rijal Almaa day trip to Jazan", title: "Rijal Almaa day trip: Abha Airport to Jazan", h1: "Rijal Almaa day trip, from Abha Airport to Jazan", description: "Land in Abha, see the Soudah mountains and the stone village of Rijal Almaa with a private car and driver, and finish the day by the sea in Jazan.",
      intro: "From cool mountains to the warm coast in one day. You go down past the tall stone houses of Rijal Almaa, and do not drive the steep road back up.",
      times: ["Morning", "Late morning", "Midday", "Afternoon", "Evening"],
      plan: [
        ["Pickup at Abha Airport", "Your driver meets you at arrivals. Take a jacket out of your bag, because the first stop is the coldest."],
        ["The Soudah mountains", "Juniper woods and views over the edge of the plateau, on a clear morning. Some viewpoints are closed while the area is being built up."],
        ["Rijal Almaa", "Down the steep pass, slowly, to a village of about sixty stone houses. Begin at the open-air theatre, then the museum and the lanes."],
        ["Lunch, honey and coffee", "The valley is known for its honey, and the small shops let you taste. Then we leave the mountains for the coast road."],
        ["Arrival in Jazan", "The sea, warm air and fresh fish. We take you to your hotel."],
      ],
      know: [
        { h: "The road decides", p: ["Fog, rain or road works can close the pass below Soudah. Then the driver takes another road down, and we tell you if Rijal Almaa still fits. Safety comes before the plan."] },
        { h: "Bends", p: ["The way down has many of them. Tell us if somebody gets car sick or has small children along, and the driver stops more often."] },
        { h: "Clothes for two climates", p: ["Abha can be cool and foggy while the coast is hot. Wear layers, and shoes for stone steps."] },
      ],
      faqs: [
        { q: "Can we return to Abha on the same day?", a: "We plan this day to end in Jazan, because one drive down the pass is enough. To see Rijal Almaa and sleep in Abha, a local driver is the better choice." },
        { q: "Can we do it from Jazan up to Abha Airport?", a: "Yes. Choose Jazan as the start and Abha Airport as the end. Leave early, so that you are on top before the afternoon fog." },
      ],
    },
    ar: {
      name: "يوم في رجال ألمع ثم جازان", title: "جولة يوم إلى رجال ألمع: من مطار أبها إلى جازان", h1: "جولة يوم إلى رجال ألمع من مطار أبها إلى جازان", description: "اهبط في أبها وشاهد جبال السودة وقرية رجال ألمع الحجرية بسيارة خاصة مع سائق، واختم يومك على البحر في جازان.",
      intro: "من برودة الجبال إلى دفء الساحل في يوم واحد. تنزل مرورًا ببيوت رجال ألمع الحجرية العالية، ولا تحتاج إلى صعود العقبة مرة أخرى.",
      times: ["الصباح", "الضحى", "الظهر", "بعد الظهر", "المساء"],
      plan: [
        ["الاستقبال في مطار أبها", "يستقبلك السائق في صالة الوصول. أخرج سترتك من الحقيبة فأول محطة هي الأبرد."],
        ["جبال السودة", "غابات العرعر ومطلات على حافة الجبل في الصباح الصافي. وبعض المطلات مغلق خلال أعمال التطوير."],
        ["رجال ألمع", "ننزل العقبة ببطء إلى قرية فيها نحو ستين بيتًا حجريًا. ابدأ من المسرح المفتوح ثم المتحف والأزقة."],
        ["الغداء والعسل والقهوة", "يشتهر الوادي بعسله، وتتيح لك المتاجر الصغيرة التذوق. ثم نغادر الجبال إلى طريق الساحل."],
        ["الوصول إلى جازان", "بحر وهواء دافئ وسمك طازج. ونوصلك إلى فندقك."],
      ],
      know: [
        { h: "الطريق هو الذي يقرر", p: ["قد يغلق الضباب أو المطر أو أعمال الطريق العقبة أسفل السودة. عندها يسلك السائق طريق نزول آخر ونخبرك هل يبقى وقت لرجال ألمع. فالسلامة قبل البرنامج."] },
        { h: "المنعطفات", p: ["في النزول منعطفات كثيرة. أخبرنا إن كان بينكم من يصيبه دوار السيارة أو معكم أطفال صغار ليتوقف السائق أكثر."] },
        { h: "ملابس لمناخين", p: ["قد تكون أبها باردة ضبابية والساحل حارًا. البس طبقات وحذاءً يناسب الدرج الحجري."] },
      ],
      faqs: [
        { q: "هل يمكن العودة إلى أبها في اليوم نفسه؟", a: "خططنا هذا اليوم لينتهي في جازان، فنزول العقبة مرة واحدة يكفي. ومن أراد زيارة رجال ألمع والمبيت في أبها فالسائق المحلي أنسب له." },
        { q: "هل يمكن عكس الرحلة من جازان إلى مطار أبها؟", a: "نعم. اختر جازان نقطة انطلاق ومطار أبها وجهة. وانطلق مبكرًا لتصل إلى الأعلى قبل ضباب ما بعد الظهر." },
      ],
    },
  },
  {
    slug: "diriyah-and-ushaiger-day-trip", start: "ruh", via: ["qassim"], to: "qassim", see: "riyadh", open: true, days: 1, photo: "ushaiger", second: "salwa-palace",
    en: {
      name: "Diriyah and Ushaiger to Qassim", title: "Diriyah and Ushaiger day trip: Riyadh to Qassim", h1: "Diriyah and Ushaiger day trip, from Riyadh Airport to Qassim", description: "Land in Riyadh and see old Najd on the way north: the palaces of Diriyah and the village of Ushaiger by private car with driver, then your hotel in Buraydah.",
      intro: "Two faces of old Najd in one day: the royal quarter where the first Saudi state began, and a village of palms and mud brick that families still look after.",
      times: ["Morning", "Late morning", "Midday", "Afternoon", "Evening"],
      plan: [
        ["Pickup at Riyadh Airport", "Your driver meets you at arrivals. Diriyah is on the north-western side of the city, so you stay out of the worst traffic."],
        ["At-Turaif in Diriyah", "Mud-brick palaces above Wadi Hanifah, on the UNESCO list since 2010. Start in the museum inside Salwa Palace."],
        ["Lunch at Bujairi Terrace", "Restaurants across the valley with a view of the old walls. For something simpler, eat on the road."],
        ["Ushaiger heritage village", "One of the oldest towns in Najd. Walk the shaded lanes between mud-brick houses, small mosques and palm gardens."],
        ["Arrival in Buraydah", "On to Qassim and your hotel. In August and September, ask to see the date market the next morning."],
      ],
      know: [
        { h: "Book Diriyah first", p: ["Entry to At-Turaif is arranged on the official Diriyah website, and visiting times change with the season. Choose your time before you book the car, and send it to us. We do not sell tickets."] },
        { h: "Ushaiger is a detour", p: ["It lies off the direct road to Qassim, so this day is longer than the 350 km of the motorway. The extra road is counted in your price."] },
      ],
      faqs: [
        { q: "Can we end in Hail and not in Qassim?", a: "Yes, but it adds about 290 km. Spend the night in Buraydah and go on in the morning. Write it in the notes, and we price both days." },
        { q: "Can we see only Diriyah and stay in Riyadh?", a: "No, our trips always go on to another city. For Diriyah on its own, a taxi or an app is easy from any hotel in Riyadh." },
      ],
    },
    ar: {
      name: "الدرعية وأشيقر ثم القصيم", title: "جولة يوم في الدرعية وأشيقر: من الرياض إلى القصيم", h1: "جولة يوم في الدرعية وأشيقر من مطار الرياض إلى القصيم", description: "اهبط في الرياض وشاهد نجد القديمة في طريقك شمالًا: قصور الدرعية وقرية أشيقر التراثية بسيارة خاصة مع سائق، ثم فندقك في بريدة.",
      intro: "وجهان لنجد القديمة في يوم واحد: الحي الملكي الذي بدأت منه الدولة السعودية الأولى، وقرية من الطين والنخيل لا يزال أهلها يعتنون بها.",
      times: ["الصباح", "الضحى", "الظهر", "بعد الظهر", "المساء"],
      plan: [
        ["الاستقبال في مطار الرياض", "يستقبلك السائق في صالة الوصول. والدرعية في الشمال الغربي من المدينة، فتبتعد عن أشد الزحام."],
        ["حي الطريف في الدرعية", "قصور طينية فوق وادي حنيفة على قائمة اليونسكو منذ 2010. ابدأ بالمتحف داخل قصر سلوى."],
        ["الغداء في مطل البجيري", "مطاعم على الجهة المقابلة من الوادي تطل على الأسوار القديمة. ومن أراد ما هو أبسط تناول غداءه على الطريق."],
        ["قرية أشيقر التراثية", "من أقدم بلدات نجد. تجول في الأزقة المظللة بين البيوت الطينية والمساجد الصغيرة وبساتين النخيل."],
        ["الوصول إلى بريدة", "نكمل إلى القصيم وفندقك. وفي أغسطس وسبتمبر اطلب زيارة سوق التمور صباح اليوم التالي."],
      ],
      know: [
        { h: "احجز الدرعية أولًا", p: ["الدخول إلى الطريف يُرتب في الموقع الرسمي للدرعية، وتتغير أوقات الزيارة بحسب الموسم. اختر وقتك قبل حجز السيارة وأرسله إلينا. ونحن لا نبيع التذاكر."] },
        { h: "أشيقر خارج الطريق المباشر", p: ["تقع القرية بعيدًا عن الطريق المباشر إلى القصيم، فيكون اليوم أطول من 350 كم التي يقطعها الطريق السريع. والمسافة الإضافية محسوبة في سعرك."] },
      ],
      faqs: [
        { q: "هل يمكن أن تنتهي الرحلة في حائل بدل القصيم؟", a: "نعم، لكنها تزيد نحو 290 كم. فالأفضل المبيت في بريدة والمتابعة صباحًا. اكتب ذلك في الملاحظات ونحسب سعر اليومين." },
        { q: "هل يمكن زيارة الدرعية فقط والبقاء في الرياض؟", a: "لا، فرحلاتنا تنتهي دائمًا في مدينة أخرى. ولزيارة الدرعية وحدها تكفي سيارة أجرة أو تطبيق من أي فندق في الرياض." },
      ],
    },
  },
];
