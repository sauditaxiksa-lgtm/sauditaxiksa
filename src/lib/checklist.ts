import { helperText } from "@/content/helpers";
import { countries, getPlace } from "@/content/places";
import type { Booking } from "./bookings";
import { crossesBorder, tripCities } from "./messages";
import { planTrip } from "./plan";

/** What this customer still has to arrange, from the booking itself. */
export function checklist(b: Booking): [string, string][] {
  const t = helperText[b.locale].items, cities = tripCities(b) ?? [b.from_id, b.to_id], legs = cities.slice(1).map((c, i) => planTrip(cities[i], c, b.passengers, b.bags, {}));
  const ends = b.trip_type === "return" && cities.length === 2 ? [planTrip(b.to_id, b.from_id, b.passengers, b.bags, {})] : [];
  const enters = [...new Set([...legs, ...ends].flatMap((l) => l?.enters ?? []))], miqat = legs.map((l) => l?.miqat).find(Boolean), airport = !!getPlace(b.from_id)?.airport;
  const list: [string, string | false][] = [
    ["passport", crossesBorder(b) && t.passport], ["enter", enters.length > 0 && t.enter(enters.map((c) => countries[c][b.locale]).join(b.locale === "ar" ? "، " : ", "))], ["border", crossesBorder(b) && t.border],
    ["umrah", !!miqat && t.umrah], ["ihram", !!miqat && (miqat === "jeddah" ? airport && t.ihramFly : t.ihram)],
    ["address", !(b.from_detail || airport) || !b.to_detail ? t.address : false], ["flight", airport && !b.flight && t.flight], ["seats", b.child_seats > 0 && t.seats], ["phone", t.phone], ["plate", t.plate],
  ];
  return list.filter((x): x is [string, string] => !!x[1]);
}
