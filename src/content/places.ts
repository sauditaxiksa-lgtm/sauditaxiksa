export type Country = "SA" | "BH" | "AE" | "QA" | "KW" | "JO";
export type Locale = "en" | "ar";

export const countries: Record<Country, { en: string; ar: string }> = {
  SA: { en: "Saudi Arabia", ar: "السعودية" },
  BH: { en: "Bahrain", ar: "البحرين" },
  AE: { en: "United Arab Emirates", ar: "الإمارات" },
  QA: { en: "Qatar", ar: "قطر" },
  KW: { en: "Kuwait", ar: "الكويت" },
  JO: { en: "Jordan", ar: "الأردن" },
};

export type Place = {
  id: string;
  country: Country;
  en: string;
  ar: string;
  /** Node on the road graph. Airports share the node of their city. */
  node: string;
  airport?: string;
};

const city = (id: string, country: Country, en: string, ar: string): Place => ({ id, country, en, ar, node: id });
const airport = (id: string, country: Country, en: string, ar: string, node: string, code: string): Place => ({
  id, country, en, ar, node, airport: code,
});

export const places: Place[] = [
  airport("jed", "SA", "Jeddah Airport (JED)", "مطار جدة (JED)", "jeddah", "JED"),
  airport("ruh", "SA", "Riyadh Airport (RUH)", "مطار الرياض (RUH)", "riyadh", "RUH"),
  airport("med", "SA", "Madinah Airport (MED)", "مطار المدينة (MED)", "madinah", "MED"),
  airport("dmm", "SA", "Dammam Airport (DMM)", "مطار الدمام (DMM)", "dammam", "DMM"),
  city("riyadh", "SA", "Riyadh", "الرياض"),
  city("jeddah", "SA", "Jeddah", "جدة"),
  city("makkah", "SA", "Makkah", "مكة المكرمة"),
  city("madinah", "SA", "Madinah", "المدينة المنورة"),
  city("dammam", "SA", "Dammam", "الدمام"),
  city("khobar", "SA", "Al Khobar", "الخبر"),
  city("jubail", "SA", "Jubail", "الجبيل"),
  city("alahsa", "SA", "Al Ahsa", "الأحساء"),
  city("taif", "SA", "Taif", "الطائف"),
  city("abha", "SA", "Abha", "أبها"),
  city("tabuk", "SA", "Tabuk", "تبوك"),
  city("hail", "SA", "Hail", "حائل"),
  city("alula", "SA", "AlUla", "العلا"),
  city("yanbu", "SA", "Yanbu", "ينبع"),
  city("najran", "SA", "Najran", "نجران"),
  city("jazan", "SA", "Jazan", "جازان"),
  city("qassim", "SA", "Qassim (Buraydah)", "القصيم (بريدة)"),
  city("alkharj", "SA", "Al Kharj", "الخرج"),
  city("kaec", "SA", "KAEC (King Abdullah Economic City)", "مدينة الملك عبدالله الاقتصادية"),
  city("aljouf", "SA", "Al Jouf (Sakaka)", "الجوف (سكاكا)"),
  city("arar", "SA", "Arar", "عرعر"),
  city("rafha", "SA", "Rafha", "رفحاء"),
  city("turaif", "SA", "Turaif", "طريف"),
  city("qurayyat", "SA", "Qurayyat", "القريات"),
  city("hafar", "SA", "Hafar Al Batin", "حفر الباطن"),
  city("wajh", "SA", "Al Wajh", "الوجه"),
  city("redsea", "SA", "Red Sea Destination", "وجهة البحر الأحمر"),
  city("neom", "SA", "NEOM", "نيوم"),
  city("bisha", "SA", "Bisha", "بيشة"),
  city("albaha", "SA", "Al Baha", "الباحة"),
  city("dawadmi", "SA", "Dawadmi", "الدوادمي"),
  city("wadi", "SA", "Wadi Ad Dawasir", "وادي الدواسر"),
  city("sharurah", "SA", "Sharurah", "شرورة"),
  airport("tif", "SA", "Taif Airport (TIF)", "مطار الطائف (TIF)", "taif", "TIF"),
  airport("ahb", "SA", "Abha Airport (AHB)", "مطار أبها (AHB)", "abha", "AHB"),
  airport("tuu", "SA", "Tabuk Airport (TUU)", "مطار تبوك (TUU)", "tabuk", "TUU"),
  airport("elq", "SA", "Qassim Airport (ELQ)", "مطار القصيم (ELQ)", "qassim", "ELQ"),
  airport("has", "SA", "Hail Airport (HAS)", "مطار حائل (HAS)", "hail", "HAS"),
  airport("ulh", "SA", "AlUla Airport (ULH)", "مطار العلا (ULH)", "alula", "ULH"),
  airport("ynb", "SA", "Yanbu Airport (YNB)", "مطار ينبع (YNB)", "yanbu", "YNB"),
  airport("hof", "SA", "Al Ahsa Airport (HOF)", "مطار الأحساء (HOF)", "alahsa", "HOF"),
  airport("giz", "SA", "Jazan Airport (GIZ)", "مطار جازان (GIZ)", "jazan", "GIZ"),
  airport("eam", "SA", "Najran Airport (EAM)", "مطار نجران (EAM)", "najran", "EAM"),
  airport("ajf", "SA", "Al Jouf Airport (AJF)", "مطار الجوف (AJF)", "aljouf", "AJF"),
  airport("rae", "SA", "Arar Airport (RAE)", "مطار عرعر (RAE)", "arar", "RAE"),
  airport("rah", "SA", "Rafha Airport (RAH)", "مطار رفحاء (RAH)", "rafha", "RAH"),
  airport("tui", "SA", "Turaif Airport (TUI)", "مطار طريف (TUI)", "turaif", "TUI"),
  airport("ury", "SA", "Qurayyat Airport (URY)", "مطار القريات (URY)", "qurayyat", "URY"),
  airport("aqi", "SA", "Hafar Al Batin Airport (AQI)", "مطار حفر الباطن (AQI)", "hafar", "AQI"),
  airport("ejh", "SA", "Al Wajh Airport (EJH)", "مطار الوجه (EJH)", "wajh", "EJH"),
  airport("rsi", "SA", "Red Sea Airport (RSI)", "مطار البحر الأحمر (RSI)", "redsea", "RSI"),
  airport("num", "SA", "NEOM Bay Airport (NUM)", "مطار خليج نيوم (NUM)", "neom", "NUM"),
  airport("bhh", "SA", "Bisha Airport (BHH)", "مطار بيشة (BHH)", "bisha", "BHH"),
  airport("abt", "SA", "Al Baha Airport (ABT)", "مطار الباحة (ABT)", "albaha", "ABT"),
  airport("dwd", "SA", "Dawadmi Airport (DWD)", "مطار الدوادمي (DWD)", "dawadmi", "DWD"),
  airport("wae", "SA", "Wadi Ad Dawasir Airport (WAE)", "مطار وادي الدواسر (WAE)", "wadi", "WAE"),
  airport("shw", "SA", "Sharurah Airport (SHW)", "مطار شرورة (SHW)", "sharurah", "SHW"),
  city("manama", "BH", "Manama", "المنامة"),
  airport("bah", "BH", "Bahrain Airport (BAH)", "مطار البحرين (BAH)", "manama", "BAH"),
  city("dubai", "AE", "Dubai", "دبي"),
  city("abudhabi", "AE", "Abu Dhabi", "أبوظبي"),
  airport("dxb", "AE", "Dubai Airport (DXB)", "مطار دبي (DXB)", "dubai", "DXB"),
  airport("auh", "AE", "Abu Dhabi Airport (AUH)", "مطار أبوظبي (AUH)", "abudhabi", "AUH"),
  city("doha", "QA", "Doha", "الدوحة"),
  airport("doh", "QA", "Doha Airport (DOH)", "مطار الدوحة (DOH)", "doha", "DOH"),
  city("kuwait", "KW", "Kuwait City", "مدينة الكويت"),
  airport("kwi", "KW", "Kuwait Airport (KWI)", "مطار الكويت (KWI)", "kuwait", "KWI"),
  city("amman", "JO", "Amman", "عمّان"),
  airport("amm", "JO", "Amman Airport (AMM)", "مطار عمّان (AMM)", "amman", "AMM"),
];

