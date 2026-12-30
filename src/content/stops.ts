import { findRoute, getPlace, type Locale } from "./places";

/** Stops a customer can ask for on the way. Ids are saved with the booking, so keep them stable. */
const named: Record<string, Record<Locale, string>> = {
  miqat: { en: "Miqat, to enter ihram", ar: "الميقات للإحرام" },
  quba: { en: "Quba Mosque, on the way out of Madinah", ar: "مسجد قباء عند الخروج من المدينة" },
  badr: { en: "Badr (a longer road)", ar: "بدر (طريق أطول)" },
  hada: { en: "Al Hada viewpoint", ar: "مطل الهدا" },
  meal: { en: "Meal break", ar: "توقف لتناول الطعام" },
  night: { en: "Night on the way (you book the hotel)", ar: "مبيت في الطريق (الفندق على حسابك)" },
};
export const MAX_STOPS = 4;

/** What can be offered between two places, judged by the road. */
export function stopsFor(from?: string | null, to?: string | null): string[] {
  const r = findRoute(from, to);
  if (!r) return [];
  const a = getPlace(from)!.node, b = getPlace(to)!.node, out: string[] = [];
  const road = (x: string, y: string) => r.path.some((n, i) => (n === x && r.path[i + 1] === y) || (n === y && r.path[i + 1] === x));
  if (b === "makkah" && a !== "jeddah") out.push("miqat");
  if (a === "madinah") out.push("quba");
  if (road("jeddah", "madinah") || road("makkah", "madinah") || road("madinah", "yanbu")) out.push("badr");
  if (road("makkah", "taif")) out.push("hada");
  // Makkah is not offered as a stop: not every traveller may enter it.
  for (const n of r.path.slice(1, -1)) if (n !== "makkah" && getPlace(n)) out.push(`city-${n}`);
  if (r.km >= 200) out.push("meal");
  if (r.km >= 1000) out.push("night");
  return out;
}
export const stopLabel = (id: string, locale: Locale) => {
  const city = id.startsWith("city-") && getPlace(id.slice(5));
  return city ? (locale === "ar" ? `توقف في ${city.ar}` : `Stop in ${city.en}`) : (named[id]?.[locale] ?? id);
};
export const stopText: Record<Locale, { h: string; hint: string }> = {
  en: { h: "Stops on the way", hint: "Choose up to four. Short breaks for prayer and rest are always possible. Other stops are counted in your price." },
  ar: { h: "توقفات في الطريق", hint: "اختر حتى أربعة. التوقف القصير للصلاة والراحة متاح دائمًا، أما التوقفات الأخرى فتُحسب ضمن السعر." },
};
