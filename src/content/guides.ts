import type { Faq } from "./corridors";
import type { PhotoId } from "./photos";
import type { Locale } from "./places";

/** Places to see: name, what it is, how long to allow. */
type Sight = [name: string, text: string, time: string];
export type GuideText = {
  name: string; title: string; h1: string; description: string; intro: string; days: string; season: string; around: string;
  sights: Sight[]; plan: [when: string, what: string][]; know: { h: string; p: string[] }[]; faqs: Faq[];
  /** Only for a single sight, where the usual lines about a city do not fit. */ link?: string; getH?: string; getText?: string; ctaH?: string;
};
export type Guide = { slug: string; placeId: string; /** One sight in or near the city, not the city itself. */ outside?: boolean; photo: PhotoId; second?: PhotoId; /** Cities people come from. */ from: string[]; en: GuideText; ar: GuideText };

/** Opening hours and prices are left out on purpose: they change, and a wrong one spoils somebody's day. */
export const guides: Guide[] = [
  {
    slug: "alula", placeId: "alula", photo: "alula", second: "hejaz-station", from: ["madinah", "med", "yanbu", "hail", "tabuk", "jeddah"],
    en: {
      name: "AlUla", title: "Things to do in AlUla: Hegra, Old Town and more", h1: "Things to do in AlUla", description: "What to see in AlUla, how many days you need, when to go and how Hegra tickets work. With a two-day plan and the roads in from Madinah, Tabuk and Hail.",
      intro: "Nabataean tombs, a mud-brick old town and sandstone cliffs in one valley. Two full days cover the main sights without rushing.", days: "2 to 3 days", season: "October to April", around: "Official tours and local taxis",
      sights: [
        ["Hegra", "More than a hundred tombs cut into the rock by the Nabataeans, who also built Petra. It was the first UNESCO World Heritage Site in Saudi Arabia. You visit on an official tour with a time slot.", "Half a day"],
        ["AlUla Old Town", "A maze of several hundred mud-brick houses below a small castle, lived in until the 1980s. The restored street beside it has cafés and shops, and is at its best in the evening.", "2 hours"],
        ["Elephant Rock", "A sandstone arch about 50 metres high that looks like an elephant with its trunk to the ground. Come before sunset, when the rock turns red.", "1 to 2 hours"],
        ["Dadan and Jabal Ikmah", "The capital of kingdoms older than Hegra, with lion tombs high on the cliff, and a nearby canyon covered in ancient inscriptions.", "Half a day"],
        ["Maraya", "A concert hall covered in mirrors that seems to vanish into the desert. The outside is the attraction; going in depends on events and bookings.", "1 hour"],
      ],
      plan: [["Day 1", "Arrive in daylight and settle in. Elephant Rock before sunset, then dinner in the Old Town."], ["Day 2", "Hegra in the morning slot. Rest through the hot hours, then Dadan and Jabal Ikmah."], ["Day 3, if you have it", "Maraya and a viewpoint over the valley, then the road to Madinah, Tabuk or Hail."]],
      know: [
        { h: "Book Hegra before you book anything else", p: ["Tickets are sold for a fixed time on the official Experience AlUla website, and good slots go early in the cool season. You cannot drive your own car around inside the site. Check on the same website that the places you want are open, because some close for conservation work."] },
        { h: "When to go", p: ["From October to April the days are mild and the nights can be cold, so bring a jacket. In summer it is often above 40 degrees and tours move to the early morning and evening."] },
      ],
      faqs: [
        { q: "How many days do you need in AlUla?", a: "Two full days are enough for Hegra, the Old Town, Elephant Rock and Dadan. A third day lets you slow down or walk." },
        { q: "Can you visit AlUla as a day trip from Madinah?", a: "It is possible but tiring, with about four hours of driving each way. One night is far better, because the best light is in the early morning and late afternoon." },
        { q: "Can non-Muslims visit AlUla?", a: "Yes. AlUla and Hegra are open to everyone." },
      ],
    },
    ar: {
      name: "العُلا", title: "أماكن سياحية في العُلا: الحِجر والبلدة القديمة", h1: "أفضل الأماكن السياحية في العُلا", description: "ماذا تزور في العُلا وكم يومًا تحتاج ومتى تذهب وكيف تحجز تذاكر الحِجر، مع خطة ليومين والطرق من المدينة المنورة وتبوك وحائل.",
      intro: "مقابر نبطية وبلدة طينية قديمة وجبال رملية في وادٍ واحد. يومان كاملان يكفيان لأهم المواقع دون استعجال.", days: "من يومين إلى 3 أيام", season: "من أكتوبر إلى أبريل", around: "جولات رسمية وسيارات أجرة محلية",
      sights: [
        ["الحِجر (مدائن صالح)", "أكثر من مئة مقبرة نحتها الأنباط في الصخر، وهم بناة البتراء أيضًا. وهو أول موقع سعودي في قائمة اليونسكو للتراث العالمي. الزيارة ضمن جولة رسمية بموعد محدد.", "نصف يوم"],
        ["بلدة العُلا القديمة", "أزقة ومئات البيوت الطينية أسفل قلعة صغيرة، ظلت مسكونة حتى ثمانينيات القرن الماضي. بجوارها شارع مرمم فيه مقاهٍ ومتاجر، وأجمل أوقاته المساء.", "ساعتان"],
        ["جبل الفيل", "قوس من الحجر الرملي ارتفاعه نحو 50 مترًا يشبه فيلًا يمد خرطومه إلى الأرض. تعال قبل الغروب حين يحمرّ الصخر.", "من ساعة إلى ساعتين"],
        ["دادان وجبل عكمة", "عاصمة ممالك أقدم من الحِجر، فيها مقابر الأسود في أعلى الجبل، وبالقرب منها وادٍ تغطي صخوره نقوش قديمة.", "نصف يوم"],
        ["مرايا", "قاعة مغطاة بالمرايا تكاد تختفي في الصحراء. منظرها من الخارج هو المقصد، أما الدخول فبحسب الفعاليات والحجوزات.", "ساعة"],
      ],
      plan: [["اليوم الأول", "الوصول نهارًا والاستقرار في السكن. جبل الفيل قبل الغروب ثم العشاء في البلدة القديمة."], ["اليوم الثاني", "الحِجر في موعد صباحي. راحة وقت الحر، ثم دادان وجبل عكمة."], ["اليوم الثالث إن توفر", "مرايا وإطلالة على الوادي، ثم الطريق إلى المدينة المنورة أو تبوك أو حائل."]],
      know: [
        { h: "احجز الحِجر قبل أي شيء آخر", p: ["تُباع التذاكر بموعد محدد في الموقع الرسمي Experience AlUla، وتنفد المواعيد الجيدة مبكرًا في موسم الاعتدال. ولا يمكنك التجول بسيارتك داخل الموقع. وتأكد من الموقع نفسه أن الأماكن التي تريدها مفتوحة، فبعضها يُغلق لأعمال الترميم."] },
        { h: "متى تذهب", p: ["من أكتوبر إلى أبريل يعتدل النهار وقد يبرد الليل، فأحضر سترة. وفي الصيف تتجاوز الحرارة 40 درجة كثيرًا، وتنتقل الجولات إلى الصباح الباكر والمساء."] },
      ],
      faqs: [
        { q: "كم يومًا تحتاج في العُلا؟", a: "يومان كاملان يكفيان للحِجر والبلدة القديمة وجبل الفيل ودادان. واليوم الثالث لمن يريد الهدوء أو المشي." },
        { q: "هل يمكن زيارة العُلا في يوم واحد من المدينة المنورة؟", a: "ممكن لكنه متعب، فالقيادة نحو أربع ساعات في كل اتجاه. ليلة واحدة أفضل بكثير لأن أجمل ضوء في الصباح الباكر وآخر النهار." },
        { q: "هل العُلا مفتوحة لغير المسلمين؟", a: "نعم، العُلا والحِجر مفتوحان للجميع." },
      ],
    },
  },
  {
    slug: "taif", placeId: "taif", photo: "taif", second: "highway", from: ["makkah", "jeddah", "jed", "riyadh", "abha", "madinah"],
    en: {
      name: "Taif", title: "Things to do in Taif: roses, Al Hada, Al Shafa", h1: "Things to do in Taif", description: "What to see in Taif: the rose farms, Al Hada and Al Shafa mountains and the old souq. Best months, a two-day plan and the road up from Makkah and Jeddah.",
      intro: "The summer city of the west coast, about 1,800 metres up. People come for cool air, roses, fruit and mountain views.", days: "1 to 2 days", season: "March to October", around: "Local taxi or ride app",
      sights: [
        ["Rose farms and distilleries", "Taif's pink roses are picked at dawn and boiled into rose water and oil. The harvest runs from about late March to the end of April. Several family distilleries show visitors how it is done.", "2 hours"],
        ["Al Hada", "The edge of the mountain, with wide views over the road that winds down towards Makkah. A cable car runs from here to the valley floor.", "2 to 3 hours"],
        ["Al Shafa", "Higher and cooler than the city, with terraced farms, fruit stalls and viewpoints. Afternoons often bring cloud.", "Half a day"],
        ["Shubra Palace", "A white palace from 1905 with carved wooden windows, later turned into the city's museum.", "1 hour"],
        ["The old souq", "The market in the centre, good for rose products, honey, spices and gold. Busiest after the evening prayer.", "1 to 2 hours"],
      ],
      plan: [["Day 1", "Come up by Al Hada in the morning and stop at the viewpoints. Shubra Palace in the afternoon, the old souq at night."], ["Day 2", "A rose distillery early, in season, then lunch and fresh air in Al Shafa before you leave."]],
      know: [
        { h: "Check before you go", p: ["The Al Hada cable car and Shubra Palace both close at times for repairs. Phone or look at their pages on the day. If the mountain road at Al Hada is shut, traffic uses the longer As Sayl road."] },
        { h: "Combining Taif with Umrah", p: ["There is a miqat on both roads from Taif to Makkah, so Taif fits well before an Umrah. Tell us when you book, and time for ihram is planned in."] },
      ],
      faqs: [
        { q: "When is the rose season in Taif?", a: "Usually from late March to the end of April. The exact weeks depend on the weather each year." },
        { q: "Is one day enough for Taif?", a: "From Makkah or Jeddah, one day covers Al Hada and the old souq. Stay a night if you also want Al Shafa or the rose farms at dawn." },
        { q: "Is Taif cold in winter?", a: "Evenings are, from December to February. Bring a jacket, and expect fog or rain on the mountain roads now and then." },
      ],
    },
    ar: {
      name: "الطائف", title: "أماكن سياحية في الطائف: الورد والهدا والشفا", h1: "أفضل الأماكن السياحية في الطائف", description: "ماذا تزور في الطائف: مزارع الورد وجبال الهدا والشفا والسوق القديم. أفضل الشهور وخطة ليومين والطريق من مكة وجدة.",
      intro: "مصيف الساحل الغربي على ارتفاع نحو 1,800 متر. يقصدها الناس للهواء البارد والورد والفاكهة وإطلالات الجبال.", days: "من يوم إلى يومين", season: "من مارس إلى أكتوبر", around: "سيارة أجرة محلية أو تطبيق",
      sights: [
        ["مزارع الورد ومعامل التقطير", "يُقطف الورد الطائفي فجرًا ويُقطر لاستخراج ماء الورد ودهنه. الموسم تقريبًا من أواخر مارس إلى نهاية أبريل، وتستقبل عدة معامل عائلية الزوار.", "ساعتان"],
        ["الهدا", "حافة الجبل بإطلالات واسعة على الطريق المتعرج النازل نحو مكة. ومنها ينطلق التلفريك إلى أسفل الوادي.", "من ساعتين إلى 3 ساعات"],
        ["الشفا", "أعلى من المدينة وأبرد، فيها مدرجات زراعية وبسطات فاكهة ومطلات. وكثيرًا ما تغطيها السحب بعد الظهر.", "نصف يوم"],
        ["قصر شبرا", "قصر أبيض من عام 1905 بنوافذ خشبية منقوشة، صار لاحقًا متحف المدينة.", "ساعة"],
        ["السوق القديم", "سوق وسط البلد لمنتجات الورد والعسل والبهارات والذهب. يزدحم بعد صلاة العشاء.", "من ساعة إلى ساعتين"],
      ],
      plan: [["اليوم الأول", "الصعود من طريق الهدا صباحًا والوقوف عند المطلات. قصر شبرا بعد الظهر والسوق القديم ليلًا."], ["اليوم الثاني", "معمل ورد في الصباح الباكر خلال الموسم، ثم الغداء والهواء النقي في الشفا قبل المغادرة."]],
      know: [
        { h: "تأكد قبل الذهاب", p: ["يُغلق تلفريك الهدا وقصر شبرا أحيانًا للصيانة، فاتصل أو راجع صفحاتهما في يومك. وإذا أُغلق طريق جبل الهدا تتحول الحركة إلى طريق السيل الأطول."] },
        { h: "الطائف مع العمرة", p: ["يوجد ميقات على كلا الطريقين من الطائف إلى مكة، لذلك تناسب الطائف أن تكون قبل العمرة. أخبرنا عند الطلب لنحسب وقت الإحرام."] },
      ],
      faqs: [
        { q: "متى موسم الورد في الطائف؟", a: "عادة من أواخر مارس إلى نهاية أبريل. وتختلف الأسابيع بحسب الطقس كل عام." },
        { q: "هل يكفي يوم واحد للطائف؟", a: "من مكة أو جدة يكفي يوم للهدا والسوق القديم. وابقَ ليلة إن أردت الشفا أو مزارع الورد عند الفجر." },
        { q: "هل الطائف باردة في الشتاء؟", a: "الأمسيات باردة من ديسمبر إلى فبراير. أحضر سترة، وتوقع ضبابًا أو مطرًا على طرق الجبال أحيانًا." },
      ],
    },
  },
  {
    slug: "abha", placeId: "abha", photo: "abha", second: "rijal", from: ["jazan", "najran", "taif", "jeddah", "makkah", "riyadh"],
    en: {
      name: "Abha", title: "Things to do in Abha and the Asir mountains", h1: "Things to do in Abha and Asir", description: "What to see around Abha: Rijal Almaa stone village, the Soudah mountains, Al Habala and the old market. Best months, a three-day plan and roads in.",
      intro: "Green mountains, stone villages and cool summers above 2,000 metres. The sights are spread out, so give the region more than one day.", days: "2 to 3 days", season: "April to October", around: "Local driver or rental car",
      sights: [
        ["Rijal Almaa", "A village of tall stone houses, some up to eight storeys, trimmed with white quartz and painted shutters. It once lived from trade between Yemen and the holy cities.", "Half a day"],
        ["The Soudah mountains", "The highest ground in Saudi Arabia, at about 3,000 metres, with juniper forest and a view down to the Tihamah plain.", "Half a day"],
        ["Al Habala", "A deserted village on a ledge under a cliff, which its people used to reach by rope. The name comes from the Arabic word for rope.", "Half a day"],
        ["Al Muftaha", "The old quarter of Abha turned into an arts village, with painted walls and the geometric Asiri style called Al Qatt.", "1 to 2 hours"],
        ["The Tuesday market", "Abha's traditional market, for honey, basil garlands, silver and mountain clothing.", "1 to 2 hours"],
      ],
      plan: [["Day 1", "Arrive before the afternoon fog. Al Muftaha and the market in the centre."], ["Day 2", "Rijal Almaa in the morning, by the steep road down. Back up before dark."], ["Day 3", "Al Habala to the south-east, or the Soudah viewpoints, depending on what is open."]],
      know: [
        { h: "Ask what is open", p: ["Cable cars in Asir run by season and stop for wind or maintenance. Parts of the Soudah mountains are a building site for a new resort. Ask your hotel or the Asir tourism office before you plan a day around either."] },
        { h: "Fog and steep roads", p: ["Fog can cover the high roads within minutes, most often in the afternoon. The road down to Rijal Almaa is very steep, so go with somebody who knows it and leave in the morning."] },
      ],
      faqs: [
        { q: "What is the best month to visit Abha?", a: "June to September for cool air while the rest of the country is hot. That is also the busy season, so book rooms early. April, May and October are quieter." },
        { q: "How far is Rijal Almaa from Abha?", a: "About 45 km, and more than an hour by car because of the descent." },
        { q: "Does it rain in Abha in summer?", a: "Often, in short afternoon showers. Mornings are usually clear." },
      ],
    },
    ar: {
      name: "أبها", title: "أماكن سياحية في أبها وجبال عسير", h1: "أفضل الأماكن السياحية في أبها وعسير", description: "ماذا تزور حول أبها: قرية رجال ألمع وجبال السودة والحبلة والسوق الشعبي. أفضل الشهور وخطة لثلاثة أيام والطرق المؤدية إليها.",
      intro: "جبال خضراء وقرى حجرية وصيف بارد فوق 2,000 متر. المواقع متباعدة، فخصص للمنطقة أكثر من يوم.", days: "من يومين إلى 3 أيام", season: "من أبريل إلى أكتوبر", around: "سائق محلي أو سيارة مستأجرة",
      sights: [
        ["رجال ألمع", "قرية من بيوت حجرية عالية يصل بعضها إلى ثمانية طوابق، تزينها أحجار المرو البيضاء والنوافذ الملونة. عاشت قديمًا على التجارة بين اليمن والحرمين.", "نصف يوم"],
        ["جبال السودة", "أعلى منطقة في السعودية على ارتفاع نحو 3,000 متر، فيها غابات العرعر وإطلالة على سهل تهامة.", "نصف يوم"],
        ["الحبلة", "قرية مهجورة على حافة أسفل جرف كان أهلها يصلون إليها بالحبال، ومن هنا جاء اسمها.", "نصف يوم"],
        ["المفتاحة", "حي قديم في أبها صار قرية للفنون، بجدران ملونة ونقوش القط العسيري الهندسية.", "من ساعة إلى ساعتين"],
        ["سوق الثلاثاء", "سوق أبها الشعبي للعسل وأطواق الريحان والفضة والملابس الجبلية.", "من ساعة إلى ساعتين"],
      ],
      plan: [["اليوم الأول", "الوصول قبل ضباب بعد الظهر، ثم المفتاحة والسوق وسط المدينة."], ["اليوم الثاني", "رجال ألمع صباحًا عبر الطريق المنحدر، والعودة قبل حلول الظلام."], ["اليوم الثالث", "الحبلة في الجنوب الشرقي أو مطلات السودة، بحسب المفتوح منها."]],
      know: [
        { h: "اسأل عما هو مفتوح", p: ["يعمل التلفريك في عسير بحسب الموسم ويتوقف بسبب الرياح أو الصيانة. وأجزاء من جبال السودة موقع بناء لمنتجع جديد. اسأل فندقك أو مكتب السياحة في عسير قبل أن تخصص يومًا لأي منهما."] },
        { h: "الضباب والطرق المنحدرة", p: ["قد يغطي الضباب الطرق العالية خلال دقائق، وغالبًا بعد الظهر. وطريق النزول إلى رجال ألمع شديد الانحدار، فاذهب مع من يعرفه وانطلق صباحًا."] },
      ],
      faqs: [
        { q: "ما أفضل شهر لزيارة أبها؟", a: "من يونيو إلى سبتمبر للجو البارد حين تشتد الحرارة في بقية المملكة. وهو أيضًا موسم الزحام فاحجز السكن مبكرًا. أما أبريل ومايو وأكتوبر فأهدأ." },
        { q: "كم تبعد رجال ألمع عن أبها؟", a: "نحو 45 كم، وأكثر من ساعة بالسيارة بسبب المنحدر." },
        { q: "هل تمطر في أبها صيفًا؟", a: "كثيرًا، على شكل زخات قصيرة بعد الظهر. والصباح صافٍ في الغالب." },
      ],
    },
  },
  {
    slug: "madinah", placeId: "madinah", photo: "madinah", second: "madinah-umbrellas", from: ["makkah", "jed", "jeddah", "yanbu", "alula", "qassim", "hail", "riyadh"],
    en: {
      name: "Madinah", title: "Places to visit in Madinah: a visitor's guide", h1: "Places to visit in Madinah", description: "The Prophet's Mosque, Quba, Uhud, Qiblatain and the Hejaz Railway: what to see in Madinah, how the Rawdah permit works and a two-day plan.",
      intro: "The second holy city, calmer than Makkah and easy to walk around the mosque. Most visitors stay two or three nights before or after Umrah.", days: "2 to 3 days", season: "November to March", around: "On foot, bus or local taxi",
      sights: [
        ["The Prophet's Mosque", "The heart of the city, with the green dome and the great umbrellas that open in the courtyards by day. The Rawdah inside is visited by permit.", "Several visits"],
        ["Quba Mosque", "The first mosque in Islam, a few kilometres south of the Prophet's Mosque. A walking path joins the two.", "1 to 2 hours"],
        ["Mount Uhud", "The site of the battle of 625 and the graves of the martyrs, on the north side of the city.", "1 to 2 hours"],
        ["Qiblatain Mosque", "The mosque of the two prayer directions, where the qibla changed from Jerusalem to Makkah.", "30 minutes"],
        ["Hejaz Railway Station", "The end of the Ottoman line from Damascus, completed in 1908, with a museum in the old station.", "1 to 2 hours"],
      ],
      plan: [["Day 1", "Settle in near the mosque and keep the day for prayer. Go to the courtyards at sunset, when the umbrellas close."], ["Day 2", "Quba early in the morning, then Uhud and Qiblatain before the heat. The railway station in the late afternoon."], ["Day 3, if you have it", "Your Rawdah slot if it falls today, dates from the market, then the road to Makkah."]],
      know: [
        { h: "The Rawdah needs a permit", p: ["Visits to the Rawdah are booked in the official Nusuk app, with separate times for men and women. Slots fill quickly in Ramadan and school holidays, so book as soon as your dates are fixed."] },
        { h: "Who may visit", p: ["The Prophet's Mosque and the central Haram area are for Muslims. Signs on the roads show where the area begins. Other parts of the city are open to everyone."] },
      ],
      faqs: [
        { q: "How many days should I spend in Madinah?", a: "Two nights give time for the mosque, Quba and Uhud. Many pilgrims stay three or more to pray longer." },
        { q: "How do I get a Rawdah permit?", a: "Through the official Nusuk app, free of charge. Be careful with anyone who offers to sell you one." },
        { q: "Can you take me to Quba and Uhud?", a: "We do not run tours inside the city. If you travel with us from Madinah to Makkah, you can ask for one stop such as Quba on the way out." },
      ],
    },
    ar: {
      name: "المدينة المنورة", title: "أماكن للزيارة في المدينة المنورة: دليل الزائر", h1: "أماكن للزيارة في المدينة المنورة", description: "المسجد النبوي وقباء وأُحد والقبلتان وسكة حديد الحجاز: ماذا تزور في المدينة المنورة وكيف تحصل على تصريح الروضة، مع خطة ليومين.",
      intro: "أهدأ من مكة ويسهل المشي فيها حول المسجد النبوي. يبقى معظم الزوار ليلتين أو ثلاثًا قبل العمرة أو بعدها.", days: "من يومين إلى 3 أيام", season: "من نوفمبر إلى مارس", around: "مشيًا أو بالحافلة أو سيارة أجرة محلية",
      sights: [
        ["المسجد النبوي", "قلب المدينة بقبته الخضراء والمظلات الكبيرة التي تُفتح في الساحات نهارًا. وزيارة الروضة الشريفة تكون بتصريح.", "زيارات متعددة"],
        ["مسجد قباء", "أول مسجد في الإسلام، على بعد بضعة كيلومترات جنوب المسجد النبوي، ويصل بينهما ممشى.", "من ساعة إلى ساعتين"],
        ["جبل أُحد", "موقع الغزوة في السنة الثالثة للهجرة ومقبرة الشهداء، شمال المدينة.", "من ساعة إلى ساعتين"],
        ["مسجد القبلتين", "المسجد الذي ارتبط بتحويل القبلة من بيت المقدس إلى مكة.", "30 دقيقة"],
        ["محطة سكة حديد الحجاز", "نهاية الخط العثماني القادم من دمشق والمكتمل عام 1908، وفي المحطة القديمة متحف.", "من ساعة إلى ساعتين"],
      ],
      plan: [["اليوم الأول", "الاستقرار قرب المسجد وتخصيص اليوم للصلاة. واذهب إلى الساحات عند الغروب حين تُغلق المظلات."], ["اليوم الثاني", "قباء في الصباح الباكر، ثم أُحد والقبلتان قبل اشتداد الحر. ومحطة الحجاز في آخر النهار."], ["اليوم الثالث إن توفر", "موعد الروضة إن كان في هذا اليوم، وشراء التمر من السوق، ثم الطريق إلى مكة."]],
      know: [
        { h: "الروضة الشريفة تحتاج إلى تصريح", p: ["تُحجز زيارة الروضة في تطبيق نُسك الرسمي بأوقات منفصلة للرجال والنساء. وتمتلئ المواعيد سريعًا في رمضان والإجازات، فاحجز فور تحديد تاريخك."] },
        { h: "من يمكنه الزيارة", p: ["المسجد النبوي ومنطقة الحرم المركزية للمسلمين، وتبين اللوحات على الطرق بداية المنطقة. وبقية المدينة مفتوحة للجميع."] },
      ],
      faqs: [
        { q: "كم يومًا أقضي في المدينة المنورة؟", a: "ليلتان تكفيان للمسجد النبوي وقباء وأُحد. ويبقى كثير من المعتمرين ثلاث ليالٍ أو أكثر." },
        { q: "كيف أحصل على تصريح الروضة؟", a: "من خلال تطبيق نُسك الرسمي مجانًا. واحذر ممن يعرض بيع التصاريح." },
        { q: "هل توصلوننا إلى قباء وأُحد؟", a: "لا ننظم جولات داخل المدينة. لكن إذا سافرت معنا من المدينة إلى مكة يمكنك طلب توقف واحد مثل قباء عند الخروج." },
      ],
    },
  },
  {
    slug: "bahrain", placeId: "manama", photo: "bahrain", second: "causeway", from: ["khobar", "dammam", "alahsa", "riyadh", "jeddah", "doha", "kuwait"],
    en: {
      name: "Bahrain", title: "Things to do in Bahrain: a guide from Saudi", h1: "Things to do in Bahrain", description: "What to see in Bahrain on a day trip or weekend from Saudi Arabia: the fort, Al Fateh Mosque, Muharraq and the souq. With causeway timing and a plan.",
      intro: "A small island country at the other end of the King Fahd Causeway. The main sights are close together, so even one day shows you a lot.", days: "1 to 2 days", season: "November to March", around: "Local taxi or ride app",
      sights: [
        ["Qal'at al-Bahrain", "A fort by the sea on a mound that holds four thousand years of settlement, listed by UNESCO. There is a museum beside it. Late afternoon is the best time.", "2 hours"],
        ["Bahrain National Museum", "The island's story from the Dilmun burial mounds to the pearl trade, on the waterfront in Manama.", "2 hours"],
        ["Al Fateh Grand Mosque", "One of the largest mosques in the region. Visitors of any faith are welcome outside prayer times, with modest dress, and not on Fridays.", "1 hour"],
        ["The Pearling Path in Muharraq", "A walk of about 3 km through the old pearl merchants' quarter, with restored houses and small squares, also listed by UNESCO.", "Half a day"],
        ["Bab Al Bahrain and Manama Souq", "The old gateway to the market, with spices, gold, textiles and simple places to eat behind it.", "2 hours"],
      ],
      plan: [["One day", "Cross early. National Museum and Al Fateh in the morning, lunch in the souq, the fort before sunset, then back over the causeway."], ["A second day", "Muharraq on foot in the morning. The Tree of Life in the southern desert if you have the afternoon."]],
      know: [
        { h: "Timing the causeway", p: ["Queues build on Thursday evening and Friday towards Bahrain, and on Saturday evening back to Saudi Arabia. Early morning in the middle of the week is easiest."] },
        { h: "Papers", p: ["Everybody needs a passport, or a GCC national ID, and any visa for Bahrain. Residents of Saudi Arabia should also check that their exit and re-entry permission is valid. Look at the official Bahrain eVisa website for your nationality."] },
        { h: "Summer visits", p: ["Some heritage houses in Muharraq close or shorten their hours in July and August. Check with the Bahrain culture authority before you go."] },
      ],
      faqs: [
        { q: "Can you visit Bahrain from Saudi Arabia in one day?", a: "Yes. From Al Khobar or Dammam it is a common day trip. Leave early and allow time for both border checks." },
        { q: "Can non-Muslims visit Al Fateh Mosque?", a: "Yes, outside prayer times and not on Fridays. The mosque lends clothing to visitors who need it." },
        { q: "Will the car take us around Bahrain?", a: "No. We bring you to your address in Bahrain and collect you for the way back. Inside the country, use a local taxi." },
      ],
    },
    ar: {
      name: "البحرين", title: "أماكن سياحية في البحرين: دليل القادم من السعودية", h1: "أفضل الأماكن السياحية في البحرين", description: "ماذا تزور في البحرين في يوم أو عطلة من السعودية: القلعة وجامع الفاتح والمحرق والسوق، مع أوقات الجسر وخطة جاهزة.",
      intro: "دولة صغيرة في الطرف الآخر من جسر الملك فهد. أهم المواقع متقاربة، فحتى يوم واحد يريك الكثير.", days: "من يوم إلى يومين", season: "من نوفمبر إلى مارس", around: "سيارة أجرة محلية أو تطبيق",
      sights: [
        ["قلعة البحرين", "قلعة على البحر فوق تل يحمل آثار أربعة آلاف سنة من السكن، مدرجة في قائمة اليونسكو، وبجوارها متحف. أفضل وقت لها آخر النهار.", "ساعتان"],
        ["متحف البحرين الوطني", "قصة الجزيرة من مدافن دلمون إلى تجارة اللؤلؤ، على الواجهة البحرية في المنامة.", "ساعتان"],
        ["جامع الفاتح", "من أكبر المساجد في المنطقة. يرحب بالزوار من كل الأديان خارج أوقات الصلاة بملابس محتشمة، وليس يوم الجمعة.", "ساعة"],
        ["طريق اللؤلؤ في المحرق", "ممشى نحو 3 كم في حي تجار اللؤلؤ القديم بين بيوت مرممة وساحات صغيرة، وهو أيضًا في قائمة اليونسكو.", "نصف يوم"],
        ["باب البحرين وسوق المنامة", "مدخل السوق القديم، وخلفه البهارات والذهب والأقمشة ومطاعم شعبية.", "ساعتان"],
      ],
      plan: [["يوم واحد", "اعبر الجسر مبكرًا. المتحف الوطني وجامع الفاتح صباحًا، والغداء في السوق، والقلعة قبل الغروب، ثم العودة عبر الجسر."], ["يوم ثانٍ", "المحرق مشيًا في الصباح. وشجرة الحياة في صحراء الجنوب إن توفر وقت بعد الظهر."]],
      know: [
        { h: "توقيت الجسر", p: ["يزدحم الجسر مساء الخميس ويوم الجمعة نحو البحرين، ومساء السبت عائدًا إلى السعودية. والصباح الباكر وسط الأسبوع أسهل الأوقات."] },
        { h: "الوثائق", p: ["يحتاج كل مسافر إلى جواز سفر أو هوية وطنية لمواطني الخليج، وإلى تأشيرة البحرين إن لزمت. وعلى المقيمين في السعودية التأكد من سريان تأشيرة الخروج والعودة. راجع موقع التأشيرة الإلكترونية الرسمي للبحرين بحسب جنسيتك."] },
        { h: "الزيارة صيفًا", p: ["تُغلق بعض البيوت التراثية في المحرق أو تقلص ساعاتها في يوليو وأغسطس. تأكد من هيئة البحرين للثقافة والآثار قبل الذهاب."] },
      ],
      faqs: [
        { q: "هل يمكن زيارة البحرين من السعودية في يوم واحد؟", a: "نعم، وهي رحلة يومية شائعة من الخبر أو الدمام. انطلق مبكرًا واحسب وقت الإجراءات عند الحدود." },
        { q: "هل يستطيع غير المسلمين زيارة جامع الفاتح؟", a: "نعم، خارج أوقات الصلاة وليس يوم الجمعة. ويعير الجامع الزوار ملابس مناسبة عند الحاجة." },
        { q: "هل تتجول بنا السيارة داخل البحرين؟", a: "لا. نوصلك إلى عنوانك في البحرين ونأخذك عند العودة. وداخل البلد استخدم سيارة أجرة محلية." },
      ],
    },
  },
  {
    slug: "dubai", placeId: "dubai", photo: "dubai", second: "dubai-night", from: ["riyadh", "dammam", "alahsa", "doha", "manama", "jeddah"],
    en: {
      name: "Dubai", title: "Things to do in Dubai: a guide for first visits", h1: "Things to do in Dubai", description: "What to see in Dubai, from Burj Khalifa to the old Creek. A three-day plan, the best months, and how to get there by road from Riyadh, Dammam or Doha.",
      intro: "Two cities in one: the old trading port on the Creek, and the towers along the coast. Three days let you see both.", days: "3 to 4 days", season: "November to March", around: "Metro, tram and local taxi",
      sights: [
        ["Burj Khalifa and the fountain", "At 828 metres, the tallest building in the world. Tickets for the viewing decks are sold by time, and sunset goes first. The fountain show at its foot can be watched for free.", "Half a day"],
        ["Al Fahidi and the Creek", "Lanes of old wind-tower houses with small museums and cafés. From here a wooden abra crosses the water for a small coin.", "2 to 3 hours"],
        ["The Gold and Spice Souqs", "The old markets of Deira, on the other side of the Creek. Bargaining is expected. Best in the late afternoon.", "1 to 2 hours"],
        ["Museum of the Future", "The ring-shaped building covered in Arabic calligraphy, with exhibits about life in the coming decades. Book ahead.", "2 to 3 hours"],
        ["Palm Jumeirah and the beach", "The island shaped like a palm tree, with viewpoints, restaurants and a water park. The public beaches are nearby.", "Half a day"],
      ],
      plan: [["Day 1", "Al Fahidi in the morning, the abra to Deira, and the souqs. An easy evening by the Creek."], ["Day 2", "Museum of the Future, then Dubai Mall, Burj Khalifa before sunset and the fountain after dark."], ["Day 3", "The beach and Palm Jumeirah, or a desert evening with a local operator."]],
      know: [
        { h: "Driving or flying from Saudi Arabia", p: ["From Dammam or Al Ahsa the road is a day's drive through the Al Batha and Al Ghuwaifat border. From Riyadh it is a very long day. From Jeddah most people should fly. Our trip planner compares them for your group."] },
        { h: "Book the famous ones", p: ["Burj Khalifa and the Museum of the Future sell out on weekends and holidays. Buy from their own websites a few days ahead."] },
      ],
      faqs: [
        { q: "How many days are enough for Dubai?", a: "Three full days cover the old town, the towers and the beach. Add one for the desert or for Abu Dhabi." },
        { q: "Is Dubai too hot in summer?", a: "From June to September it is often above 40 degrees and humid. Malls and museums are cooled, but walking outside is hard in the middle of the day." },
        { q: "Do I need a visa for Dubai as a resident of Saudi Arabia?", a: "That depends on your nationality and residence permit. Check the official UAE government website before you book." },
      ],
    },
    ar: {
      name: "دبي", title: "أماكن سياحية في دبي: دليل الزيارة الأولى", h1: "أفضل الأماكن السياحية في دبي", description: "ماذا تزور في دبي من برج خليفة إلى الخور القديم. خطة لثلاثة أيام وأفضل الشهور وكيف تصل برًا من الرياض أو الدمام أو الدوحة.",
      intro: "مدينتان في مدينة: ميناء التجارة القديم على الخور، والأبراج على الساحل. ثلاثة أيام تكفي لرؤية الاثنتين.", days: "من 3 إلى 4 أيام", season: "من نوفمبر إلى مارس", around: "المترو والترام وسيارات الأجرة المحلية",
      sights: [
        ["برج خليفة والنافورة", "أعلى مبنى في العالم بارتفاع 828 مترًا. تُباع تذاكر المطل بحسب الوقت وتنفد مواعيد الغروب أولًا. أما عرض النافورة أسفله فمشاهدته مجانية.", "نصف يوم"],
        ["الفهيدي والخور", "أزقة بيوت البراجيل القديمة وفيها متاحف صغيرة ومقاهٍ. ومنها تعبر العبرة الخشبية الخور بأجرة زهيدة.", "من ساعتين إلى 3 ساعات"],
        ["سوق الذهب وسوق التوابل", "أسواق ديرة القديمة على الضفة الأخرى من الخور. المساومة معتادة، وأفضل وقت آخر النهار.", "من ساعة إلى ساعتين"],
        ["متحف المستقبل", "المبنى الحلقي المغطى بالخط العربي، ومعارضه عن الحياة في العقود القادمة. احجز مسبقًا.", "من ساعتين إلى 3 ساعات"],
        ["نخلة جميرا والشاطئ", "جزيرة على شكل نخلة فيها مطلات ومطاعم وحديقة مائية، والشواطئ العامة قريبة منها.", "نصف يوم"],
      ],
      plan: [["اليوم الأول", "الفهيدي صباحًا ثم العبرة إلى ديرة والأسواق، ومساء هادئ على الخور."], ["اليوم الثاني", "متحف المستقبل ثم دبي مول، وبرج خليفة قبل الغروب، والنافورة بعد حلول الظلام."], ["اليوم الثالث", "الشاطئ ونخلة جميرا، أو أمسية في الصحراء مع منظم محلي."]],
      know: [
        { h: "بالسيارة أم بالطائرة من السعودية", p: ["من الدمام أو الأحساء الطريق مسيرة يوم عبر منفذي البطحاء والغويفات. ومن الرياض يوم طويل جدًا. ومن جدة الطائرة أنسب لمعظم الناس. ويقارن مخطط الرحلات لدينا بينها بحسب مجموعتك."] },
        { h: "احجز المواقع المشهورة", p: ["تنفد تذاكر برج خليفة ومتحف المستقبل في عطلات نهاية الأسبوع والإجازات. اشترها من موقعيهما قبل الزيارة بأيام."] },
      ],
      faqs: [
        { q: "كم يومًا يكفي لدبي؟", a: "ثلاثة أيام كاملة تكفي للمدينة القديمة والأبراج والشاطئ. وأضف يومًا للصحراء أو لأبوظبي." },
        { q: "هل دبي حارة جدًا في الصيف؟", a: "من يونيو إلى سبتمبر تتجاوز الحرارة 40 درجة كثيرًا مع رطوبة. المراكز والمتاحف مكيفة، لكن المشي في الخارج صعب وقت الظهيرة." },
        { q: "هل يحتاج المقيم في السعودية إلى تأشيرة لدبي؟", a: "يعتمد ذلك على جنسيتك وإقامتك. راجع الموقع الحكومي الرسمي لدولة الإمارات قبل الحجز." },
      ],
    },
  },
  {
    slug: "edge-of-the-world", placeId: "riyadh", outside: true, photo: "edge", second: "edge-walk", from: ["dammam", "alahsa", "qassim", "hail", "manama", "jeddah"],
    en: {
      name: "Edge of the World", title: "Edge of the World, Riyadh: how to get there and tips", h1: "Edge of the World near Riyadh: a visitor's guide", description: "Where the Edge of the World is, how to get there from Riyadh, why you need a 4x4, the best months and time of day, and what to bring to the cliffs.",
      intro: "Cliffs about 300 metres high, some 100 km north-west of Riyadh, with a flat desert plain below as far as you can see. In Arabic the mountain is Jebel Fihrayn.", days: "Half a day from Riyadh", season: "November to February", around: "4x4 only on the last part",
      link: "Guide to the Edge of the World", getH: "Getting to Riyadh by private car", getText: "We drive you from your city to your hotel in Riyadh, and onwards when you leave. We do not drive to the Edge of the World itself: the last part needs a 4x4 and a driver who knows the track, so book it with a local tour operator.", ctaH: "Coming to Riyadh by road?",
      sights: [
        ["The main viewpoint", "Narrow towers of rock stand out from the cliff, and the plain below was once a sea bed. It is part of the Tuwaiq escarpment, which runs for about 800 km through central Arabia.", "1 to 2 hours"],
        ["The walk to the edge", "From the place where cars stop it is a short walk over loose, uneven rock. The paths are not fenced, so keep well back from the drop and hold children by the hand.", "15 minutes each way"],
        ["Fossils in the rock", "Look down as well as out. Shells and corals from the ancient sea can be seen in the stone. Please leave them where they are.", "On the way"],
        ["Diriyah on the same side of the city", "The mud-brick district of At-Turaif is a UNESCO World Heritage Site on the north-west edge of Riyadh. It fits a morning before an afternoon at the cliffs.", "2 to 3 hours"],
      ],
      plan: [["Early afternoon", "Leave Riyadh with a full tank, water and an offline map. The paved road goes north-west past Al Uyaynah."], ["Mid-afternoon", "The unpaved track. It is slow, and many people need 45 to 60 minutes for it."], ["Before sunset", "Walk to the viewpoint while the light is good, and choose your place away from the edge."], ["After sunset", "Go back to the car before it is fully dark. The track is much harder to follow at night, so stay with your guide or group."]],
      know: [
        { h: "Do you need a ticket or a permit?", p: ["Visit Saudi lists it as a place without tickets. Visitors have still reported gates and signs on some of the tracks, and these change without notice. Ask a tour operator who goes there every week, or read reviews from the last few weeks, before you set off."] },
        { h: "Why a normal car is not enough", p: ["The last stretch is rock and sand. Sedans get stuck or damaged there, and nobody is waiting nearby to help. Phone signal often drops on the track too. Go on a tour, or with friends in more than one 4x4."] },
        { h: "What to bring", p: ["Two to three litres of water each, food, closed shoes with grip, a torch and a warm layer for winter evenings. There are no shops or toilets at the cliffs, so take all your rubbish home. Do not go after rain, when the valleys can flood."] },
      ],
      faqs: [
        { q: "How far is the Edge of the World from Riyadh?", a: "About 100 km north-west. Most people need 1.5 to 2 hours each way, because the last part is a slow track." },
        { q: "Does SaudiTaxiKSA drive to the Edge of the World?", a: "No. Our cars run between cities on paved roads. We can bring you to Riyadh from another city, and take you on afterwards. For the cliffs, book a local 4x4 tour." },
        { q: "Is sunrise or sunset better?", a: "Sunset is the popular choice, because the sun goes down over the plain in front of you. Sunrise is quieter, but it means driving the track in the dark." },
        { q: "Is it suitable for children and older people?", a: "The track is bumpy, the ground is uneven and the cliffs are not fenced. It can work with care for older children. For anyone who is unsteady on their feet, Diriyah is a better outing." },
      ],
    },
    ar: {
      name: "حافة العالم", title: "حافة العالم في الرياض: كيف تصل إليها وأهم النصائح", h1: "حافة العالم قرب الرياض: دليل الزائر", description: "أين تقع حافة العالم وكيف تصل إليها من الرياض، ولماذا تحتاج إلى سيارة دفع رباعي، وأفضل الشهور وأوقات اليوم، وما تأخذه معك إلى المطل.",
      intro: "منحدرات ارتفاعها نحو 300 متر على بعد نحو 100 كم شمال غرب الرياض، وتحتها سهل صحراوي يمتد إلى آخر البصر. واسم الجبل فهرين.", days: "نصف يوم من الرياض", season: "من نوفمبر إلى فبراير", around: "دفع رباعي فقط في الجزء الأخير",
      link: "دليل زيارة حافة العالم", getH: "الوصول إلى الرياض بسيارة خاصة", getText: "نوصلك من مدينتك إلى فندقك في الرياض، ثم إلى وجهتك التالية عند المغادرة. ولا نذهب إلى حافة العالم نفسها، فالجزء الأخير يحتاج إلى سيارة دفع رباعي وسائق يعرف الطريق، لذلك احجزها مع منظم رحلات محلي.", ctaH: "قادم إلى الرياض برًا؟",
      sights: [
        ["المطل الرئيسي", "أعمدة صخرية ضيقة تبرز من الجرف، والسهل تحتها كان قاع بحر قديم. وهو جزء من جبال طويق الممتدة نحو 800 كم في وسط الجزيرة العربية.", "من ساعة إلى ساعتين"],
        ["المشي إلى الحافة", "من مكان وقوف السيارات مشي قصير على صخور مفككة وغير مستوية. لا توجد حواجز، فابتعد عن الحافة وأمسك بأيدي الأطفال.", "15 دقيقة في كل اتجاه"],
        ["الأحافير في الصخر", "انظر إلى الأرض أيضًا، ففي الحجر أصداف ومرجان من البحر القديم. اتركها في مكانها من فضلك.", "في الطريق"],
        ["الدرعية في الجهة نفسها من المدينة", "حي الطريف الطيني موقع مسجل في قائمة اليونسكو للتراث العالمي على الطرف الشمالي الغربي للرياض. يناسب الصباح قبل قضاء العصر عند المطل.", "من ساعتين إلى 3 ساعات"],
      ],
      plan: [["بعد الظهر", "انطلق من الرياض بخزان وقود ممتلئ وماء وخريطة محفوظة دون إنترنت. يتجه الطريق المعبد شمال غرب مرورًا بالعيينة."], ["العصر", "الطريق غير المعبد. وهو بطيء ويحتاج كثيرون إلى 45 حتى 60 دقيقة لقطعه."], ["قبل الغروب", "امشِ إلى المطل والضوء جيد، واختر مكانك بعيدًا عن الحافة."], ["بعد الغروب", "عد إلى السيارة قبل حلول الظلام التام. تتبع الطريق ليلًا أصعب بكثير، فابقَ مع المرشد أو المجموعة."]],
      know: [
        { h: "هل تحتاج إلى تذكرة أو تصريح؟", p: ["يذكر موقع روح السعودية أن المكان لا يحتاج إلى تذاكر. ومع ذلك تحدث زوار عن بوابات ولوحات على بعض الطرق، وهي تتغير دون إعلان. اسأل منظم رحلات يذهب كل أسبوع أو اقرأ تقييمات الأسابيع الأخيرة قبل الانطلاق."] },
        { h: "لماذا لا تكفي السيارة العادية", p: ["الجزء الأخير صخور ورمال، وتعلق فيه سيارات السيدان أو تتضرر ولا يوجد من يساعد بالقرب. وكثيرًا ما تنقطع شبكة الجوال أيضًا. اذهب مع جولة منظمة أو مع أصدقاء في أكثر من سيارة دفع رباعي."] },
        { h: "ماذا تأخذ معك", p: ["لتران إلى ثلاثة لترات من الماء للشخص، وطعام، وحذاء مغلق متين، ومصباح، وملابس دافئة لأمسيات الشتاء. لا توجد متاجر ولا دورات مياه عند المطل، فخذ نفاياتك معك. ولا تذهب بعد المطر، فقد تجري السيول في الأودية."] },
      ],
      faqs: [
        { q: "كم تبعد حافة العالم عن الرياض؟", a: "نحو 100 كم شمال غرب المدينة. يحتاج معظم الناس إلى ساعة ونصف حتى ساعتين في كل اتجاه لأن الجزء الأخير طريق بطيء." },
        { q: "هل توصل SaudiTaxiKSA إلى حافة العالم؟", a: "لا. تسير سياراتنا بين المدن على الطرق المعبدة. نوصلك إلى الرياض من مدينة أخرى ثم إلى وجهتك التالية. أما المطل فاحجز له جولة محلية بسيارة دفع رباعي." },
        { q: "أيهما أفضل: الشروق أم الغروب؟", a: "الغروب هو الخيار الشائع لأن الشمس تغيب فوق السهل أمامك. والشروق أهدأ لكنه يعني قطع الطريق غير المعبد في الظلام." },
        { q: "هل تناسب الأطفال وكبار السن؟", a: "الطريق وعر والأرض غير مستوية والمنحدرات بلا حواجز. قد تناسب الأطفال الأكبر سنًا مع الحذر. أما من يصعب عليه المشي فالدرعية أنسب له." },
      ],
    },
  },
  {
    slug: "al-masjid-an-nabawi", placeId: "madinah", outside: true, photo: "madinah-umbrellas", second: "madinah", from: ["makkah", "jed", "jeddah", "taif", "yanbu", "alula", "qassim", "riyadh"],
    en: {
      name: "Al Masjid an Nabawi", title: "Al Masjid an Nabawi, Madinah: Rawdah and visitor guide", h1: "Al Masjid an Nabawi: a guide to the Prophet's Mosque in Madinah", description: "Visiting Al Masjid an Nabawi in Madinah: the Rawdah permit in Nusuk, the green dome, the umbrellas, Al Baqi, quiet times and how to get there by car.",
      intro: "The mosque the Prophet Muhammad, peace be upon him, built in Madinah after the Hijrah in 622. It is the second holiest mosque in Islam, and the reason most people come to the city.", days: "2 to 3 days in Madinah", season: "November to March", around: "On foot from nearby hotels",
      link: "Guide to Al Masjid an Nabawi", getH: "Getting to Al Masjid an Nabawi by private car", getText: "We drive you from another city to your hotel near the mosque, and collect you there when you leave. Cars cannot stop at the gates, so the last few minutes are on foot. We do not offer rides inside Madinah.", ctaH: "Travelling to Madinah?",
      sights: [
        ["The Rawdah", "The area between the Prophet's house and his minbar, which he called a garden from the gardens of Paradise. Men and women enter at separate times, with a permit.", "A short timed slot"],
        ["The Prophet's grave and the green dome", "The green dome stands above the chamber where the Prophet, peace be upon him, is buried beside Abu Bakr and Umar. Visitors pass quietly and give their salam.", "Depends on the queue"],
        ["The courtyards and umbrellas", "Around 250 giant umbrellas shade the marble courtyards by day and fold away towards sunset. Many families sit here between Maghrib and Isha.", "As long as you like"],
        ["Al Baqi cemetery", "The oldest cemetery of Madinah, next to the mosque, where many of the Prophet's family and companions are buried. It opens only at certain times, so follow the staff at the gate.", "30 minutes"],
      ],
      plan: [["On arrival", "Check in, rest and make wudu before you walk over. Note the number of the gate you use, because the mosque is very large and the gates look alike."], ["The first evening", "Pray Maghrib and Isha in the mosque, and see the courtyards when the umbrellas are closed and the lights are on."], ["The next day", "Fajr in the mosque, then Al Baqi if it is open. Go to your Rawdah slot early, with the permit ready on your phone."], ["Before you leave", "A last prayer, then the road. If you go on to Makkah for Umrah, you enter ihram at Dhul Hulaifah on the way out."]],
      know: [
        { h: "How to book the Rawdah", p: ["Permits are free and come only from the official Nusuk app or website, for a fixed date and time. Guides report that a normal permit can be issued once in 365 days, and that extra places sometimes appear for people already near the mosque. The rules and hours change, so trust what the app shows you."] },
        { h: "Quieter times", p: ["The mosque is busiest in Ramadan, around Hajj, on Fridays and in school holidays. Mid-morning, between Fajr and Dhuhr, is usually calmer. Come early for the five prayers if you want a place inside."] },
        { h: "Dress and manners", p: ["Wear modest, loose clothes and shoes that are easy to take off, and carry a small bag for them. Keep your voice low and your phone silent. Men and women have separate prayer areas, so agree on a meeting point outside."] },
        { h: "Elderly visitors and wheelchairs", p: ["The mosque and courtyards are flat, but the distances are long. Choose a hotel close to the side you will use, and ask the staff inside about wheelchairs. If you bring your own, mention it when you book the car."] },
      ],
      faqs: [
        { q: "Do I need a permit to pray in Al Masjid an Nabawi?", a: "No. The mosque is open to Muslims for prayer without a booking. Only the visit to the Rawdah needs a permit from Nusuk." },
        { q: "Do I need ihram to visit the Prophet's Mosque?", a: "No. Visiting the mosque is not part of Umrah and needs no ihram. You need it only if you travel on to Makkah for Umrah or Hajj." },
        { q: "Can non-Muslims visit Al Masjid an Nabawi?", a: "The mosque and the central Haram area are for Muslims. Other parts of Madinah are open to everyone, and road signs show where the area begins." },
        { q: "How far is the mosque from Madinah Airport?", a: "About 20 km. That is a ride inside the city, so use a taxi, a bus or an app. We drive from other cities and airports, such as Jeddah and Yanbu." },
      ],
    },
    ar: {
      name: "المسجد النبوي", title: "المسجد النبوي: دليل الزائر وتصريح الروضة الشريفة", h1: "المسجد النبوي الشريف في المدينة المنورة: دليل الزائر", description: "زيارة المسجد النبوي في المدينة المنورة: تصريح الروضة في تطبيق نُسك والقبة الخضراء والمظلات والبقيع والأوقات الأهدأ وكيف تصل بالسيارة.",
      intro: "المسجد الذي بناه النبي محمد صلى الله عليه وسلم في المدينة بعد الهجرة عام 622م. وهو ثاني أقدس مسجد في الإسلام، ومن أجله يأتي معظم الزوار إلى المدينة.", days: "من يومين إلى 3 أيام في المدينة", season: "من نوفمبر إلى مارس", around: "مشيًا من الفنادق القريبة",
      link: "دليل زيارة المسجد النبوي", getH: "الوصول إلى المسجد النبوي بسيارة خاصة", getText: "نوصلك من مدينة أخرى إلى فندقك قرب المسجد ونأخذك منه عند المغادرة. لا يمكن للسيارات الوقوف عند الأبواب، فتكون الدقائق الأخيرة مشيًا. ولا نقدم رحلات داخل المدينة المنورة.", ctaH: "مسافر إلى المدينة المنورة؟",
      sights: [
        ["الروضة الشريفة", "ما بين بيت النبي صلى الله عليه وسلم ومنبره، وقد وصفها بأنها روضة من رياض الجنة. يدخل الرجال والنساء في أوقات منفصلة وبتصريح.", "موعد قصير محدد"],
        ["القبر الشريف والقبة الخضراء", "تعلو القبة الخضراء الحجرة التي دُفن فيها النبي صلى الله عليه وسلم وإلى جانبه أبو بكر وعمر رضي الله عنهما. يمر الزوار بهدوء ويسلّمون.", "حسب الزحام"],
        ["الساحات والمظلات", "نحو 250 مظلة عملاقة تظلل الساحات الرخامية نهارًا وتُطوى قرب الغروب. وتجلس فيها عائلات كثيرة بين المغرب والعشاء.", "كما تشاء"],
        ["مقبرة البقيع", "أقدم مقابر المدينة، بجوار المسجد، وفيها كثير من آل البيت والصحابة رضي الله عنهم. تُفتح في أوقات محددة فقط، فاتبع تعليمات الموظفين عند البوابة.", "30 دقيقة"],
      ],
      plan: [["عند الوصول", "استلم غرفتك واسترح وتوضأ قبل الذهاب إلى المسجد. واحفظ رقم الباب الذي دخلت منه، فالمسجد كبير جدًا والأبواب متشابهة."], ["المساء الأول", "صلِّ المغرب والعشاء في المسجد، وشاهد الساحات بعد طي المظلات وإضاءة الأنوار."], ["اليوم التالي", "صلاة الفجر في المسجد ثم البقيع إن كان مفتوحًا. واذهب إلى موعد الروضة مبكرًا والتصريح جاهز في هاتفك."], ["قبل المغادرة", "صلاة أخيرة ثم الطريق. وإن كنت متجهًا إلى مكة للعمرة فإحرامك من ذي الحليفة عند الخروج من المدينة."]],
      know: [
        { h: "كيف تحجز زيارة الروضة", p: ["التصاريح مجانية ولا تصدر إلا من تطبيق نُسك الرسمي أو موقعه، بتاريخ ووقت محددين. وتذكر الأدلة أن التصريح المعتاد يصدر مرة كل 365 يومًا، وأن أماكن إضافية قد تظهر أحيانًا لمن هم قرب المسجد. تتغير القواعد والأوقات، فاعتمد على ما يظهر لك في التطبيق."] },
        { h: "الأوقات الأهدأ", p: ["يشتد الزحام في رمضان وحول موسم الحج وأيام الجمعة والإجازات المدرسية. ويكون الضحى، بين الفجر والظهر، أهدأ عادة. وتعال مبكرًا للصلوات الخمس إن أردت مكانًا في الداخل."] },
        { h: "اللباس والآداب", p: ["البس ثيابًا ساترة واسعة وحذاءً سهل الخلع، واحمل كيسًا صغيرًا له. اخفض صوتك واجعل هاتفك صامتًا. وللرجال والنساء أماكن صلاة منفصلة، فاتفقوا على نقطة لقاء في الخارج."] },
        { h: "كبار السن والكراسي المتحركة", p: ["أرض المسجد والساحات مستوية لكن المسافات طويلة. اختر فندقًا قريبًا من الجهة التي ستستخدمها، واسأل الموظفين في الداخل عن الكراسي المتحركة. وإن كان معك كرسيك فاذكره عند حجز السيارة."] },
      ],
      faqs: [
        { q: "هل أحتاج إلى تصريح للصلاة في المسجد النبوي؟", a: "لا. المسجد مفتوح للمسلمين للصلاة دون حجز. زيارة الروضة وحدها تحتاج إلى تصريح من نُسك." },
        { q: "هل تحتاج زيارة المسجد النبوي إلى إحرام؟", a: "لا. زيارة المسجد ليست من أعمال العمرة ولا تحتاج إلى إحرام. تحتاج إليه فقط إذا تابعت إلى مكة للعمرة أو الحج." },
        { q: "هل يمكن لغير المسلمين زيارة المسجد النبوي؟", a: "المسجد ومنطقة الحرم المركزية للمسلمين. وبقية المدينة المنورة مفتوحة للجميع، وتبين لوحات الطرق بداية المنطقة." },
        { q: "كم يبعد المسجد النبوي عن مطار المدينة؟", a: "نحو 20 كم، وهو مشوار داخل المدينة، فاستخدم سيارة أجرة أو الحافلة أو تطبيقًا. ونحن ننقلك من المدن والمطارات الأخرى مثل جدة وينبع." },
      ],
    },
  },
  {
    slug: "masjid-quba", placeId: "madinah", outside: true, photo: "quba", second: "quba-inside", from: ["makkah", "jed", "jeddah", "taif", "yanbu", "alula", "qassim", "riyadh"],
    en: {
      name: "Masjid Quba", title: "Masjid Quba (Quba Mosque), Madinah: visitor guide", h1: "Masjid Quba: a guide to Quba Mosque in Madinah", description: "Visiting Masjid Quba in Madinah: the first mosque in Islam, the reward of praying there, the walk from the Prophet's Mosque, quiet times and how to get there.",
      intro: "The first mosque built in Islam. The Prophet Muhammad, peace be upon him, founded it when he arrived from Makkah in the Hijrah of 622. It stands about 3 km south of the Prophet's Mosque.", days: "1 to 2 hours", season: "November to March", around: "On foot, by taxi or by bus",
      link: "Guide to Masjid Quba", getH: "Getting to Masjid Quba by private car", getText: "We drive you to Madinah from another city. When you travel with us from Madinah to Makkah, you can add one stop at Quba on the way out: choose it under stops in the booking form. We do not offer rides inside Madinah.", ctaH: "Travelling to or from Madinah?",
      sights: [
        ["The prayer hall", "Most visitors come to pray two rak'ahs here. Men and women have separate areas, so look for the signs at the entrances.", "30 minutes"],
        ["The inner courtyard", "An open court with arches on every side, shaded by a folding cover when the sun is strong.", "10 minutes"],
        ["The white domes and four minarets", "The building you see today dates from the 1980s. It is a fine sight at dusk, when the lights come on.", "15 minutes"],
        ["The walk to the Prophet's Mosque", "A walking path of about 3 km joins the two mosques. The Prophet, peace be upon him, also came to Quba on foot as well as riding.", "45 minutes each way"],
      ],
      plan: [["Before you leave the hotel", "Make wudu in your room. The hadith about the reward speaks of a person who purifies himself at home and then comes to Quba to pray."], ["Early morning", "Go after Fajr, before the heat and the tour buses. Walk there if you are able, or take a taxi."], ["At the mosque", "Pray two rak'ahs, sit for a while, and see the courtyard. Keep clear of the doors, which fill up quickly before each prayer."], ["Afterwards", "Walk or ride back to the Prophet's Mosque. If Quba is your stop on the way to Makkah, the next one is Dhul Hulaifah, where you enter ihram for Umrah."]],
      know: [
        { h: "Why Muslims pray at Quba", p: ["In a hadith recorded by Ibn Majah (1411 and 1412), the Prophet, peace be upon him, said that a prayer in Quba Mosque is like an Umrah. Al-Bukhari and Muslim record from Ibn Umar that he used to go to Quba every Saturday, walking or riding.", "Many scholars also link Quba to the verse about a mosque founded on piety from the first day (Quran 9:108). The reward does not replace the Umrah in Makkah."] },
        { h: "Quieter times", p: ["Saturday mornings are popular because of the Sunnah, and Ramadan and the weeks around Hajj are very busy. An early weekday morning is usually calmer. Allow extra time near the five daily prayers."] },
        { h: "Expansion works", p: ["In 2022 Saudi Arabia announced the largest expansion in the mosque's history, to about 50,000 square metres and room for 66,000 people. Entrances, parking and paths can change while work goes on, so follow the signs when you arrive."] },
        { h: "Dress, families and elderly visitors", p: ["Wear modest, loose clothes and shoes that are easy to take off. Agree on a meeting point outside, because men and women pray in different areas. Anyone who finds 3 km hard should go by taxi and keep the walk for the way back, which can be cut short."] },
      ],
      faqs: [
        { q: "Is praying in Masjid Quba equal to an Umrah?", a: "The hadith in Ibn Majah says a prayer there is like an Umrah in reward. It does not take the place of performing Umrah in Makkah." },
        { q: "How far is Masjid Quba from Al Masjid an Nabawi?", a: "About 3 km. The walk takes around 45 minutes at an easy pace, and a taxi takes a few minutes when the roads are clear." },
        { q: "Do I need a permit or ihram for Masjid Quba?", a: "No. You do not need ihram to pray there, and we know of no permit for it. The Nusuk permit in Madinah is for the Rawdah in the Prophet's Mosque." },
        { q: "Can we stop at Quba on the way from Madinah to Makkah?", a: "Yes. Choose Quba Mosque under stops when you book a private car from Madinah. It is counted in the price we send you, before you decide." },
      ],
    },
    ar: {
      name: "مسجد قباء", title: "مسجد قباء في المدينة المنورة: دليل الزائر وفضل الصلاة فيه", h1: "مسجد قباء في المدينة المنورة: دليل الزائر", description: "زيارة مسجد قباء في المدينة المنورة: أول مسجد في الإسلام وفضل الصلاة فيه والممشى من المسجد النبوي والأوقات الأهدأ وكيف تصل إليه.",
      intro: "أول مسجد بُني في الإسلام. أسسه النبي محمد صلى الله عليه وسلم عند قدومه من مكة في الهجرة عام 622م. ويقع على بعد نحو 3 كم جنوب المسجد النبوي.", days: "من ساعة إلى ساعتين", season: "من نوفمبر إلى مارس", around: "مشيًا أو بسيارة أجرة أو بالحافلة",
      link: "دليل زيارة مسجد قباء", getH: "الوصول إلى مسجد قباء بسيارة خاصة", getText: "نوصلك إلى المدينة المنورة من مدينة أخرى. وإذا سافرت معنا من المدينة إلى مكة يمكنك إضافة توقف واحد في قباء عند الخروج: اختره من قائمة التوقفات في نموذج الحجز. ولا نقدم رحلات داخل المدينة المنورة.", ctaH: "مسافر إلى المدينة المنورة أو منها؟",
      sights: [
        ["المصلى", "يأتي معظم الزوار لصلاة ركعتين هنا. وللرجال والنساء أماكن منفصلة، فانتبه إلى اللوحات عند المداخل.", "30 دقيقة"],
        ["الصحن الداخلي", "ساحة مفتوحة تحيط بها الأقواس من كل جانب، ويظللها غطاء قابل للطي حين تشتد الشمس.", "10 دقائق"],
        ["القباب البيضاء والمآذن الأربع", "يعود البناء الحالي إلى ثمانينيات القرن العشرين. ومنظره جميل عند الغروب حين تُضاء الأنوار.", "15 دقيقة"],
        ["الممشى إلى المسجد النبوي", "يصل بين المسجدين ممشى طوله نحو 3 كم. وكان النبي صلى الله عليه وسلم يأتي قباء ماشيًا وراكبًا.", "45 دقيقة لكل اتجاه"],
      ],
      plan: [["قبل الخروج من الفندق", "توضأ في غرفتك، فالحديث في فضل قباء يذكر من تطهّر في بيته ثم أتى المسجد فصلى فيه."], ["الصباح الباكر", "اذهب بعد الفجر قبل الحر وقبل حافلات الزوار. امشِ إن استطعت أو خذ سيارة أجرة."], ["في المسجد", "صلِّ ركعتين واجلس قليلًا وشاهد الصحن. وابتعد عن الأبواب لأنها تزدحم سريعًا قبل كل صلاة."], ["بعد الزيارة", "عد إلى المسجد النبوي مشيًا أو بالسيارة. وإن كان قباء توقفك في الطريق إلى مكة فالمحطة التالية ذو الحليفة، ومنها تُحرم للعمرة."]],
      know: [
        { h: "فضل الصلاة في مسجد قباء", p: ["روى ابن ماجه (1411 و1412) عن النبي صلى الله عليه وسلم أن الصلاة في مسجد قباء كعمرة. وروى البخاري ومسلم عن ابن عمر رضي الله عنهما أن النبي كان يأتي قباء كل سبت ماشيًا وراكبًا.", "ويربط كثير من العلماء قباء بالآية التي تذكر المسجد الذي أُسس على التقوى من أول يوم (التوبة 108). ولا يغني هذا الأجر عن أداء العمرة في مكة."] },
        { h: "الأوقات الأهدأ", p: ["يكثر الزوار صباح السبت اتباعًا للسنة، ويشتد الزحام في رمضان وحول موسم الحج. ويكون الصباح الباكر في وسط الأسبوع أهدأ عادة. وخصص وقتًا إضافيًا قرب الصلوات الخمس."] },
        { h: "أعمال التوسعة", p: ["أعلنت السعودية عام 2022 أكبر توسعة في تاريخ المسجد، لتبلغ مساحته نحو 50 ألف متر مربع ويتسع لـ 66 ألف مصلٍّ. قد تتغير المداخل والمواقف والممرات أثناء العمل، فاتبع اللوحات عند وصولك."] },
        { h: "اللباس والعائلات وكبار السن", p: ["البس ثيابًا ساترة واسعة وحذاءً سهل الخلع. واتفقوا على نقطة لقاء في الخارج لأن أماكن الرجال والنساء منفصلة. ومن يصعب عليه مشي 3 كم فليذهب بسيارة أجرة ويترك المشي للعودة، إذ يمكن اختصاره."] },
      ],
      faqs: [
        { q: "هل الصلاة في مسجد قباء تعدل عمرة؟", a: "جاء في الحديث الذي رواه ابن ماجه أن الصلاة فيه كعمرة، أي في الأجر. ولا تغني عن أداء العمرة في مكة." },
        { q: "كم يبعد مسجد قباء عن المسجد النبوي؟", a: "نحو 3 كم. يستغرق المشي قرابة 45 دقيقة على مهل، وتصل سيارة الأجرة في دقائق إذا كان الطريق سالكًا." },
        { q: "هل أحتاج إلى تصريح أو إحرام لزيارة مسجد قباء؟", a: "لا. لا تحتاج الصلاة فيه إلى إحرام، ولا نعلم بتصريح مطلوب له. أما تصريح نُسك في المدينة فهو للروضة الشريفة في المسجد النبوي." },
        { q: "هل يمكن التوقف في قباء في الطريق من المدينة إلى مكة؟", a: "نعم. اختر مسجد قباء من قائمة التوقفات عند حجز سيارة خاصة من المدينة. ويُحسب التوقف ضمن السعر الذي نرسله إليك قبل أن تقرر." },
      ],
    },
  },
  {
    slug: "king-fahd-fountain", placeId: "jeddah", outside: true, photo: "fahd-fountain", second: "fahd-fountain-night", from: ["makkah", "madinah", "med", "taif", "yanbu", "kaec", "abha", "riyadh"],
    en: {
      name: "King Fahd's Fountain", title: "King Fahd's Fountain, Jeddah: best time and where to see it", h1: "King Fahd's Fountain in Jeddah: a visitor's guide", description: "King Fahd's Fountain on the Jeddah Corniche: how high it goes, the best time and places to see it, when it is switched off and how to get to Jeddah by car.",
      intro: "The tallest fountain in the world, by Guinness World Records. It throws water from the Red Sea into the air off the Jeddah Corniche, and can be seen from much of the city.", days: "1 to 2 hours", season: "November to March", around: "Taxi or app, then on foot",
      link: "Guide to King Fahd's Fountain", getH: "Getting to King Fahd's Fountain by private car", getText: "We drive you to Jeddah from another city and take you to your hotel, and collect you there when you leave. From the hotel, a taxi or an app is best for the fountain. We do not offer rides inside Jeddah.", ctaH: "Travelling to Jeddah?",
      sights: [
        ["The fountain", "A single jet of sea water. Published heights differ, from 260 to 312 metres. It has run since 1985 and was a gift to the city from King Fahd.", "30 minutes"],
        ["The sunset view", "The sun goes down over the Red Sea behind the jet, so the sky colours first and the water follows. This is the time for photos.", "1 hour"],
        ["The lights after dark", "Hundreds of spotlights turn the water white against the night sky, and it reflects in the sea on a calm evening.", "30 minutes"],
        ["Al Hamra Corniche", "The seafront closest to the fountain, with paths and places to sit. Families come here in the evening when the air cools.", "1 hour"],
      ],
      plan: [["Late afternoon", "See the old houses of Al Balad while there is light, then take a taxi to Al Hamra Corniche."], ["Before sunset", "Be on the seafront about 45 minutes early and find a place with open water in front of you."], ["After sunset", "Stay until the spotlights are bright. Walk along the water to see the jet from another side."], ["Evening", "Dinner by the sea, then back to the hotel. Allow extra time at weekends, when the Corniche road is slow."]],
      know: [
        { h: "When the fountain is switched off", p: ["It normally runs in the evening, not all day. Guides report a stop of about three weeks each year for maintenance, and pauses in strong or southerly wind, when the spray would reach the road and buildings. The dates are not announced far ahead, so ask your hotel on the day."] },
        { h: "How to take a good photo", p: ["Stand well back: close up, the top does not fit in the picture. Put a palm tree or people in front to show the size. After dark, rest the phone on a railing so that the picture stays sharp."] },
        { h: "Cost and tickets", p: ["Watching from the public seafront is free and needs no ticket. The fountain itself stands in the water and cannot be entered."] },
        { h: "Children and elderly visitors", p: ["The seafront is flat and easy with a pushchair or wheelchair. Keep children close to you near the water and the busy road, and bring a light jacket in winter because the sea wind is cool."] },
      ],
      faqs: [
        { q: "How high is King Fahd's Fountain?", a: "Sources give between 260 and 312 metres. Guinness World Records lists it as the tallest fountain in the world." },
        { q: "What is the best time to see the fountain?", a: "From just before sunset until after dark. You see it against the coloured sky first and then lit by spotlights." },
        { q: "Is there a ticket for King Fahd's Fountain?", a: "No. You can watch it free of charge from the public seafront in Jeddah." },
        { q: "Can you take us from Makkah to see the fountain?", a: "Yes. We can drive you from Makkah to Jeddah by private car, and back if you book a return. Choose the time so that you arrive before sunset." },
      ],
    },
    ar: {
      name: "نافورة الملك فهد", title: "نافورة الملك فهد في جدة: أفضل وقت وأماكن المشاهدة", h1: "نافورة الملك فهد في جدة: دليل الزائر", description: "نافورة الملك فهد على كورنيش جدة: كم يبلغ ارتفاعها وأفضل وقت وأماكن لمشاهدتها ومتى تتوقف وكيف تصل إلى جدة بالسيارة.",
      intro: "أعلى نافورة في العالم بحسب موسوعة غينيس للأرقام القياسية. تدفع مياه البحر الأحمر إلى السماء أمام كورنيش جدة، وتُرى من أنحاء كثيرة من المدينة.", days: "من ساعة إلى ساعتين", season: "من نوفمبر إلى مارس", around: "سيارة أجرة أو تطبيق ثم مشيًا",
      link: "دليل زيارة نافورة الملك فهد", getH: "الوصول إلى نافورة الملك فهد بسيارة خاصة", getText: "نوصلك إلى جدة من مدينة أخرى حتى فندقك ونأخذك منه عند المغادرة. ومن الفندق إلى النافورة استخدم سيارة أجرة أو تطبيقًا، فنحن لا نقدم رحلات داخل جدة.", ctaH: "مسافر إلى جدة؟",
      sights: [
        ["النافورة", "عمود واحد من مياه البحر. تختلف المصادر في ارتفاعه بين 260 و312 مترًا. تعمل منذ عام 1985 وهي هدية من الملك فهد إلى المدينة.", "30 دقيقة"],
        ["منظر الغروب", "تغيب الشمس في البحر الأحمر خلف النافورة، فتتلون السماء ثم الماء. وهذا أجمل وقت للتصوير.", "ساعة"],
        ["الأضواء ليلًا", "مئات الكشافات تجعل الماء أبيض أمام سماء الليل، وينعكس على البحر في المساء الهادئ.", "30 دقيقة"],
        ["كورنيش الحمراء", "أقرب واجهة بحرية إلى النافورة، وفيها ممرات وأماكن للجلوس. تأتي إليها العائلات مساءً حين يبرد الجو.", "ساعة"],
      ],
      plan: [["آخر النهار", "شاهد البيوت القديمة في البلد قبل حلول الظلام، ثم خذ سيارة أجرة إلى كورنيش الحمراء."], ["قبل الغروب", "كن على الواجهة البحرية قبل الغروب بنحو 45 دقيقة، واختر مكانًا أمامه بحر مفتوح."], ["بعد الغروب", "ابقَ حتى تسطع الكشافات، وامشِ بمحاذاة البحر لترى النافورة من جهة أخرى."], ["المساء", "عشاء على البحر ثم العودة إلى الفندق. وخصص وقتًا إضافيًا في عطلة نهاية الأسبوع لأن طريق الكورنيش يزدحم."]],
      know: [
        { h: "متى تتوقف النافورة", p: ["تعمل عادة في المساء لا طوال اليوم. وتذكر الأدلة أنها تتوقف نحو ثلاثة أسابيع كل عام للصيانة، وعند الرياح القوية أو الجنوبية حين يصل الرذاذ إلى الطريق والمباني. ولا تُعلن المواعيد مبكرًا، فاسأل فندقك في اليوم نفسه."] },
        { h: "كيف تلتقط صورة جيدة", p: ["قف بعيدًا، فمن قرب لا تظهر القمة في الصورة. واجعل نخلة أو أشخاصًا في المقدمة ليظهر الحجم. وفي الليل أسند الهاتف إلى السياج لتبقى الصورة واضحة."] },
        { h: "التكلفة والتذاكر", p: ["المشاهدة من الواجهة البحرية العامة مجانية ولا تحتاج إلى تذكرة. والنافورة نفسها داخل البحر ولا يمكن الدخول إليها."] },
        { h: "الأطفال وكبار السن", p: ["الواجهة البحرية مستوية وسهلة لعربات الأطفال والكراسي المتحركة. أبقِ الأطفال قريبين منك عند الماء والطريق المزدحم، وأحضر سترة خفيفة في الشتاء لأن هواء البحر بارد."] },
      ],
      faqs: [
        { q: "كم يبلغ ارتفاع نافورة الملك فهد؟", a: "تذكر المصادر بين 260 و312 مترًا. وتسجلها موسوعة غينيس أعلى نافورة في العالم." },
        { q: "ما أفضل وقت لمشاهدة النافورة؟", a: "من قبيل الغروب إلى ما بعد حلول الظلام. تراها أولًا أمام ألوان السماء ثم مضاءة بالكشافات." },
        { q: "هل توجد تذكرة لنافورة الملك فهد؟", a: "لا. يمكنك مشاهدتها مجانًا من الواجهة البحرية العامة في جدة." },
        { q: "هل توصلوننا من مكة لمشاهدة النافورة؟", a: "نعم. نوصلك من مكة إلى جدة بسيارة خاصة، ونعيدك إن حجزت ذهابًا وعودة. واختر الموعد بحيث تصل قبل الغروب." },
      ],
    },
  },
  {
    slug: "jabal-al-nour", placeId: "makkah", outside: true, photo: "jabal-nour", second: "hira-cave", from: ["jed", "jeddah", "madinah", "med", "taif", "yanbu", "abha", "riyadh"],
    en: {
      name: "Jabal al-Nour", title: "Jabal al-Nour and the Cave of Hira, Makkah: visitor guide", h1: "Jabal al-Nour and the Cave of Hira in Makkah: a visitor's guide", description: "Visiting Jabal al-Nour in Makkah: the Cave of Hira, how hard the climb is, the best time to go, what to bring, the Hira Cultural District and how to get there.",
      intro: "The Mountain of Light, about 4 km northeast of Al Masjid al Haram. In the Cave of Hira near its top, the Prophet Muhammad, peace be upon him, received the first verses of the Quran.", days: "3 to 4 hours with the climb", season: "November to March", around: "Taxi or bus, then on foot",
      link: "Guide to Jabal al-Nour and the Cave of Hira", getH: "Getting to Jabal al-Nour by private car", getText: "We drive you to your hotel in Makkah from another city or from Jeddah Airport, and collect you when you leave. For the mountain itself, take a taxi or a bus from your hotel. We do not offer rides inside Makkah.", ctaH: "Travelling to Makkah?",
      sights: [
        ["The Cave of Hira", "A small opening between large rocks, with room for only a few people. The Prophet, peace be upon him, used to withdraw here to worship before the revelation began.", "Depends on the queue"],
        ["The climb", "A steep path with many steps; guides count from 1,200 to 1,750. There is little shade, so take it slowly and rest often.", "30 to 90 minutes up"],
        ["The view from the top", "Makkah spreads out below, with the clock tower beside Al Masjid al Haram in the distance on a clear day.", "20 minutes"],
        ["Hira Cultural District", "A visitor area at the foot of the mountain, with an exhibition about the revelation and a museum of the Quran. A good choice for anyone who does not climb.", "1 to 2 hours"],
      ],
      plan: [["The evening before", "Sleep early, charge your phone and pack water. Check the Hira Cultural District website for hours and for any change to the path."], ["After Fajr", "Take a taxi to the foot of the mountain and start while it is cool. In the warm months, do not climb in the middle of the day."], ["At the top", "Wait your turn at the cave, keep the visit short, and hold on to children near the edges."], ["On the way down", "Go slowly, because tired legs slip on the steps. See the exhibition at the bottom before you return to the hotel."]],
      know: [
        { h: "Why the mountain matters", p: ["Al-Bukhari records from Aisha that the Prophet, peace be upon him, used to worship alone in the Cave of Hira until the angel Jibril came to him there. The first words revealed were the opening verses of Surah Al-Alaq: Read, in the name of your Lord (Quran 96:1 to 5). This was around the year 610."] },
        { h: "Is the climb part of Umrah or Hajj?", p: ["No. The rites of Umrah and Hajj do not include Jabal al-Nour, and your Umrah is complete without it. People go to see where the revelation began. If you are short of time or strength, keep it for the prayers in the Haram."] },
        { h: "Who should not climb", p: ["The path is hard for anyone with heart, breathing or knee trouble, for late pregnancy and for small children. It is not suitable for wheelchairs. A cable car has been announced, but we could not confirm that it is open, so do not plan your day around it."] },
        { h: "What to bring", p: ["Shoes with a good grip, a hat, and more water than you think you need. Carry little, keep your hands free, and take your rubbish back down. Do not write on the rocks or take stones away."] },
      ],
      faqs: [
        { q: "How long does it take to climb to the Cave of Hira?", a: "Many fit adults need 30 to 60 minutes. With rests, or with older family members, allow 90 minutes or more, and time for the way down." },
        { q: "How far is Jabal al-Nour from the Haram?", a: "About 4 km from Al Masjid al Haram. A taxi is the easy way, and there is also a bus to the Hira Cultural District." },
        { q: "Can non-Muslims visit Jabal al-Nour?", a: "No. The mountain is inside Makkah, and only Muslims may enter the city." },
        { q: "Can you take us to Jabal al-Nour from Jeddah?", a: "We drive you from Jeddah or Jeddah Airport to Makkah by private car. Write in your request if you would like to be dropped at the mountain instead of the hotel, and we will confirm it with the price." },
      ],
    },
    ar: {
      name: "جبل النور", title: "جبل النور وغار حراء في مكة: دليل الزائر وصعود الجبل", h1: "جبل النور وغار حراء في مكة المكرمة: دليل الزائر", description: "زيارة جبل النور في مكة المكرمة: غار حراء وصعوبة الصعود وأفضل وقت للزيارة وما تحمله معك وحي حراء الثقافي وكيف تصل إليه.",
      intro: "يقع جبل النور على بعد نحو 4 كم شمال شرق المسجد الحرام. وفي غار حراء قرب قمته نزلت أولى آيات القرآن على النبي محمد صلى الله عليه وسلم.", days: "من 3 إلى 4 ساعات مع الصعود", season: "من نوفمبر إلى مارس", around: "سيارة أجرة أو حافلة ثم مشيًا",
      link: "دليل زيارة جبل النور وغار حراء", getH: "الوصول إلى جبل النور بسيارة خاصة", getText: "نوصلك إلى فندقك في مكة من مدينة أخرى أو من مطار جدة، ونأخذك منه عند المغادرة. أما الجبل نفسه فاذهب إليه من الفندق بسيارة أجرة أو بالحافلة، فنحن لا نقدم رحلات داخل مكة.", ctaH: "مسافر إلى مكة المكرمة؟",
      sights: [
        ["غار حراء", "فتحة صغيرة بين صخور كبيرة لا تتسع إلا لعدد قليل. كان النبي صلى الله عليه وسلم يخلو فيه للعبادة قبل نزول الوحي.", "حسب الزحام"],
        ["الصعود", "طريق شديد الانحدار فيه درج كثير، تقدّره الأدلة بين 1200 و1750 درجة. الظل فيه قليل، فاصعد على مهل واسترح كثيرًا.", "من 30 إلى 90 دقيقة صعودًا"],
        ["المنظر من القمة", "تمتد مكة أمامك، ويظهر برج الساعة بجوار المسجد الحرام من بعيد في الجو الصافي.", "20 دقيقة"],
        ["حي حراء الثقافي", "منطقة للزوار عند سفح الجبل فيها معرض عن الوحي ومتحف للقرآن الكريم. وهو خيار جيد لمن لا يصعد.", "من ساعة إلى ساعتين"],
      ],
      plan: [["في الليلة السابقة", "نم مبكرًا واشحن هاتفك وجهز الماء. وراجع موقع حي حراء الثقافي لمعرفة الأوقات وأي تغيير في الطريق."], ["بعد الفجر", "خذ سيارة أجرة إلى سفح الجبل وابدأ والجو معتدل. ولا تصعد وسط النهار في الأشهر الحارة."], ["في القمة", "انتظر دورك عند الغار ولا تُطل المكوث، وأمسك بالأطفال قرب الحواف."], ["عند النزول", "انزل ببطء لأن القدم المتعبة تنزلق على الدرج. وشاهد المعرض في الأسفل قبل العودة إلى الفندق."]],
      know: [
        { h: "مكانة الجبل", p: ["روى البخاري عن عائشة رضي الله عنها أن النبي صلى الله عليه وسلم كان يخلو بغار حراء يتعبد فيه حتى جاءه جبريل عليه السلام. وكان أول ما نزل مطلع سورة العلق: اقرأ باسم ربك الذي خلق (العلق 1 إلى 5)، وذلك نحو عام 610م."] },
        { h: "هل الصعود من أعمال العمرة أو الحج؟", p: ["لا. ليس جبل النور من مناسك العمرة أو الحج، وعمرتك تامة دونه. يقصده الناس لرؤية المكان الذي بدأ فيه الوحي. وإن ضاق وقتك أو قلّ جهدك فاجعله للصلاة في الحرم."] },
        { h: "من لا يناسبه الصعود", p: ["الطريق صعب على مرضى القلب والتنفس والركبتين وعلى الحوامل في الأشهر الأخيرة والأطفال الصغار، ولا يناسب الكراسي المتحركة. وقد أُعلن عن عربات معلقة لكننا لم نتأكد من تشغيلها، فلا تبنِ خطتك عليها."] },
        { h: "ماذا تحمل معك", p: ["حذاء ثابت وقبعة وماء أكثر مما تتوقع. خفف حملك واجعل يديك حرتين، وأنزل نفاياتك معك. ولا تكتب على الصخور ولا تأخذ منها شيئًا."] },
      ],
      faqs: [
        { q: "كم يستغرق الصعود إلى غار حراء؟", a: "يحتاج كثير من البالغين الأصحاء إلى 30 إلى 60 دقيقة. ومع الاستراحات أو كبار السن خصص 90 دقيقة أو أكثر، مع وقت للنزول." },
        { q: "كم يبعد جبل النور عن الحرم؟", a: "نحو 4 كم عن المسجد الحرام. سيارة الأجرة هي الأسهل، وتوجد حافلة إلى حي حراء الثقافي." },
        { q: "هل يمكن لغير المسلمين زيارة جبل النور؟", a: "لا. الجبل داخل مكة المكرمة، ودخول المدينة للمسلمين فقط." },
        { q: "هل توصلوننا من جدة إلى جبل النور؟", a: "نوصلك من جدة أو مطار جدة إلى مكة بسيارة خاصة. وإن أردت النزول عند الجبل بدل الفندق فاكتب ذلك في طلبك، ونؤكده لك مع السعر." },
      ],
    },
  },
  {
    slug: "hira-cultural-district", placeId: "makkah", outside: true, photo: "hira-foot", second: "nour-mosque", from: ["jed", "jeddah", "madinah", "med", "taif", "yanbu", "abha", "riyadh"],
    en: {
      name: "Hira Cultural District", title: "Hira Cultural District, Makkah: museums and visitor guide", h1: "Hira Cultural District in Makkah: a visitor's guide", description: "Visiting Hira Cultural District in Makkah: the Revelation Exhibition, the Holy Quran Museum, the path to the Cave of Hira, tickets, timing and how to get there.",
      intro: "A visitor area of about 67,000 square metres at the foot of Jabal al-Nour, opened in 2023. Its exhibitions tell the story of the revelation and the Quran, and the path to the Cave of Hira starts here.", days: "2 to 3 hours without the climb", season: "All year, as most of it is indoors", around: "Taxi or bus from your hotel",
      link: "Guide to Hira Cultural District", getH: "Getting to Hira Cultural District by private car", getText: "We drive you to your hotel in Makkah from another city or from Jeddah Airport, and collect you when you leave. From the hotel, take a taxi or the bus to the district. We do not offer rides inside Makkah.", ctaH: "Travelling to Makkah?",
      sights: [
        ["Revelation Exhibition", "Screens, sound and a recreated Cave of Hira take you through how the revelation came to the Prophet Muhammad, peace be upon him, and to the prophets before him.", "45 to 60 minutes"],
        ["Holy Quran Museum", "Opened in 2025, and the first museum in Makkah about the Quran. It shows old manuscripts and explains how the text was written down and preserved.", "45 to 60 minutes"],
        ["The path to the Cave of Hira", "The steep walk up Jabal al-Nour begins beside the district. You can look at it from below, or climb if you are fit and it is cool.", "2 to 3 hours return"],
        ["Shops and cafés", "Places to sit, eat and buy gifts at the foot of the mountain, useful before or after the climb.", "30 minutes"],
      ],
      plan: [["Before you go", "Look at the district's official website for opening hours and tickets. Friday mornings are often closed because of Jumuah."], ["If you want to climb", "Go up after Fajr while it is cool, then come down and visit the museums, which have air conditioning."], ["If you do not climb", "Come in the late afternoon. See the Revelation Exhibition first and the Quran museum after it, then sit outside when the sun goes down."], ["Afterwards", "Return to Al Masjid al Haram with time in hand for the next prayer, as roads near the Haram fill up early."]],
      know: [
        { h: "Who it suits", p: ["Families, older visitors and anyone who cannot manage the climb. You learn about the Cave of Hira without going up the mountain. Children usually enjoy the screens and models more than a long talk."] },
        { h: "Tickets and hours", p: ["Walking around the district is free, while the exhibitions may need a ticket. Prices and hours change, above all in Ramadan and the Hajj season, so we do not list them here. Buy only from the official website or at the desk."] },
        { h: "District or mountain?", p: ["They are next to each other but are two different visits. The district is flat, modern and partly indoors. Jabal al-Nour is a hard climb on steps. With half a day and good health you can do both; otherwise choose the district."] },
        { h: "Is it part of Umrah?", p: ["No. It is a place to learn, not one of the rites of Umrah or Hajj. Finish your Umrah and rest first, then go on a quieter day."] },
      ],
      faqs: [
        { q: "What is in Hira Cultural District?", a: "The Revelation Exhibition, the Holy Quran Museum, shops and cafés, and the start of the path to the Cave of Hira." },
        { q: "How far is Hira Cultural District from the Haram?", a: "It is at the foot of Jabal al-Nour, about 4 km from Al Masjid al Haram. Take a taxi, or ask at your hotel about the bus." },
        { q: "Do I have to climb the mountain?", a: "No. The exhibitions are at the bottom, and many visitors see only those." },
        { q: "Can non-Muslims visit Hira Cultural District?", a: "No. It is inside Makkah, and only Muslims may enter the city." },
      ],
    },
    ar: {
      name: "حي حراء الثقافي", title: "حي حراء الثقافي في مكة: معرض الوحي ومتحف القرآن الكريم", h1: "حي حراء الثقافي في مكة المكرمة: دليل الزائر", description: "زيارة حي حراء الثقافي في مكة المكرمة: معرض الوحي ومتحف القرآن الكريم وطريق غار حراء والتذاكر والوقت المناسب وكيف تصل إليه.",
      intro: "منطقة للزوار مساحتها نحو 67 ألف متر مربع عند سفح جبل النور، افتُتحت عام 2023. تحكي معارضها قصة الوحي والقرآن الكريم، ومنها يبدأ طريق غار حراء.", days: "من ساعتين إلى 3 ساعات دون الصعود", season: "طوال العام لأن معظمه داخل المباني", around: "سيارة أجرة أو حافلة من الفندق",
      link: "دليل زيارة حي حراء الثقافي", getH: "الوصول إلى حي حراء الثقافي بسيارة خاصة", getText: "نوصلك إلى فندقك في مكة من مدينة أخرى أو من مطار جدة، ونأخذك منه عند المغادرة. ومن الفندق إلى الحي استخدم سيارة أجرة أو الحافلة، فنحن لا نقدم رحلات داخل مكة.", ctaH: "مسافر إلى مكة المكرمة؟",
      sights: [
        ["معرض الوحي", "شاشات ومؤثرات صوتية ومحاكاة لغار حراء تعرض كيف نزل الوحي على النبي محمد صلى الله عليه وسلم وعلى الأنبياء من قبله.", "من 45 إلى 60 دقيقة"],
        ["متحف القرآن الكريم", "افتُتح عام 2025، وهو أول متحف في مكة عن القرآن الكريم. يعرض مخطوطات قديمة ويشرح كيف كُتب المصحف وحُفظ.", "من 45 إلى 60 دقيقة"],
        ["طريق غار حراء", "يبدأ الصعود إلى جبل النور بجوار الحي. يمكنك رؤيته من الأسفل، أو الصعود إن كنت قادرًا وكان الجو معتدلًا.", "من ساعتين إلى 3 ذهابًا وعودة"],
        ["المتاجر والمقاهي", "أماكن للجلوس والطعام وشراء الهدايا عند سفح الجبل، تفيدك قبل الصعود أو بعده.", "30 دقيقة"],
      ],
      plan: [["قبل الذهاب", "راجع الموقع الرسمي للحي لمعرفة الأوقات والتذاكر. وكثيرًا ما يُغلق صباح الجمعة بسبب الصلاة."], ["إن أردت الصعود", "اصعد بعد الفجر والجو معتدل، ثم انزل لزيارة المعارض المكيفة."], ["إن لم ترد الصعود", "تعال آخر النهار. ابدأ بمعرض الوحي ثم متحف القرآن الكريم، واجلس في الخارج بعد غروب الشمس."], ["بعد الزيارة", "عد إلى المسجد الحرام مبكرًا قبل الصلاة التالية، لأن الطرق القريبة من الحرم تزدحم."]],
      know: [
        { h: "لمن يناسب", p: ["للعائلات وكبار السن ومن لا يستطيع الصعود، إذ تتعرف على غار حراء دون صعود الجبل. ويستمتع الأطفال عادة بالشاشات والمجسمات أكثر من الشرح الطويل."] },
        { h: "التذاكر والأوقات", p: ["التجول في الحي مجاني، وقد تحتاج المعارض إلى تذكرة. تتغير الأسعار والأوقات، خاصة في رمضان وموسم الحج، لذلك لا نذكرها هنا. ولا تشترِ إلا من الموقع الرسمي أو من المكتب في الحي."] },
        { h: "الحي أم الجبل؟", p: ["هما متجاوران لكنهما زيارتان مختلفتان. الحي مستوٍ وحديث وجزء منه داخل المباني، أما جبل النور فصعود شاق على الدرج. بنصف يوم وصحة جيدة يمكنك الجمع بينهما، وإلا فاختر الحي."] },
        { h: "هل هو من أعمال العمرة؟", p: ["لا. هو مكان للتعلم وليس من مناسك العمرة أو الحج. أتم عمرتك واسترح أولًا، ثم اذهب في يوم أهدأ."] },
      ],
      faqs: [
        { q: "ماذا يوجد في حي حراء الثقافي؟", a: "معرض الوحي ومتحف القرآن الكريم ومتاجر ومقاهٍ وبداية طريق غار حراء." },
        { q: "كم يبعد حي حراء الثقافي عن الحرم؟", a: "يقع عند سفح جبل النور على بعد نحو 4 كم من المسجد الحرام. خذ سيارة أجرة، أو اسأل فندقك عن الحافلة." },
        { q: "هل يجب أن أصعد الجبل؟", a: "لا. المعارض في الأسفل، وكثير من الزوار يكتفون بها." },
        { q: "هل يمكن لغير المسلمين زيارة حي حراء الثقافي؟", a: "لا. الحي داخل مكة المكرمة، ودخول المدينة للمسلمين فقط." },
      ],
    },
  },
  {
    slug: "al-rahma-mosque", placeId: "jeddah", outside: true, photo: "rahma", second: "rahma-dome", from: ["makkah", "madinah", "med", "taif", "yanbu", "kaec", "abha", "riyadh"],
    en: {
      name: "Al Rahma Mosque", title: "Al Rahma Mosque, Jeddah: the Floating Mosque visitor guide", h1: "Al Rahma Mosque: a guide to the Floating Mosque in Jeddah", description: "Visiting Al Rahma Mosque, the Floating Mosque on the Jeddah Corniche: what to see, the best time for photos, dress, visitors who are not Muslim and how to get there.",
      intro: "A white mosque on pillars over the Red Sea, at the north end of the Jeddah Corniche. When the tide is high it seems to float, which is why most people call it the Floating Mosque.", days: "1 hour", season: "November to March", around: "Taxi or app, then on foot",
      link: "Guide to Al Rahma, the Floating Mosque", getH: "Getting to Al Rahma Mosque by private car", getText: "We drive you to Jeddah from another city and take you to your hotel, and collect you there when you leave. From the hotel, a taxi or an app is best for the mosque. We do not offer rides inside Jeddah.", ctaH: "Travelling to Jeddah?",
      sights: [
        ["The mosque over the water", "Built in 1985 on pillars in the sea. Walk along the shore on either side to see the gap between the floor and the waves.", "20 minutes"],
        ["The main dome from inside", "A wide dome with a ring of coloured glass and a large chandelier. The daylight through the glass is best in the morning and late afternoon.", "15 minutes"],
        ["The arches and small domes", "Rows of white arches run around the building, with about 50 small domes above them and verses of the Quran along the walls.", "15 minutes"],
        ["Sunset on the Corniche", "The sun sets over the sea beside the mosque. Families sit along the shore at this hour, and the lights come on soon after.", "45 minutes"],
      ],
      plan: [["Late afternoon", "Arrive after the Asr prayer, when the heat eases. See the inside first, while there is daylight in the dome."], ["Before sunset", "Walk along the shore and take your photos. The view from the side shows the pillars best."], ["Maghrib", "Muslim visitors can pray here with the sound of the sea outside. Others should wait on the Corniche until the prayer is over."], ["Evening", "Have dinner on the Corniche, or take a taxi south to see King Fahd's Fountain lit up."]],
      know: [
        { h: "Visitors who are not Muslim", p: ["Jeddah is open to everyone, and guides say that visitors who are not Muslim may see the mosque outside prayer times. Ask the staff at the door before you go in, and do not enter during a prayer. You can always see it from the shore."] },
        { h: "Dress and manners", p: ["Cover your arms and legs, and women should bring a scarf for the hair. Leave your shoes at the entrance, keep your voice low, and do not photograph people who are praying."] },
        { h: "Women and families", p: ["Women pray in a wooden gallery above the main hall, which is reached by stairs. The mosque is small, with room for about 500 people, so it fills up on Fridays and in Ramadan."] },
        { h: "An older name", p: ["The mosque was first called after Fatimah, and some maps and drivers still know it as the Fatimah Al Zahra Mosque. If a driver does not know Al Rahma, say the Floating Mosque on the Corniche."] },
      ],
      faqs: [
        { q: "Does Al Rahma Mosque really float?", a: "No. It stands on pillars fixed in the sea bed. At high tide the water covers the lower part and the building looks as if it floats." },
        { q: "Is there an entry fee for the Floating Mosque?", a: "No. It is a working mosque, and entry is free." },
        { q: "What is the best time to visit Al Rahma Mosque?", a: "Between Asr and Maghrib. You see the inside in daylight and then the sunset over the Red Sea." },
        { q: "Can we stop at the Floating Mosque on the way from Makkah to Jeddah Airport?", a: "Write it in your booking request with your flight time. We check whether there is enough time, and tell you the price with the stop before you decide." },
      ],
    },
    ar: {
      name: "مسجد الرحمة", title: "مسجد الرحمة في جدة: دليل زيارة المسجد العائم", h1: "مسجد الرحمة (المسجد العائم) في جدة: دليل الزائر", description: "زيارة مسجد الرحمة، المسجد العائم على كورنيش جدة: ماذا ترى وأفضل وقت للتصوير واللباس وزيارة غير المسلمين وكيف تصل إليه.",
      intro: "مسجد أبيض على أعمدة فوق البحر الأحمر في شمال كورنيش جدة. يبدو عند ارتفاع المد كأنه يطفو على الماء، ولذلك يسميه الناس المسجد العائم.", days: "ساعة", season: "من نوفمبر إلى مارس", around: "سيارة أجرة أو تطبيق ثم مشيًا",
      link: "دليل زيارة مسجد الرحمة العائم", getH: "الوصول إلى مسجد الرحمة بسيارة خاصة", getText: "نوصلك إلى جدة من مدينة أخرى حتى فندقك ونأخذك منه عند المغادرة. ومن الفندق إلى المسجد استخدم سيارة أجرة أو تطبيقًا، فنحن لا نقدم رحلات داخل جدة.", ctaH: "مسافر إلى جدة؟",
      sights: [
        ["المسجد فوق الماء", "بُني عام 1985 على أعمدة في البحر. امشِ على الشاطئ من الجانبين لترى المسافة بين أرضيته والأمواج.", "20 دقيقة"],
        ["القبة الرئيسية من الداخل", "قبة واسعة يحيط بها زجاج ملون وتتدلى منها ثريا كبيرة. وأجمل ضوء يدخلها صباحًا وآخر النهار.", "15 دقيقة"],
        ["الأقواس والقباب الصغيرة", "صفوف من الأقواس البيضاء حول المبنى تعلوها نحو 50 قبة صغيرة، وآيات من القرآن على الجدران.", "15 دقيقة"],
        ["الغروب على الكورنيش", "تغيب الشمس في البحر بجوار المسجد. تجلس العائلات على الشاطئ في هذا الوقت، ثم تُضاء الأنوار بعد قليل.", "45 دقيقة"],
      ],
      plan: [["آخر النهار", "تعال بعد صلاة العصر حين يخف الحر. وابدأ بالداخل ما دام ضوء النهار في القبة."], ["قبل الغروب", "امشِ على الشاطئ والتقط صورك. والمنظر من الجانب يُظهر الأعمدة أفضل."], ["المغرب", "يمكن للمسلمين الصلاة هنا على صوت البحر. ومن سواهم ينتظر على الكورنيش حتى تنتهي الصلاة."], ["المساء", "عشاء على الكورنيش، أو سيارة أجرة جنوبًا لمشاهدة نافورة الملك فهد مضاءة."]],
      know: [
        { h: "زيارة غير المسلمين", p: ["جدة مفتوحة للجميع، وتذكر الأدلة أن لغير المسلمين زيارة المسجد خارج أوقات الصلاة. اسأل الموظفين عند الباب قبل الدخول، ولا تدخل أثناء الصلاة. ويمكنك دائمًا مشاهدته من الشاطئ."] },
        { h: "اللباس والآداب", p: ["البس ما يستر الذراعين والساقين، وتحتاج النساء إلى غطاء للشعر. اترك حذاءك عند المدخل واخفض صوتك، ولا تصور المصلين."] },
        { h: "النساء والعائلات", p: ["مصلى النساء شرفة خشبية فوق القاعة الرئيسية يُصعد إليها بالدرج. والمسجد صغير يتسع لنحو 500 مصلٍّ، فيمتلئ أيام الجمعة وفي رمضان."] },
        { h: "اسمه القديم", p: ["سُمي المسجد أولًا باسم السيدة فاطمة، وما زالت بعض الخرائط والسائقين يعرفونه بمسجد فاطمة الزهراء. وإن لم يعرف السائق مسجد الرحمة فقل له المسجد العائم على الكورنيش."] },
      ],
      faqs: [
        { q: "هل يطفو مسجد الرحمة فعلًا؟", a: "لا. يقوم على أعمدة مثبتة في قاع البحر. وعند المد يغطي الماء الجزء السفلي فيبدو المبنى كأنه يطفو." },
        { q: "هل توجد رسوم لدخول المسجد العائم؟", a: "لا. هو مسجد تقام فيه الصلوات والدخول إليه مجاني." },
        { q: "ما أفضل وقت لزيارة مسجد الرحمة؟", a: "بين العصر والمغرب. ترى الداخل في ضوء النهار ثم الغروب على البحر الأحمر." },
        { q: "هل يمكن التوقف عند المسجد العائم في الطريق من مكة إلى مطار جدة؟", a: "اكتب ذلك في طلب الحجز مع موعد رحلتك. نتحقق من كفاية الوقت ونخبرك بالسعر مع التوقف قبل أن تقرر." },
      ],
    },
  },
  {
    slug: "alula-hot-air-balloon", placeId: "alula", outside: true, photo: "balloon", second: "balloon-hegra", from: ["madinah", "med", "yanbu", "hail", "tabuk", "jeddah"],
    en: {
      name: "AlUla by balloon", title: "Hot air balloon in AlUla, Saudi Arabia: visitor guide", h1: "Hot air balloon flights in AlUla: a visitor's guide", description: "Hot air balloon flights over Hegra in AlUla: who runs them, how long they last, age and height limits, what happens in bad weather and how to get to AlUla.",
      intro: "A sunrise flight over the sandstone and tombs of Hegra is one of the best-known things to do in AlUla. Balloon companies run the flights and sell the tickets; we drive you to AlUla.", days: "3 to 4 hours, with under an hour in the air", season: "October to March", around: "Transfers from the balloon company",
      link: "Guide to hot air balloons in AlUla", getH: "Getting to AlUla for a balloon flight", getText: "We drive you to your hotel in AlUla from another city, and collect you when you leave. Arrive the day before, because the flight meets before dawn. We do not sell balloon tickets or offer rides inside AlUla.", ctaH: "Travelling to AlUla?",
      sights: [
        ["Hegra from the air", "More than a hundred Nabataean tombs cut into separate rocks. From above you see how they are spread over the plain.", "Part of the flight"],
        ["Sandstone at sunrise", "The low sun turns the cliffs orange and throws long shadows. This is the reason flights leave so early.", "Part of the flight"],
        ["Filling the balloon", "Before take-off you watch the crew fill the balloon with burners and hot air. Wear a jacket, as desert mornings are cold.", "30 minutes"],
        ["Balloons from the ground", "If you do not fly, you may still see the balloons in the early morning sky on days with calm weather.", "1 hour"],
      ],
      plan: [["The day before", "Reach AlUla in daylight, check the meeting time with the balloon company and sleep early."], ["Before dawn", "The company's transfer takes you to the launch site. Dress in layers and wear closed, flat shoes."], ["Sunrise", "The flight itself. The wind decides the exact route and the landing place, so no two flights are the same."], ["Later in the day", "Back at the hotel by mid-morning. Rest, then visit Elephant Rock or the Old Town before sunset."]],
      know: [
        { h: "Who runs the flights", p: ["The official Experience AlUla website named SAMA Ballooning as the operator when we checked in January 2027. Travel guides also name Hero Balloon Flights. Operators change between seasons, so start from the official website. We are a car service and have no link with either company."] },
        { h: "Who can fly", p: ["Limits reported for flights in AlUla are a minimum age of 5 and a minimum height of 110 cm. Pregnant women, anyone who had major surgery in the last six months, and people who cannot stand for the whole flight or climb into the basket are usually not accepted. Ask the company before you pay."] },
        { h: "Weather and cancelled flights", p: ["Balloons fly only in calm, clear weather, and a flight can be cancelled at short notice. Read the refund rules before you book, and plan the flight for your first morning so that you have a second chance."] },
        { h: "Booking", p: ["Places are limited in the cool season, so book early through the official website or the company itself. Prices change, so we do not list them. Be careful with offers sent by message that ask for a bank transfer."] },
      ],
      faqs: [
        { q: "How long is a balloon flight in AlUla?", a: "Experience AlUla gives 35 to 55 minutes in the air and about four hours for the whole visit, with transfers." },
        { q: "Can I book the balloon flight with you?", a: "No. Book it with the balloon company or on the official Experience AlUla website. We provide the private car to AlUla and back." },
        { q: "Can children go on the balloon?", a: "Usually from the age of 5 and a height of 110 cm. Check with the company, because its own rules decide." },
        { q: "Can we come from Madinah on the morning of the flight?", a: "We do not advise it. The drive takes about four hours and the flight meets before sunrise, so stay in AlUla the night before." },
      ],
    },
    ar: {
      name: "العُلا بالمنطاد", title: "منطاد العُلا: دليل رحلات المنطاد فوق الحِجر", h1: "رحلات المنطاد في العُلا: دليل الزائر", description: "رحلات المنطاد فوق الحِجر في العُلا: من ينظمها وكم تستغرق وشروط العمر والطول وماذا يحدث عند سوء الطقس وكيف تصل إلى العُلا.",
      intro: "التحليق عند الشروق فوق صخور الحِجر ومدافنها من أشهر تجارب العُلا. تنظم شركات المناطيد الرحلات وتبيع تذاكرها، ونحن نوصلك إلى العُلا.", days: "من 3 إلى 4 ساعات، منها أقل من ساعة في الجو", season: "من أكتوبر إلى مارس", around: "نقل من شركة المنطاد",
      link: "دليل رحلات المنطاد في العُلا", getH: "الوصول إلى العُلا لرحلة المنطاد", getText: "نوصلك إلى فندقك في العُلا من مدينة أخرى ونأخذك منه عند المغادرة. تعال قبل الرحلة بيوم لأن التجمع قبل الفجر. ولا نبيع تذاكر المنطاد ولا نقدم رحلات داخل العُلا.", ctaH: "مسافر إلى العُلا؟",
      sights: [
        ["الحِجر من الجو", "أكثر من مئة مدفن نبطي منحوت في صخور متفرقة. ومن الأعلى ترى كيف تنتشر في السهل.", "ضمن الرحلة"],
        ["الصخور عند الشروق", "تصبغ الشمس المنخفضة الجبال بالبرتقالي وتمد الظلال الطويلة. ولهذا تنطلق الرحلات باكرًا جدًا.", "ضمن الرحلة"],
        ["نفخ المنطاد", "تشاهد الفريق قبل الإقلاع وهو يملأ المنطاد بالهواء الساخن. البس سترة لأن صباح الصحراء بارد.", "30 دقيقة"],
        ["المناطيد من الأرض", "إن لم تحلق فقد ترى المناطيد في سماء الصباح الباكر في الأيام الهادئة.", "ساعة"],
      ],
      plan: [["اليوم السابق", "صل إلى العُلا نهارًا، وتأكد من موعد التجمع مع شركة المنطاد، ونم مبكرًا."], ["قبل الفجر", "ينقلك فريق الشركة إلى موقع الإقلاع. البس طبقات من الثياب وحذاءً مغلقًا مسطحًا."], ["الشروق", "الرحلة نفسها. تحدد الرياح المسار ومكان الهبوط، فلا تتشابه رحلتان."], ["بقية اليوم", "تعود إلى الفندق في الضحى. استرح ثم زر جبل الفيل أو البلدة القديمة قبل الغروب."]],
      know: [
        { h: "من ينظم الرحلات", p: ["ذكر الموقع الرسمي Experience AlUla أن المشغل هو SAMA Ballooning عندما راجعناه في يناير 2027. وتذكر أدلة السفر أيضًا شركة Hero Balloon Flights. يتغير المشغلون بين المواسم، فابدأ من الموقع الرسمي. ونحن خدمة سيارات ولا صلة لنا بأي من الشركتين."] },
        { h: "من يمكنه التحليق", p: ["الشروط المذكورة لرحلات العُلا هي عمر 5 سنوات وطول 110 سم على الأقل. ولا تُقبل عادة الحوامل ومن أجرى جراحة كبرى في آخر ستة أشهر ومن لا يستطيع الوقوف طوال الرحلة أو الصعود إلى السلة. اسأل الشركة قبل الدفع."] },
        { h: "الطقس وإلغاء الرحلات", p: ["لا تطير المناطيد إلا في جو هادئ وصافٍ، وقد تُلغى الرحلة قبل موعدها بقليل. اقرأ شروط الاسترداد قبل الحجز، واجعل الرحلة في صباحك الأول لتبقى لك فرصة ثانية."] },
        { h: "الحجز", p: ["الأماكن محدودة في الموسم المعتدل، فاحجز مبكرًا من الموقع الرسمي أو من الشركة نفسها. تتغير الأسعار ولذلك لا نذكرها. واحذر العروض التي تصلك برسالة وتطلب تحويلًا بنكيًا."] },
      ],
      faqs: [
        { q: "كم تستغرق رحلة المنطاد في العُلا؟", a: "يذكر موقع Experience AlUla من 35 إلى 55 دقيقة في الجو، ونحو أربع ساعات للزيارة كاملة مع النقل." },
        { q: "هل يمكنني حجز رحلة المنطاد معكم؟", a: "لا. احجزها من شركة المنطاد أو من الموقع الرسمي Experience AlUla. ونحن نوفر السيارة الخاصة إلى العُلا والعودة." },
        { q: "هل يمكن للأطفال ركوب المنطاد؟", a: "عادة من عمر 5 سنوات وطول 110 سم. وتأكد من الشركة لأن شروطها هي المعتمدة." },
        { q: "هل يمكن القدوم من المدينة المنورة صباح يوم الرحلة؟", a: "لا ننصح بذلك. يستغرق الطريق نحو أربع ساعات والتجمع قبل الشروق، فبت في العُلا الليلة السابقة." },
      ],
    },
  },
  {
    slug: "hegra", placeId: "alula", outside: true, photo: "hegra", second: "hegra-diwan", from: ["madinah", "med", "yanbu", "hail", "tabuk", "jeddah"],
    en: {
      name: "Hegra", title: "Hegra (Mada'in Salih), AlUla: tombs, tours and visitor guide", h1: "Hegra in AlUla: a guide to Mada'in Salih", description: "Visiting Hegra, also called Mada'in Salih or Al-Hijr, near AlUla: the main tombs, how the official tours work, when to go and how to get there by private car.",
      intro: "More than a hundred tombs cut into sandstone by the Nabataeans, the people who built Petra. In 2008 it became the first UNESCO World Heritage Site in Saudi Arabia. It lies about 20 km north of AlUla town.", days: "Half a day", season: "October to April", around: "Official tour only",
      link: "Guide to Hegra", getH: "Getting to Hegra by private car", getText: "We drive you to your hotel in AlUla from another city, and collect you when you leave. Inside Hegra you travel on the official tour, not in your own car. We do not offer rides inside AlUla.", ctaH: "Travelling to AlUla for Hegra?",
      sights: [
        ["Qasr al-Farid", "The Lonely Castle: one huge tomb front cut into a rock that stands alone in the sand. It was never finished, and you can see where the carving stopped.", "20 minutes"],
        ["Jabal al-Banat", "A group of family tombs around one large rock, many made for women. Inscriptions above the doors name the owners.", "20 minutes"],
        ["Jabal Ithlib and the Diwan", "A narrow passage between cliffs leads to a hall cut into the rock, used for gatherings and sacred meals.", "20 minutes"],
        ["The Hejaz Railway station", "Workshops and a station from the early 1900s, when the line from Damascus to Madinah passed Hegra. Not every tour stops here.", "20 minutes"],
      ],
      plan: [["Before you travel", "Book a tour on the official Experience AlUla website. Choose the time first, and plan the rest of the trip around it."], ["On the day", "Be at the meeting point early, with your ticket and ID. Read the ticket for the place, because it can change."], ["On the tour", "A guide travels with the group and stops at the main tombs. Early and late tours have the softest light and the least heat."], ["Afterwards", "Rest through the hot hours, then see Elephant Rock at sunset or walk through the Old Town."]],
      know: [
        { h: "Who the Nabataeans were", p: ["They grew rich from caravans that carried incense between southern Arabia and the Mediterranean. Hegra was their great city in the south, and most of the tombs date from the first century."] },
        { h: "Hegra, Mada'in Salih or Al-Hijr?", p: ["All three are the same place. Hegra is the ancient name used on tickets and signs, Mada'in Salih means the cities of Salih, and Al-Hijr is the name in the Quran."] },
        { h: "A note for Muslim visitors", p: ["Muslim tradition links Al-Hijr with the people of Thamud, and a hadith tells those who pass to do so with humility. For that reason some Muslims choose not to visit. If you are unsure, ask a scholar you trust."] },
        { h: "What to bring", p: ["A hat, water and closed shoes. There is very little shade between the tombs. Do not climb on or touch the carvings, and ask before you use a drone."] },
      ],
      faqs: [
        { q: "Can I visit Hegra without a tour?", a: "No. Visitors enter on an official tour booked through Experience AlUla, with a fixed time." },
        { q: "How long does a visit to Hegra take?", a: "Allow half a day, with the way there and back. The tour itself is usually about two to three hours." },
        { q: "Can non-Muslims visit Hegra?", a: "Yes. Hegra and the rest of AlUla are open to everyone." },
        { q: "Can we visit Hegra on a day trip from Madinah?", a: "It is possible but tiring, with about four hours on the road each way. A night in AlUla is much easier." },
      ],
    },
    ar: {
      name: "الحِجر", title: "الحِجر (مدائن صالح) في العُلا: دليل الزائر والجولات", h1: "الحِجر (مدائن صالح) في العُلا: دليل الزائر", description: "زيارة الحِجر أو مدائن صالح قرب العُلا: أهم المدافن وكيف تعمل الجولات الرسمية وأفضل وقت للزيارة وكيف تصل بسيارة خاصة.",
      intro: "أكثر من مئة مدفن نحتها الأنباط، بناة البتراء، في الصخر الرملي. وفي عام 2008 أصبح أول موقع سعودي في قائمة التراث العالمي لليونسكو. ويقع على بعد نحو 20 كم شمال مدينة العُلا.", days: "نصف يوم", season: "من أكتوبر إلى أبريل", around: "بالجولة الرسمية فقط",
      link: "دليل زيارة الحِجر (مدائن صالح)", getH: "الوصول إلى الحِجر بسيارة خاصة", getText: "نوصلك إلى فندقك في العُلا من مدينة أخرى ونأخذك منه عند المغادرة. وداخل الحِجر تتنقل مع الجولة الرسمية لا بسيارتك. ولا نقدم رحلات داخل العُلا.", ctaH: "مسافر إلى العُلا لزيارة الحِجر؟",
      sights: [
        ["قصر الفريد", "واجهة مدفن ضخمة منحوتة في صخرة تقف وحدها وسط الرمال. لم يكتمل نحتها، ويمكنك رؤية الموضع الذي توقف عنده العمل.", "20 دقيقة"],
        ["جبل البنات", "مجموعة مدافن عائلية حول صخرة كبيرة، كثير منها لنساء. وتذكر النقوش فوق الأبواب أسماء أصحابها.", "20 دقيقة"],
        ["جبل إثلب والديوان", "ممر ضيق بين الجبال يؤدي إلى قاعة منحوتة في الصخر كانت للاجتماعات والولائم الدينية.", "20 دقيقة"],
        ["محطة سكة حديد الحجاز", "ورش ومحطة من أوائل القرن العشرين حين كان خط دمشق والمدينة المنورة يمر بالحِجر. ولا تتوقف عندها كل الجولات.", "20 دقيقة"],
      ],
      plan: [["قبل السفر", "احجز جولة من الموقع الرسمي Experience AlUla. اختر الموعد أولًا ثم رتب بقية الرحلة حوله."], ["في يوم الزيارة", "كن في نقطة التجمع مبكرًا ومعك التذكرة والهوية. واقرأ المكان في تذكرتك لأنه قد يتغير."], ["أثناء الجولة", "يرافق المجموعة مرشد ويتوقف عند أهم المدافن. والجولات المبكرة والمتأخرة أجمل ضوءًا وأقل حرًا."], ["بعد الجولة", "استرح في الساعات الحارة، ثم شاهد جبل الفيل عند الغروب أو تجول في البلدة القديمة."]],
      know: [
        { h: "من هم الأنباط", p: ["أثروا من القوافل التي حملت البخور بين جنوب الجزيرة العربية والبحر المتوسط. وكانت الحِجر مدينتهم الكبرى في الجنوب، ويعود معظم المدافن إلى القرن الأول الميلادي."] },
        { h: "الحِجر أم مدائن صالح؟", p: ["هما مكان واحد. الحِجر هو الاسم الوارد في القرآن الكريم والمستخدم في التذاكر، ومدائن صالح هو الاسم الشائع، ويكتب بالإنجليزية Hegra."] },
        { h: "ملاحظة للزائر المسلم", p: ["ترتبط الحِجر بقوم ثمود، وقد ورد في الحديث أن يكون المرور بها بخشوع. ولذلك يختار بعض المسلمين عدم زيارتها. وإن ترددت فاسأل من تثق به من أهل العلم."] },
        { h: "ماذا تحمل معك", p: ["قبعة وماء وحذاء مغلق، فالظل قليل بين المدافن. لا تصعد على النقوش ولا تلمسها، واسأل قبل استخدام الطائرات المسيّرة."] },
      ],
      faqs: [
        { q: "هل يمكن زيارة الحِجر دون جولة؟", a: "لا. يدخل الزوار مع جولة رسمية تُحجز عبر Experience AlUla بموعد محدد." },
        { q: "كم تستغرق زيارة الحِجر؟", a: "خصص نصف يوم مع الذهاب والعودة. والجولة نفسها نحو ساعتين إلى ثلاث عادة." },
        { q: "هل يمكن لغير المسلمين زيارة الحِجر؟", a: "نعم. الحِجر وبقية العُلا مفتوحة للجميع." },
        { q: "هل يمكن زيارة الحِجر في يوم واحد من المدينة المنورة؟", a: "ممكن لكنه متعب، فالطريق نحو أربع ساعات لكل اتجاه. والمبيت ليلة في العُلا أسهل بكثير." },
      ],
    },
  },
  {
    slug: "elephant-rock", placeId: "alula", outside: true, photo: "elephant", second: "elephant-water", from: ["madinah", "med", "yanbu", "hail", "tabuk", "jeddah"],
    en: {
      name: "Elephant Rock", title: "Elephant Rock (Jabal AlFil), AlUla: visitor guide", h1: "Elephant Rock in AlUla: a guide to Jabal AlFil", description: "Visiting Elephant Rock, or Jabal AlFil, in AlUla: the best time for sunset photos, what is there in the evening, whether you need a ticket and how to get there.",
      intro: "A sandstone rock 52 metres high, worn by wind and water into the shape of an elephant with its trunk on the ground. It stands in open sand, about 20 minutes by car from AlUla Old Town.", days: "1 to 2 hours", season: "October to April", around: "Taxi or local transport",
      link: "Guide to Elephant Rock", getH: "Getting to Elephant Rock by private car", getText: "We drive you to your hotel in AlUla from another city, and collect you when you leave. For Elephant Rock itself, use a taxi or local transport from your hotel. We do not offer rides inside AlUla.", ctaH: "Travelling to AlUla?",
      sights: [
        ["The elephant", "Stand a little to the side to see the trunk, the arch and the body clearly. From straight in front the shape is harder to read.", "20 minutes"],
        ["Sunset colours", "The rock turns from yellow to orange and deep red in the last half hour of sun. This is when most people come.", "45 minutes"],
        ["Seats in the sand", "Round seating pits with fires are dug into the sand facing the rock, and food and drinks are sold nearby for most of the year.", "1 hour"],
        ["Stars after dark", "The rock is lit in the evening. Walk away from the lights a little and the desert sky is very clear on a night without a moon.", "30 minutes"],
      ],
      plan: [["Mid-afternoon", "Ask your hotel when the site opens that day, as it normally opens in the afternoon and not in the morning."], ["An hour before sunset", "Arrive and walk around the rock first, while there is space and good light."], ["Sunset", "Choose a seat or a place on the sand on the side where the sun falls on the rock."], ["After dark", "Stay for a hot drink, then go to the Old Town or AlJadidah for dinner."]],
      know: [
        { h: "Tickets", p: ["Guides and the official tourism site describe entry as free, and you pay only for food and drink. Special events can change this, so check before a holiday weekend."] },
        { h: "How the shape was made", p: ["Over a very long time, wind, sand and rain wore away the softer layers of sandstone and left the harder ones. AlUla has many rocks like this, but none so close to a real animal."] },
        { h: "Taking photos", p: ["Put a person near the foot of the rock to show how big it is. A phone is enough at sunset; for stars you need a tripod or something steady."] },
        { h: "Families and older visitors", p: ["The ground is soft sand, which is slow for wheelchairs and pushchairs. Evenings from December to February are cold, so bring a warm layer and a blanket for children."] },
      ],
      faqs: [
        { q: "How high is Elephant Rock?", a: "52 metres at its highest point." },
        { q: "Can you climb Elephant Rock?", a: "No. Climbing is dangerous and harms the rock. You can walk around it on the sand." },
        { q: "What is the best time to visit Elephant Rock?", a: "From an hour before sunset until after dark. You see the colours change and then the lights and stars." },
        { q: "Can I see Elephant Rock and Hegra on the same day?", a: "Yes. Take a morning tour of Hegra, rest at noon, and go to Elephant Rock for sunset." },
      ],
    },
    ar: {
      name: "جبل الفيل", title: "جبل الفيل في العُلا: دليل الزائر وأفضل وقت للغروب", h1: "جبل الفيل في العُلا: دليل الزائر", description: "زيارة جبل الفيل في العُلا: أفضل وقت لتصوير الغروب وماذا يوجد في المساء وهل تحتاج إلى تذكرة وكيف تصل إليه.",
      intro: "صخرة رملية ارتفاعها 52 مترًا نحتتها الرياح والمياه على شكل فيل يلامس خرطومه الأرض. تقف وسط رمال مفتوحة على بعد نحو 20 دقيقة بالسيارة من البلدة القديمة.", days: "من ساعة إلى ساعتين", season: "من أكتوبر إلى أبريل", around: "سيارة أجرة أو نقل محلي",
      link: "دليل زيارة جبل الفيل", getH: "الوصول إلى جبل الفيل بسيارة خاصة", getText: "نوصلك إلى فندقك في العُلا من مدينة أخرى ونأخذك منه عند المغادرة. أما جبل الفيل نفسه فاذهب إليه من الفندق بسيارة أجرة أو بالنقل المحلي، فنحن لا نقدم رحلات داخل العُلا.", ctaH: "مسافر إلى العُلا؟",
      sights: [
        ["شكل الفيل", "قف مائلًا إلى الجانب قليلًا لترى الخرطوم والقوس والجسم بوضوح، فالشكل أصعب من الأمام مباشرة.", "20 دقيقة"],
        ["ألوان الغروب", "تتحول الصخرة من الأصفر إلى البرتقالي ثم الأحمر الداكن في آخر نصف ساعة من الشمس. وفي هذا الوقت يأتي معظم الزوار.", "45 دقيقة"],
        ["جلسات الرمال", "جلسات دائرية محفورة في الرمل حول النار ومواجهة للصخرة، ويباع الطعام والشراب قربها معظم العام.", "ساعة"],
        ["النجوم ليلًا", "تُضاء الصخرة في المساء. وإذا ابتعدت قليلًا عن الأضواء بدت سماء الصحراء صافية جدًا في الليالي غير المقمرة.", "30 دقيقة"],
      ],
      plan: [["بعد الظهر", "اسأل فندقك عن وقت فتح الموقع في ذلك اليوم، فهو يفتح عادة بعد الظهر لا في الصباح."], ["قبل الغروب بساعة", "تعال وامشِ حول الصخرة أولًا والمكان أقل ازدحامًا والضوء جيد."], ["الغروب", "اختر جلسة أو مكانًا على الرمل من الجهة التي تسقط عليها الشمس."], ["بعد الظلام", "اشرب شيئًا ساخنًا، ثم اذهب إلى البلدة القديمة أو الجديدة لتناول العشاء."]],
      know: [
        { h: "التذاكر", p: ["تذكر الأدلة وموقع السياحة الرسمي أن الدخول مجاني ولا تدفع إلا ثمن الطعام والشراب. وقد تغير الفعاليات الخاصة ذلك، فتأكد قبل الإجازات."] },
        { h: "كيف تكوّن الشكل", p: ["على مدى زمن طويل جدًا أزالت الرياح والرمال والأمطار الطبقات اللينة من الصخر الرملي وبقيت الطبقات الصلبة. وفي العُلا صخور كثيرة مثلها، لكن هذه أقربها إلى شكل حيوان حقيقي."] },
        { h: "التصوير", p: ["اجعل شخصًا يقف قرب قاعدة الصخرة ليظهر حجمها. ويكفي الهاتف عند الغروب، أما النجوم فتحتاج إلى حامل ثابت."] },
        { h: "العائلات وكبار السن", p: ["الأرض رمل ناعم يصعب على الكراسي المتحركة وعربات الأطفال. والمساء بارد من ديسمبر إلى فبراير، فأحضر ملابس دافئة وبطانية للأطفال."] },
      ],
      faqs: [
        { q: "كم يبلغ ارتفاع جبل الفيل؟", a: "52 مترًا عند أعلى نقطة." },
        { q: "هل يمكن تسلق جبل الفيل؟", a: "لا. التسلق خطر ويضر بالصخرة. ويمكنك المشي حولها على الرمل." },
        { q: "ما أفضل وقت لزيارة جبل الفيل؟", a: "من قبل الغروب بساعة إلى ما بعد الظلام، لترى تغير الألوان ثم الأضواء والنجوم." },
        { q: "هل يمكن زيارة جبل الفيل والحِجر في يوم واحد؟", a: "نعم. خذ جولة صباحية في الحِجر واسترح ظهرًا، ثم اذهب إلى جبل الفيل عند الغروب." },
      ],
    },
  },
  {
    slug: "alula-old-town", placeId: "alula", outside: true, photo: "alula-old-town", second: "alula-old-street", from: ["madinah", "med", "yanbu", "hail", "tabuk", "jeddah"],
    en: {
      name: "AlUla Old Town", title: "AlUla Old Town: mud-brick houses, castle and visitor guide", h1: "AlUla Old Town: a visitor's guide", description: "Visiting AlUla Old Town: the mud-brick houses, the castle, the Tantora sundial, the market street, when to go, guided tours and how to get there by car.",
      intro: "A maze of about 900 mud-brick buildings below a small castle, home to families for centuries and left empty in the 1980s. The street beside it is now full of shops and cafés.", days: "2 to 3 hours", season: "October to April", around: "On foot",
      link: "Guide to AlUla Old Town", getH: "Getting to AlUla Old Town by private car", getText: "We drive you to your hotel in AlUla from another city, and collect you when you leave. The Old Town itself is for walking, and cars stay outside. We do not offer rides inside AlUla.", ctaH: "Travelling to AlUla?",
      sights: [
        ["The mud-brick houses", "Homes were built wall to wall, so that the outer row worked as a town wall. Narrow covered lanes kept people cool in summer.", "1 hour"],
        ["The castle", "A small fort on a rock in the middle of the town. From the top you look over the roofs on one side and the palm groves on the other.", "30 minutes"],
        ["The Tantora sundial", "A simple stone marker whose shadow told farmers when winter and the planting season began. AlUla's winter festival takes its name from it.", "10 minutes"],
        ["The market street", "Restored shops, craft stalls, cafés and restaurants along the edge of the old houses, at their best after sunset.", "1 to 2 hours"],
      ],
      plan: [["Late afternoon", "Begin with the castle, when the low light falls on the roofs and the palms."], ["Before dark", "See the old lanes with a guide if a tour is running. Parts of the town are closed for safety without one."], ["Sunset", "Walk down the market street as the lamps are lit."], ["Evening", "Dinner here, or walk on to the cafés and art spaces of AlJadidah nearby."]],
      know: [
        { h: "Why people left", p: ["As a new town with modern houses, water and electricity grew next to it, families moved out step by step, and the last left in the 1980s. Without repairs, rain and wind soon damaged the mud walls."] },
        { h: "Tours and tickets", p: ["The market street is open to walk. To go in among the old houses you may need a ticket or a guided tour, which are listed on the official Experience AlUla website. Work on the buildings can close an area at short notice."] },
        { h: "Walking here", p: ["Lanes are uneven and the castle has steep steps, so wear flat, closed shoes. The market street is level and much easier for wheelchairs and pushchairs."] },
        { h: "Good manners", p: ["Do not lean on or climb the mud walls, which break easily. Some people who work here grew up in families from the old houses, and they are often glad to tell you about it."] },
      ],
      faqs: [
        { q: "How old is AlUla Old Town?", a: "Sources date it from the 10th to the 13th century. People lived in it until the 1980s." },
        { q: "Is AlUla Old Town free to visit?", a: "Walking along the market street is free. Guided tours among the old houses need a ticket." },
        { q: "What is the best time to visit AlUla Old Town?", a: "From late afternoon into the evening. You see the houses in good light, and then the shops and restaurants are open." },
        { q: "Is the Old Town the same as AlJadidah?", a: "No. The Old Town is the historic mud-brick town. AlJadidah is the newer district next to it, now known for art and cafés." },
      ],
    },
    ar: {
      name: "البلدة القديمة في العُلا", title: "البلدة القديمة في العُلا: البيوت الطينية والقلعة", h1: "البلدة القديمة في العُلا: دليل الزائر", description: "زيارة البلدة القديمة في العُلا: البيوت الطينية والقلعة والطنطورة وشارع السوق وأفضل وقت والجولات المرشدة وكيف تصل بالسيارة.",
      intro: "متاهة من نحو 900 مبنى طيني أسفل قلعة صغيرة، سكنتها العائلات قرونًا ثم هُجرت في ثمانينيات القرن العشرين. والشارع المجاور لها اليوم مليء بالمتاجر والمقاهي.", days: "من ساعتين إلى 3 ساعات", season: "من أكتوبر إلى أبريل", around: "مشيًا",
      link: "دليل زيارة البلدة القديمة في العُلا", getH: "الوصول إلى البلدة القديمة بسيارة خاصة", getText: "نوصلك إلى فندقك في العُلا من مدينة أخرى ونأخذك منه عند المغادرة. والبلدة القديمة للمشاة وتبقى السيارات خارجها. ولا نقدم رحلات داخل العُلا.", ctaH: "مسافر إلى العُلا؟",
      sights: [
        ["البيوت الطينية", "بُنيت البيوت متلاصقة حتى صار الصف الخارجي سورًا للبلدة. وكانت الأزقة الضيقة المسقوفة تخفف حر الصيف.", "ساعة"],
        ["القلعة", "حصن صغير على صخرة وسط البلدة. ترى من أعلاه الأسطح من جهة وبساتين النخيل من الجهة الأخرى.", "30 دقيقة"],
        ["الطنطورة", "علامة حجرية بسيطة كان ظلها يخبر المزارعين ببداية الشتاء وموسم الزراعة. ومنها أخذ مهرجان شتاء طنطورة اسمه.", "10 دقائق"],
        ["شارع السوق", "متاجر مرممة وأكشاك حرف ومقاهٍ ومطاعم على حافة البيوت القديمة، وأجمل أوقاته بعد الغروب.", "من ساعة إلى ساعتين"],
      ],
      plan: [["آخر النهار", "ابدأ بالقلعة حين يسقط الضوء المنخفض على الأسطح والنخيل."], ["قبل الظلام", "شاهد الأزقة القديمة مع مرشد إن توفرت جولة، فبعض الأجزاء مغلق دونه حفاظًا على السلامة."], ["الغروب", "امشِ في شارع السوق مع إضاءة المصابيح."], ["المساء", "عشاء هنا، أو تابع مشيًا إلى مقاهي الجديدة ومساحاتها الفنية القريبة."]],
      know: [
        { h: "لماذا رحل السكان", p: ["نشأت بجوارها بلدة حديثة فيها بيوت جديدة وماء وكهرباء، فانتقلت العائلات تدريجيًا حتى غادر آخرها في الثمانينيات. ودون ترميم أتلفت الأمطار والرياح الجدران الطينية سريعًا."] },
        { h: "الجولات والتذاكر", p: ["شارع السوق مفتوح للمشي. أما الدخول بين البيوت القديمة فقد يحتاج إلى تذكرة أو جولة مرشدة، وتجدها في الموقع الرسمي Experience AlUla. وقد تُغلق أعمال الترميم بعض الأجزاء فجأة."] },
        { h: "المشي في البلدة", p: ["الأزقة غير مستوية ودرج القلعة حاد، فالبس حذاءً مسطحًا مغلقًا. أما شارع السوق فمستوٍ وأسهل كثيرًا للكراسي المتحركة وعربات الأطفال."] },
        { h: "آداب الزيارة", p: ["لا تستند إلى الجدران الطينية ولا تصعد عليها لأنها سهلة الكسر. وبعض العاملين هنا من عائلات سكنت هذه البيوت، ويسعدهم غالبًا أن يحدثوك عنها."] },
      ],
      faqs: [
        { q: "كم عمر البلدة القديمة في العُلا؟", a: "ترجعها المصادر إلى ما بين القرنين العاشر والثالث عشر الميلاديين. وبقيت مسكونة حتى الثمانينيات." },
        { q: "هل زيارة البلدة القديمة مجانية؟", a: "المشي في شارع السوق مجاني. أما الجولات المرشدة بين البيوت القديمة فتحتاج إلى تذكرة." },
        { q: "ما أفضل وقت لزيارة البلدة القديمة؟", a: "من آخر النهار إلى المساء. ترى البيوت في ضوء جميل ثم تكون المتاجر والمطاعم مفتوحة." },
        { q: "هل البلدة القديمة هي الجديدة نفسها؟", a: "لا. البلدة القديمة هي البلدة الطينية التاريخية، والجديدة هي الحي الأحدث بجوارها ويشتهر اليوم بالفن والمقاهي." },
      ],
    },
  },
  {
    slug: "alula-oasis-trail", placeId: "alula", outside: true, photo: "alula-oasis", second: "alula-oasis-path", from: ["madinah", "med", "yanbu", "hail", "tabuk", "jeddah"],
    en: {
      name: "AlUla Oasis Trail", title: "AlUla Oasis Heritage Trail: walking guide to the palms", h1: "AlUla Oasis Heritage Trail: a walking guide", description: "Walking the AlUla Oasis Heritage Trail: palm groves, farms and mud-brick ruins between the Old Town and Dadan, how long it takes, what to bring and how to get there.",
      intro: "A walk of about 3 km through palm groves, farms and old mud-brick walls, between AlUla Old Town and Dadan. It is the greenest and quietest part of AlUla, and the reason people settled in the valley.", days: "1 to 1.5 hours one way", season: "October to April", around: "On foot",
      link: "Guide to the AlUla Oasis Trail", getH: "Getting to the AlUla oasis by private car", getText: "We drive you to your hotel in AlUla from another city, and collect you when you leave. The trail begins near the Old Town, a taxi ride or a walk from many hotels. We do not offer rides inside AlUla.", ctaH: "Travelling to AlUla?",
      sights: [
        ["The palm groves", "Tall date palms close over the path and keep it several degrees cooler than the open desert. The thickest shade is near the Old Town.", "30 minutes"],
        ["Farms under the trees", "Citrus, bananas, vegetables and herbs grow in the shade of the palms, as they have for generations. Most are private, so stay on the path.", "20 minutes"],
        ["Mud-brick ruins", "Walls and summer houses where families moved in the hot months to be near their trees and water.", "20 minutes"],
        ["The Dadan end", "The trail leads towards Dadan, capital of kingdoms older than Hegra, below its red cliff tombs. The site itself needs a separate ticket.", "Half a day with Dadan"],
      ],
      plan: [["Early morning", "Start about an hour after sunrise. It is cool, the birds are active and farmers are at work."], ["On the trail", "Follow the signs from the Old Town side towards Dadan, and keep to the marked path."], ["At the far end", "Visit Dadan if you have booked a tour, or arrange a taxi back. Walking both ways doubles the time."], ["Later", "Coffee or lunch in the Old Town, and a rest before the sunset."]],
      know: [
        { h: "How long is the trail?", p: ["Most guides say about 3 km, while some count the side paths and give up to 6 km. There is also a shorter guided walk sold by Experience AlUla. Ask locally which part is open when you visit."] },
        { h: "When to walk", p: ["Mornings and the last two hours before sunset are best from October to April. In summer the heat is dangerous in the middle of the day, even under the palms. The date harvest is in late summer and early autumn."] },
        { h: "What to bring", p: ["Water, a hat, flat shoes and something against insects. Parts of the path are sand and are not lit, so finish before dark."] },
        { h: "Respect the farms", p: ["Do not pick fruit or open gates, and ask before you photograph people. Take your rubbish with you, because the water channels feed the trees."] },
      ],
      faqs: [
        { q: "Is the AlUla Oasis Trail free?", a: "Guides describe the trail as free to walk on your own. Guided walks are sold on the Experience AlUla website." },
        { q: "How long does the oasis walk take?", a: "About an hour to an hour and a half one way at an easy pace, with stops for photos." },
        { q: "Is the trail suitable for children?", a: "Yes, for children who can walk 3 km. The path is mostly flat and shaded. Pushchairs are hard work on the sandy parts." },
        { q: "Where does the trail start?", a: "On the side of the valley next to AlUla Old Town. It leads north through the palms towards Dadan." },
      ],
    },
    ar: {
      name: "مسار واحة العُلا", title: "مسار واحة العُلا التراثي: دليل المشي بين النخيل", h1: "مسار واحة العُلا التراثي: دليل المشي", description: "المشي في مسار واحة العُلا التراثي: بساتين النخيل والمزارع والأطلال الطينية بين البلدة القديمة ودادان والمدة وما تحمله وكيف تصل.",
      intro: "مشي نحو 3 كم بين بساتين النخيل والمزارع والجدران الطينية القديمة من البلدة القديمة إلى دادان. وهو أكثر أجزاء العُلا خضرة وهدوءًا، ومن أجله استقر الناس في الوادي.", days: "من ساعة إلى ساعة ونصف لكل اتجاه", season: "من أكتوبر إلى أبريل", around: "مشيًا",
      link: "دليل مسار واحة العُلا", getH: "الوصول إلى واحة العُلا بسيارة خاصة", getText: "نوصلك إلى فندقك في العُلا من مدينة أخرى ونأخذك منه عند المغادرة. يبدأ المسار قرب البلدة القديمة، وتصل إليه من كثير من الفنادق مشيًا أو بسيارة أجرة. ولا نقدم رحلات داخل العُلا.", ctaH: "مسافر إلى العُلا؟",
      sights: [
        ["بساتين النخيل", "يظلل النخيل العالي الممر فيكون أبرد بعدة درجات من الصحراء المفتوحة. وأكثف ظل قرب البلدة القديمة.", "30 دقيقة"],
        ["المزارع تحت الأشجار", "حمضيات وموز وخضار وأعشاب تنمو في ظل النخيل منذ أجيال. معظمها ملك خاص، فالتزم الممر.", "20 دقيقة"],
        ["الأطلال الطينية", "جدران وبيوت صيفية كانت العائلات تنتقل إليها في الأشهر الحارة لتكون قرب نخيلها ومائها.", "20 دقيقة"],
        ["جهة دادان", "يتجه المسار نحو دادان، عاصمة ممالك أقدم من الحِجر، أسفل مدافنها في الجبل الأحمر. ويحتاج الموقع نفسه إلى تذكرة منفصلة.", "نصف يوم مع دادان"],
      ],
      plan: [["الصباح الباكر", "ابدأ بعد الشروق بنحو ساعة، فالجو معتدل والطيور نشطة والمزارعون في عملهم."], ["على المسار", "اتبع اللوحات من جهة البلدة القديمة نحو دادان والتزم الممر المحدد."], ["في النهاية", "زر دادان إن حجزت جولة، أو رتب سيارة أجرة للعودة. والمشي ذهابًا وعودة يضاعف الوقت."], ["بعد ذلك", "قهوة أو غداء في البلدة القديمة ثم راحة قبل الغروب."]],
      know: [
        { h: "كم يبلغ طول المسار؟", p: ["تذكر معظم الأدلة نحو 3 كم، ويحسب بعضها الممرات الجانبية فيصل إلى 6 كم. وتوجد أيضًا جولة مرشدة أقصر من Experience AlUla. اسأل هناك عن الجزء المفتوح وقت زيارتك."] },
        { h: "متى تمشي", p: ["الصباح وآخر ساعتين قبل الغروب هما الأفضل من أكتوبر إلى أبريل. وفي الصيف يكون حر الظهيرة خطرًا حتى تحت النخيل. وموسم التمر في أواخر الصيف وبداية الخريف."] },
        { h: "ماذا تحمل معك", p: ["ماء وقبعة وحذاء مسطح وطارد للحشرات. أجزاء من الممر رملية وغير مضاءة، فأنهِ المشي قبل الظلام."] },
        { h: "احترام المزارع", p: ["لا تقطف الثمار ولا تفتح البوابات، واستأذن قبل تصوير الناس. وخذ نفاياتك معك لأن قنوات الماء تسقي الأشجار."] },
      ],
      faqs: [
        { q: "هل مسار واحة العُلا مجاني؟", a: "تذكر الأدلة أن المشي فيه وحدك مجاني. أما الجولات المرشدة فتُباع في موقع Experience AlUla." },
        { q: "كم يستغرق المشي في الواحة؟", a: "من ساعة إلى ساعة ونصف لكل اتجاه على مهل مع التوقف للتصوير." },
        { q: "هل المسار مناسب للأطفال؟", a: "نعم لمن يستطيع مشي 3 كم، فالممر مستوٍ ومظلل في معظمه. وتصعب عربات الأطفال في الأجزاء الرملية." },
        { q: "من أين يبدأ المسار؟", a: "من جهة الوادي المجاورة للبلدة القديمة، ثم يتجه شمالًا بين النخيل نحو دادان." },
      ],
    },
  },
  {
    slug: "aljadidah", placeId: "alula", outside: true, photo: "aljadidah", second: "alula-market", from: ["madinah", "med", "yanbu", "hail", "tabuk", "jeddah"],
    en: {
      name: "AlJadidah", title: "AlJadidah Arts District, AlUla: cafés, art and visitor guide", h1: "AlJadidah Arts District in AlUla: a visitor's guide", description: "Visiting AlJadidah Arts District in AlUla: galleries, street art, Madrasat Addeera, cafés and restaurants, the best time to go and how to get there by car.",
      intro: "The newer town beside AlUla Old Town, where families moved in the 20th century. Its low streets are now an arts district with galleries, murals, workshops and places to eat.", days: "2 hours, best in the evening", season: "October to April", around: "On foot",
      link: "Guide to AlJadidah Arts District", getH: "Getting to AlJadidah by private car", getText: "We drive you to your hotel in AlUla from another city, and collect you when you leave. AlJadidah is easy to walk once you are there, and a taxi brings you from hotels further out. We do not offer rides inside AlUla.", ctaH: "Travelling to AlUla?",
      sights: [
        ["Galleries and Design Space", "Small exhibitions of art and design, many by Saudi artists. They change through the year, and entry rules depend on the show.", "45 minutes"],
        ["Street art and murals", "Calligraphy and paintings on walls along the main streets and side lanes. Walk without a plan and look up.", "30 minutes"],
        ["Madrasat Addeera", "A former girls' school, now a centre where local women learn and teach crafts such as ceramics, weaving and textiles. You can often buy the work.", "30 minutes"],
        ["Cafés and restaurants", "Coffee roasters, bakeries and simple restaurants with tables outside. Prices are often lower than in the resorts.", "1 hour"],
      ],
      plan: [["Late afternoon", "Start with the galleries and Madrasat Addeera, which may close earlier than the cafés."], ["Sunset", "Walk the side streets for the murals while there is still light."], ["Evening", "Dinner or coffee outside. This is when the district is liveliest, above all at weekends and in the festival season."], ["Before you leave", "Cross to the Old Town market street nearby and see the houses lit up."]],
      know: [
        { h: "What the name means", p: ["AlJadidah means the new one. It was the new town when people left the mud-brick houses next door, so it is new only beside the Old Town. Visit both and you see how life in AlUla changed in one century."] },
        { h: "Events", p: ["Music, film nights and art shows are held here in the cool season, above all during the AlUla festivals. Dates change each year, so look at the Experience AlUla website before you travel."] },
        { h: "Good to know", p: ["Many shops close in the middle of the day and around prayer times, and open late into the evening. In Ramadan the district wakes up after Iftar."] },
        { h: "Families", p: ["The main streets are flat and partly closed to cars, which is easy with children and wheelchairs. Hands-on workshops suit older children, but book them ahead."] },
      ],
      faqs: [
        { q: "What is AlJadidah in AlUla?", a: "The newer town next to the Old Town, now an arts district with galleries, murals, craft workshops, cafés and restaurants." },
        { q: "Is there an entry fee for AlJadidah?", a: "No. The streets are open to everyone. Some exhibitions, workshops and events need a ticket." },
        { q: "What is the best time to visit AlJadidah?", a: "From about an hour before sunset into the evening, when the cafés are open and the streets are busy." },
        { q: "How far is AlJadidah from the Old Town?", a: "They are next to each other, and you can walk between them." },
      ],
    },
    ar: {
      name: "الجديدة", title: "حي الجديدة للفنون في العُلا: المقاهي والفن ودليل الزائر", h1: "حي الجديدة للفنون في العُلا: دليل الزائر", description: "زيارة حي الجديدة للفنون في العُلا: المعارض والجداريات ومدرسة الديرة والمقاهي والمطاعم وأفضل وقت وكيف تصل بالسيارة.",
      intro: "البلدة الأحدث بجوار البلدة القديمة، وإليها انتقلت العائلات في القرن العشرين. وشوارعها اليوم حي للفنون فيه معارض وجداريات وورش وأماكن للطعام.", days: "ساعتان والمساء أفضل", season: "من أكتوبر إلى أبريل", around: "مشيًا",
      link: "دليل زيارة حي الجديدة للفنون", getH: "الوصول إلى حي الجديدة بسيارة خاصة", getText: "نوصلك إلى فندقك في العُلا من مدينة أخرى ونأخذك منه عند المغادرة. والمشي في الجديدة سهل، وتصل إليها بسيارة أجرة من الفنادق البعيدة. ولا نقدم رحلات داخل العُلا.", ctaH: "مسافر إلى العُلا؟",
      sights: [
        ["المعارض ومساحة التصميم", "معارض صغيرة للفن والتصميم، كثير منها لفنانين سعوديين. تتغير خلال العام ويختلف الدخول بحسب المعرض.", "45 دقيقة"],
        ["الجداريات", "خطوط ورسوم على جدران الشوارع الرئيسية والأزقة الجانبية. امشِ دون خطة وانظر إلى الأعلى.", "30 دقيقة"],
        ["مدرسة الديرة", "مدرسة بنات سابقة أصبحت مركزًا تتعلم فيه نساء العُلا الحرف ويعلّمنها، مثل الخزف والنسيج. ويمكنك غالبًا شراء أعمالهن.", "30 دقيقة"],
        ["المقاهي والمطاعم", "محامص قهوة ومخابز ومطاعم بسيطة بطاولات في الخارج. وأسعارها غالبًا أقل من المنتجعات.", "ساعة"],
      ],
      plan: [["آخر النهار", "ابدأ بالمعارض ومدرسة الديرة لأنها قد تغلق قبل المقاهي."], ["الغروب", "امشِ في الشوارع الجانبية لمشاهدة الجداريات قبل أن يختفي الضوء."], ["المساء", "عشاء أو قهوة في الخارج. وهنا يكون الحي في أوج حركته، خاصة في عطلة نهاية الأسبوع وموسم المهرجانات."], ["قبل المغادرة", "اعبر إلى شارع السوق في البلدة القديمة القريبة وشاهد البيوت مضاءة."]],
      know: [
        { h: "معنى الاسم", p: ["كانت الجديدة هي البلدة الجديدة حين ترك الناس البيوت الطينية المجاورة، فهي جديدة بالنسبة إلى البلدة القديمة فقط. وزيارة الاثنتين تريك كيف تغيرت الحياة في العُلا خلال قرن واحد."] },
        { h: "الفعاليات", p: ["تقام هنا عروض موسيقية وليالي أفلام ومعارض في الموسم المعتدل، خاصة خلال مهرجانات العُلا. تتغير المواعيد كل عام، فراجع موقع Experience AlUla قبل السفر."] },
        { h: "معلومات مفيدة", p: ["تغلق متاجر كثيرة وسط النهار وقرب أوقات الصلاة، وتفتح حتى وقت متأخر من المساء. وفي رمضان يبدأ نشاط الحي بعد الإفطار."] },
        { h: "العائلات", p: ["الشوارع الرئيسية مستوية وبعضها مغلق أمام السيارات، وهذا سهل مع الأطفال والكراسي المتحركة. وتناسب الورش العملية الأطفال الأكبر سنًا، لكن احجزها مسبقًا."] },
      ],
      faqs: [
        { q: "ما هو حي الجديدة في العُلا؟", a: "البلدة الأحدث بجوار البلدة القديمة، وهي اليوم حي للفنون فيه معارض وجداريات وورش حرف ومقاهٍ ومطاعم." },
        { q: "هل توجد رسوم لدخول الجديدة؟", a: "لا. الشوارع مفتوحة للجميع. وتحتاج بعض المعارض والورش والفعاليات إلى تذكرة." },
        { q: "ما أفضل وقت لزيارة الجديدة؟", a: "من قبل الغروب بنحو ساعة إلى المساء، حين تفتح المقاهي وتنشط الشوارع." },
        { q: "كم تبعد الجديدة عن البلدة القديمة؟", a: "هما متجاورتان ويمكنك المشي بينهما." },
      ],
    },
  },
];
export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
export const guideFor = (placeId: string) => guides.find((g) => g.placeId === placeId);
/** The city guide first, then the guides to single sights there. */
export const guidesFor = (placeId: string) => guides.filter((g) => g.placeId === placeId);