const byId = new Map(places.map((p) => [p.id, p]));
export const getPlace = (id?: string | null) => (id ? byId.get(id) : undefined);
export const placeName = (id: string, locale: Locale = "en") => byId.get(id)?.[locale] ?? id;

/** Rough road distances in km between neighbouring nodes. Planning figures, not billing figures. */
const edges: [string, string, number][] = [
  ["jeddah", "makkah", 90], ["makkah", "taif", 90], ["taif", "riyadh", 780],
  ["jeddah", "madinah", 410], ["makkah", "madinah", 450], ["madinah", "yanbu", 230],
  ["jeddah", "yanbu", 330], ["madinah", "tabuk", 680], ["tabuk", "amman", 440],
  ["amman", "sakaka", 480], ["sakaka", "hail", 380], ["hail", "tabuk", 640],
  ["hail", "madinah", 420], ["hail", "qassim", 290], ["qassim", "madinah", 500],
  ["qassim", "riyadh", 350], ["riyadh", "dammam", 400], ["riyadh", "alahsa", 330],
  ["alahsa", "dammam", 150], ["alahsa", "khobar", 145], ["dammam", "khobar", 25],
  ["dammam", "jubail", 95], ["khobar", "manama", 60], ["jubail", "kuwait", 340],
  ["riyadh", "kuwait", 650], ["riyadh", "doha", 590], ["alahsa", "doha", 270], ["khobar", "doha", 320],
  ["riyadh", "abudhabi", 860], ["alahsa", "abudhabi", 600], ["khobar", "abudhabi", 660], ["doha", "abudhabi", 590],
  ["abudhabi", "dubai", 140], ["taif", "abha", 560], ["abha", "jazan", 200],
  ["jeddah", "jazan", 710], ["abha", "najran", 260], ["riyadh", "najran", 950], ["riyadh", "abha", 950],
  ["madinah", "alula", 330], ["alula", "tabuk", 450], ["alula", "hail", 430], ["alula", "yanbu", 370], ["kuwait", "qassim", 620], ["jeddah", "abha", 680],
  ["riyadh", "alkharj", 100], ["jeddah", "kaec", 120], ["kaec", "yanbu", 220], ["kaec", "madinah", 330],
  // Roads to the towns in `outlying`, measured with OpenStreetMap.
  ["aljouf", "arar", 165], ["aljouf", "hail", 390], ["aljouf", "tabuk", 475], ["aljouf", "qurayyat", 375], ["arar", "turaif", 245],
  ["arar", "rafha", 290], ["rafha", "hafar", 285], ["rafha", "hail", 420], ["rafha", "qassim", 510], ["turaif", "qurayyat", 155],
  ["qurayyat", "tabuk", 520], ["qurayyat", "amman", 190], ["hafar", "kuwait", 250], ["hafar", "qassim", 405], ["hafar", "riyadh", 500],
  ["hafar", "jubail", 415], ["hafar", "dammam", 485], ["wajh", "redsea", 115], ["wajh", "neom", 240], ["wajh", "tabuk", 345],
  ["wajh", "alula", 240], ["wajh", "yanbu", 315], ["redsea", "yanbu", 225], ["redsea", "alula", 255], ["redsea", "madinah", 465],
  ["neom", "tabuk", 175], ["bisha", "albaha", 210], ["bisha", "abha", 255], ["bisha", "wadi", 315], ["bisha", "taif", 425],
  ["bisha", "riyadh", 705], ["bisha", "najran", 460], ["albaha", "taif", 220], ["albaha", "abha", 330], ["dawadmi", "riyadh", 315],
  ["dawadmi", "qassim", 260], ["dawadmi", "taif", 570], ["dawadmi", "madinah", 645], ["wadi", "abha", 405], ["wadi", "najran", 420],
  ["wadi", "riyadh", 615], ["wadi", "taif", 600], ["sharurah", "najran", 340], ["sharurah", "wadi", 535], ["sharurah", "riyadh", 1055],
  ["neom", "alula", 400], ["dawadmi", "hafar", 510], ["hafar", "alahsa", 570], ["neom", "qurayyat", 635],
  ["qurayyat", "hail", 655], ["sharurah", "jazan", 660], ["aljouf", "alula", 690], ["dawadmi", "wadi", 700], ["bisha", "dawadmi", 710],
  ["bisha", "madinah", 750], ["wadi", "madinah", 820], ["qurayyat", "alula", 845],
];
export const roadEdges = edges;

