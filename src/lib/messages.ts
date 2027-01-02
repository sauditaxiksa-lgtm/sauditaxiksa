import type { Booking } from "./bookings";
import { refundNote } from "./refund";
import { site } from "./site";
import { notice, pick } from "@/content/launch";
import { multi } from "@/content/multi";
import { isCrossBorder, placeName } from "@/content/places";
import { drive, wishList } from "@/content/drive";
import { stopLabel } from "@/content/stops";
import { tripDict } from "@/content/trip-dict";
import { tripExtras } from "@/content/trip-extras";
import { crossesAnywhere, legsOf } from "@/content/tour-plan";
import { findPlan } from "./trip-plan";
import { getVehicle } from "@/content/vehicles";

export const tripUrl = (b: Booking) => `${site.url}/trip/${b.token}/`;
export const routeLabel = (b: Booking, locale: "en" | "ar" = "en") =>
  `${placeName(b.from_id, locale)} ${b.trip_type === "return" ? "⇄" : locale === "ar" ? "←" : "→"} ${placeName(b.to_id, locale)}`;
export const vehicleLabel = (id: string, locale: "en" | "ar" = "en") =>
  getVehicle(id)?.[locale] ?? (locale === "ar" ? "حسب اقتراحكم" : "Recommend one for me");
export const money = (n: number, cur: string) => `${n.toLocaleString("en-US", { maximumFractionDigits: 2 })} ${cur}`;

/** Local numbers such as 05XXXXXXXX do not work in wa.me links. */
export const waNumber = (phone: string) => phone.replace(/\D/g, "").replace(/^00/, "").replace(/^05(\d{8})$/, "9665$1");
export const driverUrl = (code: string) => `${site.url}/trip/driver/${code}/`;
/** Goes to the driver. The page behind the link has the rest, so no passenger details are in the message itself. */
export const driverMessage = (b: Booking, code: string) =>
  `${b.driver_name}, your trip ${b.ref}\n${routeLabel(b)}\n${b.date} ${b.time}\nOpen this page for the details, and tap a button at each step.\nEnglish: ${driverUrl(code)}\nالعربية: ${driverUrl(code)}?lang=ar\nاردو: ${driverUrl(code)}?lang=ur`;

export const meetingLine = (b: Booking) => (b.meeting_place ? `${b.locale === "ar" ? "مكان اللقاء" : "Meeting point"}: ${b.meeting_place}${b.meeting_map ? `\n${b.meeting_map}` : ""}` : "");

/** Nights at the destination: as asked, or counted from the two dates of a return trip. A plan of several cities shows its own nights. */
export function stayText(b: Booking, locale: "en" | "ar" = "en") {
  const between = !b.plan && b.trip_type === "return" && b.return_date ? Math.round((Date.parse(b.return_date) - Date.parse(b.date)) / 864e5) : 0, n = b.stay_nights || between;
  return n > 0 ? tripExtras[locale].stayIn(multi[locale].nights(n), placeName(b.to_id, locale)) : "";
}
/** Every detail of the trip once, for the trip page, the quotation, the receipt and the emails. The third value marks text that always runs left to right. */
export function tripDetails(b: Booking, locale: "en" | "ar" = b.locale): [string, string | number | null | undefined, boolean?][] {
  const t = tripDict[locale], x = tripExtras[locale], w = drive[locale];
  return [
    [t.date, `${b.date} ${b.time}`, true], [t.returnTrip, b.return_date && `${b.return_date} ${b.return_time}`, true],
    [x.stayFact, stayText(b, locale)], [x.flexFact, b.flex_days && x.flexDays(b.flex_days)],
    [t.traveller, b.traveller_name], [t.travellerPhone, b.traveller_phone, true],
    [t.plan, planName(b, locale)], [t.stops, stopNames(b, locale)],
    [t.pickup, b.from_detail], [t.pickup2, b.second_pickup], [t.dropoff, b.to_detail], [t.flight, b.flight, true],
    [t.people, b.passengers], [t.bags, b.bags], [t.childSeats, b.child_seats], [t.vehicle, vehicleLabel(b.vehicle, locale)],
    [w.signFact, b.sign_name], [w.wishFact, wishList(b.wishes).map((i) => w.wish[i]).join(locale === "ar" ? "، " : ", ")],
    [x.notesFact, b.notes], [x.moreFact, b.agreed],
  ];
}
/** The same details as lines of text, and what the price includes. */
export function detailText(b: Booking) {
  const lines = tripDetails(b).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  if (b.quote_includes) lines.push(`${tripDict[b.locale].includes}: ${b.quote_includes}`);
  return `${tripExtras[b.locale].detailsH}\n${lines.join("\n")}`;
}

