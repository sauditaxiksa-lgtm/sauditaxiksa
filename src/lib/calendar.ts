import { tripDict } from "@/content/trip-dict";
import { getPlace } from "@/content/places";
import type { Booking } from "./bookings";
import { knownRoutes } from "./known";
import { routeLabel, tripUrl } from "./messages";
import { planTrip } from "./plan";

const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
/** Lines longer than 75 bytes must be folded, and never inside a letter. */
function fold(line: string) {
  const out: string[] = [];
  let now = "", size = 0;
  for (const ch of line) {
    const n = Buffer.byteLength(ch);
    if (size + n > 73) { out.push(now); now = " "; size = 1; }
    now += ch; size += n;
  }
  return [...out, now].join("\r\n");
}

export function calendarFile(b: Booking) {
  const t = tripDict[b.locale], hours = planTrip(b.from_id, b.to_id, b.passengers, b.bags, knownRoutes(b.locale))?.hours[1] ?? 1;
  // Times are local where the drive starts. The UAE is an hour ahead of the others.
  const event = (id: string, date: string, time: string, start: string, place: string) => {
    const at = Date.parse(`${date}T${time}:00${getPlace(start)?.country === "AE" ? "+04:00" : "+03:00"}`);
    return ["BEGIN:VEVENT", `UID:${b.ref}-${id}@sauditaxiksa.com`, `DTSTAMP:${stamp(Date.parse(b.updated_at))}`, `DTSTART:${stamp(at)}`, `DTEND:${stamp(at + Math.round(hours * 60) * 60_000)}`,
      `SUMMARY:${esc(`SaudiTaxiKSA ${routeLabel(b, b.locale)}${id === "back" ? ` (${t.returnTrip})` : ""}`)}`, place && `LOCATION:${esc(place)}`, `DESCRIPTION:${esc(`${t.ref} ${b.ref}\n${tripUrl(b)}`)}`,
      "BEGIN:VALARM", "TRIGGER:-PT3H", "ACTION:DISPLAY", `DESCRIPTION:${esc(b.ref)}`, "END:VALARM", "END:VEVENT"];
  };
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SaudiTaxiKSA//Trip//EN", "METHOD:PUBLISH", ...event("out", b.date, b.time, b.from_id, b.meeting_place || b.from_detail),
    ...(b.trip_type === "return" ? event("back", b.return_date, b.return_time, b.to_id, b.to_detail) : []), "END:VCALENDAR"].filter(Boolean).map((l) => fold(l as string)).join("\r\n") + "\r\n";
}
