import { nodes } from "./map-data";
import { countries, findRoute, getPlace, type Locale } from "./places";

/** Names Google finds without doubt, where our own name is a region or a short form. */
const known: Record<string, string> = {
  jed: "King Abdulaziz International Airport, Jeddah", ruh: "King Khalid International Airport, Riyadh", med: "Prince Mohammad bin Abdulaziz International Airport, Madinah", dmm: "King Fahd International Airport, Dammam",
  alahsa: "Hofuf, Saudi Arabia", qassim: "Buraydah, Saudi Arabia", kaec: "King Abdullah Economic City, Saudi Arabia",
};
export const mapQuery = (id: string) => { const p = getPlace(id)!; return known[id] ?? `${p.en.replace(/ \(.*/, "")}, ${countries[p.country].en}`; };

/** Our own map is Mercator too, so its positions give Google's zoom. One degree of longitude, measured from Jeddah to Dubai. */
const degree = (nodes.dubai[0] - nodes.jeddah[0]) / (55.27 - 39.16);
/** The closest zoom at which the whole road fits in a box of this many pixels. */
export function roadZoom(from: string, to: string, w: number, h: number) {
  const path = findRoute(from, to)!.path.map((n) => nodes[n]);
  const span = (i: 0 | 1) => Math.max(...path.map((p) => p[i])) - Math.min(...path.map((p) => p[i]));
  // At zoom 0 the world, 360 degrees, is 256 pixels wide.
  const px = 256 / (360 * degree);
  return Math.min(11, Math.floor(Math.log2(Math.min(w / (span(0) * px), h / (span(1) * px)))));
}

const en = {
  tab: "Map", open: "Open in Google Maps",
  roadH: (a: string, b: string) => `${a} to ${b} on the map`,
  roadText: "The road as Google Maps shows it now. Its distance and time can differ from our figures, because they change with traffic and the chosen road.",
  cityH: (c: string) => `${c} on the map`,
  cityText: (c: string) => `Find your hotel or address in ${c}, and give it as the pickup point when you book a trip to another city.`,
};
const ar: typeof en = {
  tab: "الخريطة", open: "افتح في خرائط Google",
  roadH: (a, b) => `الطريق من ${a} إلى ${b} على الخريطة`,
  roadText: "الطريق كما تعرضه خرائط Google الآن. قد تختلف المسافة والمدة فيها عن أرقامنا لأنهما تتغيران مع حركة المرور والطريق المختار.",
  cityH: (c) => `${c} على الخريطة`,
  cityText: (c) => `ابحث عن فندقك أو عنوانك في ${c}، واكتبه مكانًا للانطلاق عند حجز رحلة إلى مدينة أخرى.`,
};
export const googleMap: Record<Locale, typeof en> = { en, ar };