/** Smaller towns, mostly served through their airport. A trip between two larger cities never runs through one of them. */
export const outlying = new Set(["aljouf", "arar", "rafha", "turaif", "qurayyat", "hafar", "wajh", "redsea", "neom", "bisha", "albaha", "dawadmi", "wadi", "sharurah"]);

/** Shortest path on the road graph. */
export function findRoute(fromId?: string | null, toId?: string | null) {
  const a = getPlace(fromId)?.node;
  const b = getPlace(toId)?.node;
  if (!a || !b || a === b) return null;
  const far = outlying.has(a) || outlying.has(b);
  const dist = new Map<string, number>([[a, 0]]);
  const prev = new Map<string, string>();
  const done = new Set<string>();
  for (;;) {
    let cur: string | undefined;
    for (const [n, d] of dist) if (!done.has(n) && (cur === undefined || d < dist.get(cur)!)) cur = n;
    if (cur === undefined) return null;
    if (cur === b) break;
    done.add(cur);
    for (const [x, y, km] of edges) {
      const next = x === cur ? y : y === cur ? x : null;
      if (!next || done.has(next) || (!far && outlying.has(next))) continue;
      const d = dist.get(cur)! + km;
      if (d < (dist.get(next) ?? Infinity)) { dist.set(next, d); prev.set(next, cur); }
    }
  }
  const path = [b];
  while (path[0] !== a) path.unshift(prev.get(path[0])!);
  const raw = dist.get(b)!;
  return { path, km: raw < 100 ? Math.round(raw / 5) * 5 : Math.round(raw / 10) * 10 };
}

/** We carry people between cities and countries. Rides within one urban area are not offered. */
export const MIN_KM = 50;
export const tooClose = (fromId?: string | null, toId?: string | null) => {
  const a = getPlace(fromId), b = getPlace(toId);
  if (!a || !b) return false;
  return a.node === b.node || (findRoute(a.id, b.id)?.km ?? 0) < MIN_KM;
};

export const isCrossBorder = (fromId: string, toId: string) => {
  const a = getPlace(fromId), b = getPlace(toId);
  return !!a && !!b && a.country !== b.country;
};

/** Order-independent id such as "BH-SA", used to match partners to the corridors they may serve. */
export const corridorKey = (a: Country, b: Country) => (a === b ? `${a}-domestic` : [a, b].sort().join("-"));
export function allCorridors() {
  const c = Object.keys(countries) as Country[];
  const out: { key: string; label: string }[] = c.map((x) => ({ key: `${x}-domestic`, label: `Within ${countries[x].en}` }));
  c.forEach((x, i) => c.slice(i + 1).forEach((y) => out.push({ key: corridorKey(x, y), label: `${countries[x].en} ⇄ ${countries[y].en}` })));
  return out;
}
