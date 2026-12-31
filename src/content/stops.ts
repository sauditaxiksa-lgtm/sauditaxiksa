import { findRoute, getPlace, type Locale } from "./places";
import { sights, sightTime } from "./sights";

/** Stops a customer can ask for on the way. Ids are saved with the booking, so keep them stable. */
const named: Record<string, Record<Locale, string>> = {
  miqat: { en: "Miqat, to enter ihram", ar: "الميقات للإحرام" },
  quba: { en: "Quba Mosque, on the way out of Madinah", ar: "مسجد قباء عند الخروج من المدينة" },
  meal: { en: "Meal break", ar: "توقف لتناول الطعام" },
  night: { en: "Night on the way (you book the hotel)", ar: "مبيت في الطريق (الفندق على حسابك)" },
};
export const MAX_STOPS = 4;

/** Sights on the road between two places, in the order you pass them. */
export function sightsFor(from?: string | null, to?: string | null): string[] {
  const path = findRoute(from, to)?.path;
  if (!path) return [];
  const ids = Object.keys(sights);
  // Where on the road each sight comes, or -1 when it is on another road.
  const at = (id: string) => {
    const { start, via, road } = sights[id];
    if (start) return start === from ? 0 : -1;
    if (via) return path.slice(1, -1).includes(via) ? path.indexOf(via) : -1;
    // Sights on the same stretch are listed in the direction of `road`; driven the other way, their order turns round.
    for (let i = 0; i + 1 < path.length; i++) for (const [x, y] of road ?? []) {
      if (path[i] === x && path[i + 1] === y) return i + ids.indexOf(id) / 100;
      if (path[i] === y && path[i + 1] === x) return i + 0.99 - ids.indexOf(id) / 100;
    }
    return -1;
  };
  return ids.map((id) => ({ id, i: at(id) })).filter((x) => x.i >= 0).sort((a, b) => a.i - b.i).map((x) => x.id);
}

/** What can be offered between two places, judged by the road. */
export function stopsFor(from?: string | null, to?: string | null): string[] {
  const r = findRoute(from, to);
  if (!r) return [];
  const a = getPlace(from)!.node, b = getPlace(to)!.node, out: string[] = [];
  if (b === "makkah" && a !== "jeddah") out.push("miqat");
  if (a === "madinah") out.push("quba");
  out.push(...sightsFor(from, to));
  // Makkah is not offered as a stop: not every traveller may enter it.
  for (const n of r.path.slice(1, -1)) if (n !== "makkah" && getPlace(n)) out.push(`city-${n}`);
  if (r.km >= 200) out.push("meal");
  if (r.km >= 1000) out.push("night");
  return out;
}
export const stopLabel = (id: string, locale: Locale) => {
  if (Object.hasOwn(sights, id)) return `${sights[id][locale].name} (${sightTime(id, locale)})`;
  const city = id.startsWith("city-") && getPlace(id.slice(5));
  return city ? (locale === "ar" ? `توقف في ${city.ar}` : `Stop in ${city.en}`) : (named[id]?.[locale] ?? id);
};
export const stopText: Record<Locale, { h: string; hint: string }> = {
  en: { h: "Stops on the way", hint: "Choose up to four. Short breaks for prayer and rest are always possible. Other stops are counted in your price." },
  ar: { h: "توقفات في الطريق", hint: "اختر حتى أربعة. التوقف القصير للصلاة والراحة متاح دائمًا، أما التوقفات الأخرى فتُحسب ضمن السعر." },
};