export const guideLink = (g: Guide, locale: Locale) => g[locale].link ?? guideUi[locale].link(g[locale].name);

export const guideUi: Record<Locale, { days: string; season: string; around: string; sights: string; plan: string; get: (n: string) => string; getText: string; faq: (n: string) => string; more: string; cta: (n: string) => string; ctaText: string; link: (n: string) => string; note: string }> = {
  en: {
    days: "How long", season: "Best months", around: "Getting around", sights: "What to see", plan: "A suggested plan", get: (n) => `Getting to ${n} by private car`, getText: "We drive you from your city to your hotel, and collect you when you leave. We do not run tours inside the city.",
    faq: (n) => `Questions about visiting ${n}`, more: "Other city guides", cta: (n) => `Ready for ${n}?`, ctaText: "Tell us your city and date. You see one price for the whole car before you decide.",
    link: (n) => `What to see in ${n}`, note: "Opening hours and tickets change. Check the official website of each place before you go.",
  },
  ar: {
    days: "المدة", season: "أفضل الشهور", around: "التنقل", sights: "ماذا تزور", plan: "خطة مقترحة", get: (n) => `الوصول إلى ${n} بسيارة خاصة`, getText: "نوصلك من مدينتك إلى فندقك ونأخذك عند المغادرة. ولا ننظم جولات داخل المدينة.",
    faq: (n) => `أسئلة عن زيارة ${n}`, more: "أدلة مدن أخرى", cta: (n) => `مستعد لزيارة ${n}؟`, ctaText: "أخبرنا بمدينتك وتاريخك، ويصلك سعر واحد للسيارة كاملة قبل أن تقرر.",
    link: (n) => `ماذا تزور في ${n}`, note: "تتغير أوقات العمل والتذاكر. راجع الموقع الرسمي لكل مكان قبل الذهاب.",
  },
};
