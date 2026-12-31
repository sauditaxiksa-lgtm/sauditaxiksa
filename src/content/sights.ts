import type { PhotoId } from "./photos";
import type { Locale } from "./places";

/**
 * Places worth seeing on the way. `road` lists the stretches a place belongs to, and `via` a city the road must pass through.
 * `detour` marks places off the direct road. Times are what most visitors need, not a promise.
 */
export type Sight = { photo: PhotoId; road?: [string, string][]; via?: string; start?: string; minutes: number; detour?: boolean } & Record<Locale, { name: string; text: string }>;

export const sights: Record<string, Sight> = {
  balad: { photo: "balad", start: "jed", minutes: 90,
    en: { name: "Al-Balad, old Jeddah", text: "Coral-stone houses with carved wooden balconies, listed by UNESCO. Best in the late afternoon." },
    ar: { name: "جدة التاريخية (البلد)", text: "بيوت من الحجر المرجاني برواشين خشبية منقوشة، مدرجة في قائمة اليونسكو. أفضل وقت لها آخر النهار." } },
  hada: { photo: "taif", road: [["makkah", "taif"]], minutes: 30,
    en: { name: "Al Hada viewpoint", text: "The top of the mountain road, with the whole descent below you and cooler air." },
    ar: { name: "مطل الهدا", text: "أعلى طريق الجبل، والمنحدر كله أمامك مع هواء أبرد." } },
  badr: { photo: "badr", road: [["jeddah", "madinah"], ["makkah", "madinah"], ["madinah", "yanbu"]], minutes: 60, detour: true,
    en: { name: "Badr", text: "The town of the battle in the second year of the Hijrah, with the martyrs' cemetery, among palms and sand." },
    ar: { name: "بدر", text: "بلدة الغزوة في السنة الثانية للهجرة ومقبرة الشهداء، بين النخيل والرمال." } },
  khaybar: { photo: "khaybar", road: [["madinah", "tabuk"]], minutes: 60,
    en: { name: "Khaybar oasis", text: "Ruined mud-brick villages and forts above a long valley of palms, on a black lava field." },
    ar: { name: "واحة خيبر", text: "قرى طينية وحصون قديمة فوق وادٍ طويل من النخيل وسط حرة بركانية سوداء." } },
  tayma: { photo: "tayma", road: [["madinah", "tabuk"], ["hail", "tabuk"]], minutes: 60,
    en: { name: "Tayma old town", text: "Lanes between palm gardens and the great Haddaj well, in an oasis known since Babylonian times." },
    ar: { name: "تيماء القديمة", text: "أزقة بين بساتين النخيل وبئر هداج الكبيرة، في واحة معروفة منذ زمن البابليين." } },
  jubbah: { photo: "jubbah", road: [["hail", "sakaka"], ["hail", "aljouf"]], minutes: 90,
    en: { name: "Jubbah rock art", text: "Carved people, camels and ibex thousands of years old, on a rock ridge in the Nefud sands. A UNESCO site." },
    ar: { name: "نقوش جبة", text: "نقوش لأشخاص وإبل ووعول عمرها آلاف السنين على جبل وسط رمال النفود، ضمن قائمة اليونسكو." } },
  petra: { photo: "petra", road: [["tabuk", "amman"]], minutes: 240, detour: true,
    en: { name: "Petra", text: "The rose-red Nabataean city and its Treasury. Buy tickets at the gate or online, and start early." },
    ar: { name: "البتراء", text: "مدينة الأنباط الوردية وخزنتها الشهيرة. التذاكر عند البوابة أو عبر الإنترنت، وابدأ مبكرًا." } },
  wahbah: { photo: "wahbah", road: [["taif", "riyadh"]], minutes: 60, detour: true,
    en: { name: "Al Wahbah crater", text: "A volcanic crater about two kilometres wide with a white salt floor. The view from the rim is enough for most people." },
    ar: { name: "فوهة الوعبة", text: "فوهة بركانية عرضها نحو كيلومترين وقاعها ملح أبيض. ويكتفي معظم الزوار بالمنظر من الحافة." } },
  ushaiger: { photo: "ushaiger", road: [["qassim", "riyadh"]], minutes: 60, detour: true,
    en: { name: "Ushaiger heritage village", text: "One of the oldest towns in Najd: mud-brick houses, small mosques and palm-shaded lanes that families still look after." },
    ar: { name: "قرية أشيقر التراثية", text: "من أقدم بلدات نجد: بيوت طينية ومساجد صغيرة وأزقة يظللها النخيل ولا يزال الأهالي يعتنون بها." } },
  qarah: { photo: "qarah", road: [["riyadh", "dammam"], ["riyadh", "doha"]], minutes: 90, detour: true,
    en: { name: "Al Qarah Mountain, Al Ahsa", text: "Tall narrow caves that stay cool in summer, in the middle of one of the largest palm oases in the world." },
    ar: { name: "جبل القارة في الأحساء", text: "كهوف عالية ضيقة تبقى باردة في الصيف وسط واحدة من أكبر واحات النخيل في العالم." } },
  dates: { photo: "dates", via: "qassim", minutes: 45,
    en: { name: "Buraydah date market", text: "One of the largest date markets in the world. The harvest weeks in August and September are the liveliest; come early." },
    ar: { name: "سوق التمور في بريدة", text: "من أكبر أسواق التمور في العالم. أنشط أوقاته أسابيع الموسم في أغسطس وسبتمبر، وتعال مبكرًا." } },
  causeway: { photo: "causeway", road: [["khobar", "manama"]], minutes: 30,
    en: { name: "King Fahd Causeway island", text: "The island halfway across the sea bridge, for a short break and a photo by the water." },
    ar: { name: "جزيرة جسر الملك فهد", text: "الجزيرة في منتصف الجسر البحري، لاستراحة قصيرة وصورة على الماء." } },
  zayed: { photo: "zayed", via: "abudhabi", minutes: 90,
    en: { name: "Sheikh Zayed Grand Mosque", text: "The white marble mosque of Abu Dhabi, open to all visitors. Entry is free, but register online first and dress modestly." },
    ar: { name: "جامع الشيخ زايد الكبير", text: "جامع أبوظبي ذو الرخام الأبيض، مفتوح لجميع الزوار. الدخول مجاني مع التسجيل المسبق عبر الإنترنت واللباس المحتشم." } },
  theeain: { photo: "theeain", road: [["taif", "abha"]], minutes: 60, detour: true,
    en: { name: "Thee Ain village", text: "Old stone houses stacked on a white marble hill below the mountains of Al Baha, beside a spring and banana gardens." },
    ar: { name: "قرية ذي عين", text: "بيوت حجرية قديمة على تلة من المرو الأبيض أسفل جبال الباحة، بجوار عين ماء ومزارع موز." } },
  rijal: { photo: "rijal", road: [["abha", "jazan"]], minutes: 90, detour: true,
    en: { name: "Rijal Almaa", text: "Tall stone houses with painted shutters in a green valley below Abha." },
    ar: { name: "رجال ألمع", text: "بيوت حجرية عالية بنوافذ ملونة في وادٍ أخضر أسفل أبها." } },
};
const duration: Record<Locale, (m: number) => string> = {
  en: (m) => (m < 60 ? `${m} min` : `${m / 60} h`.replace(".5", "½")),
  ar: (m) => (m < 60 ? `${m} دقيقة` : m === 60 ? "ساعة" : m === 90 ? "ساعة ونصف" : m === 120 ? "ساعتان" : `${m / 60} ساعات`),
};
export const sightTime = (id: string, locale: Locale) => duration[locale](sights[id].minutes);
export const sightText: Record<Locale, { h: (a: string, b: string) => string; p: string; detour: string; add: string; added: string; book: (n: number) => string; more: string }> = {
  en: { h: (a, b) => `Stops between ${a} and ${b}`, p: "Break the drive with something worth seeing. Choose up to four, and the driver waits while you look around.", detour: "Longer road", add: "Add to trip", added: "Added", book: (n) => (n === 0 ? "Get a price without stops" : n === 1 ? "Get a price with 1 stop" : `Get a price with ${n} stops`), more: "The stops are counted in your fixed price. Entry tickets are not included." },
  ar: { h: (a, b) => `أماكن تتوقف عندها بين ${a} و${b}`, p: "اجعل للطريق متعة. اختر حتى أربعة أماكن وينتظرك السائق أثناء الزيارة.", detour: "طريق أطول", add: "أضف إلى الرحلة", added: "أُضيف", book: (n) => (n === 0 ? "اطلب السعر دون توقفات" : n === 1 ? "اطلب السعر مع توقف واحد" : n === 2 ? "اطلب السعر مع توقفين" : `اطلب السعر مع ${n} توقفات`), more: "تُحسب التوقفات ضمن السعر الثابت، ولا يشمل تذاكر الدخول." },
};