/** The message for the current status. Until the trip is over it carries all the details, so that the customer can check them. */
export function statusMessage(b: Booking): { subject: string; body: string } | null {
  const m = shortMessage(b);
  return m && ["new", "quoted", "confirmed", "assigned"].includes(b.status) ? { ...m, body: `${m.body}\n\n${detailText(b)}` } : m;
}
/** Text for the message that matches the booking's current status, in the customer's language. */
function shortMessage(b: Booking): { subject: string; body: string } | null {
  const ar = b.locale === "ar", url = tripUrl(b), route = routeLabel(b, b.locale), when = `${b.date} ${b.time}`, meeting = b.meeting_place ? `${meetingLine(b)}\n` : "";
  const price = b.quote_amount != null ? money(b.quote_amount, b.quote_currency) : "";
  switch (b.status) {
    case "new":
      return ar
        ? { subject: `استلمنا طلبك ${b.ref}`, body: `مرحبًا ${b.name}،\nاستلمنا طلبك ${b.ref}: ${route}، ${when}.\n${pick("سنراجع التوفر ونرسل لك سعرًا ثابتًا. لا يوجد حجز مؤكد قبل موافقتك على السعر.", notice.ar.next)}\nمتابعة الطلب: ${url}` }
        : { subject: `We have your request ${b.ref}`, body: `Hello ${b.name},\nWe have your request ${b.ref}: ${route}, ${when}.\n${pick("We will check availability and send you a fixed price. Nothing is booked until you accept it.", notice.en.next)}\nFollow your request: ${url}` };
    case "quoted":
      return ar
        ? { subject: `السعر الثابت لرحلتك ${b.ref}`, body: `مرحبًا ${b.name}،\nالسعر الثابت لرحلتك ${route} بتاريخ ${when} هو ${price} للسيارة كاملة، وصالح حتى ${b.quote_valid_until}.\n${refundNote(b)}\nللتفاصيل والموافقة: ${url}` }
        : { subject: `Your fixed price for ${b.ref}`, body: `Hello ${b.name},\nThe fixed price for ${route} on ${when} is ${price} for the whole vehicle, valid until ${b.quote_valid_until}.\n${refundNote(b)}\nSee what is included and accept here: ${url}` };
    case "confirmed":
      return ar
        ? { subject: `تم تأكيد رحلتك ${b.ref}`, body: `شكرًا ${b.name}، تم تأكيد رحلتك ${b.ref} (${route}، ${when}) بسعر ${price}.\nسنرسل لك اسم السائق ورقم اللوحة قبل موعد الرحلة.\n${url}` }
        : { subject: `Your trip ${b.ref} is confirmed`, body: `Thank you ${b.name}. Trip ${b.ref} (${route}, ${when}) is confirmed at ${price}.\nWe will send the driver's name and plate number before pickup.\n${url}` };
    case "assigned":
      return ar
        ? { subject: `بيانات السائق لرحلتك ${b.ref}`, body: `مرحبًا ${b.name}، بيانات رحلتك ${b.ref} بتاريخ ${when}:\nالسائق: ${b.driver_name}، ${b.driver_phone}\nالسيارة: ${b.vehicle_model}، اللوحة ${b.plate}\n${meeting}${url}` }
        : { subject: `Driver details for ${b.ref}`, body: `Hello ${b.name}, here are the details for ${b.ref} on ${when}:\nDriver: ${b.driver_name}, ${b.driver_phone}\nVehicle: ${b.vehicle_model}, plate ${b.plate}\n${meeting}${url}` };
    case "completed":
      return ar
        ? { subject: `شكرًا لسفرك معنا ${b.ref}`, body: `شكرًا ${b.name}. نأمل أن تكون رحلتك ${route} مريحة.\nأخبرنا وأخبر المسافرين الآخرين برأيك. تجد نموذج التقييم والإيصال هنا: ${url}` }
        : { subject: `Thank you for travelling, ${b.ref}`, body: `Thank you ${b.name}. We hope the trip ${route} went well.\nPlease tell us and other travellers how it was. The review form and your receipt are here: ${url}` };
    case "cancelled":
      return ar
        ? { subject: `إلغاء الطلب ${b.ref}`, body: `مرحبًا ${b.name}، تم إلغاء طلبك ${b.ref} (${route}، ${when}). إذا كان هذا غير صحيح فيرجى الرد على هذه الرسالة.` }
        : { subject: `Request ${b.ref} is cancelled`, body: `Hello ${b.name}, your request ${b.ref} (${route}, ${when}) has been cancelled. If this is a mistake, reply to this message.` };
  }
}

export const stopNames = (b: Booking, locale: "en" | "ar" = "en") => (JSON.parse(b.stops || "[]") as string[]).map((x) => stopLabel(x, locale)).join(locale === "ar" ? "، " : ", ");
/** Every city of the trip in order, or null for a plain trip from one place to another. */
export function tripCities(b: Booking) {
  const t = findPlan(b.plan, "en");
  return t ? legsOf(t, b.from_id) : null;
}
export const crossesBorder = (b: Booking) => { const c = tripCities(b); return c ? crossesAnywhere(c) : isCrossBorder(b.from_id, b.to_id); };
/** The plan with its cities in order, from where this customer starts. */
export function planName(b: Booking, locale: "en" | "ar" = "en") {
  const t = findPlan(b.plan, locale);
  return t ? `${t.name}: ${legsOf(t, b.from_id).map((x, i) => placeName(x, locale) + (t.nights?.[i] ? ` (${multi[locale].nights(t.nights[i])})` : "")).join(locale === "ar" ? " ← " : " → ")}` : "";
}
export const extraLines = (b: Booking) => [planName(b) && `Trip plan: ${planName(b)}`, stopNames(b) && `Stops: ${stopNames(b)}`, stayText(b) && `Overnight stay: ${stayText(b)}`].filter(Boolean);

/** Partner enquiry deliberately leaves out the customer's name and number. */
export const partnerMessage = (b: Booking) =>
  `Trip enquiry ${b.ref}\n${routeLabel(b)}\nDate: ${b.date} ${b.time}${b.return_date ? `\nReturn: ${b.return_date} ${b.return_time}` : ""}\nPassengers: ${b.passengers}, bags: ${b.bags}${b.child_seats ? `, child seats: ${b.child_seats}` : ""}\nVehicle: ${vehicleLabel(b.vehicle)}${extraLines(b).map((x) => `\n${x}`).join("")}\nPlease send your price, vehicle model and year, and confirm the operating permit for this route.`;
