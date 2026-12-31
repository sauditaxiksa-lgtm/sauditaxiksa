import type { Booking } from "@/lib/bookings";
import { planName, stopNames, vehicleLabel } from "@/lib/messages";
import { tripDict } from "@/content/trip-dict";
import { drive, wishList } from "@/content/drive";
import { tripExtras } from "@/content/trip-extras";

export function Facts({ items }: { items: [string, string | number | null | undefined, boolean?][] }) {
  return (
    <dl className="border-t border-line">
      {items.filter(([, v]) => v !== "" && v != null && v !== 0).map(([k, v, ltr]) => (
        <div key={k} className="grid grid-cols-[9.5rem_1fr] gap-4 border-b border-line py-2.5"><dt className="text-soft">{k}</dt><dd className="break-words">{ltr ? <bdi dir="ltr">{v}</bdi> : v}</dd></div>
      ))}
    </dl>
  );
}
export function TripFacts({ b, locale = b.locale }: { b: Booking; locale?: "en" | "ar" }) {
  const t = tripDict[locale];
  return (
    <Facts items={[
      [t.date, `${b.date} ${b.time}`, true], [t.returnTrip, b.return_date && `${b.return_date} ${b.return_time}`, true],
      [tripExtras[locale].flexFact, b.flex_days && tripExtras[locale].flexDays(b.flex_days)],
      [t.traveller, b.traveller_name], [t.travellerPhone, b.traveller_phone, true],
      [t.plan, planName(b, locale)], [t.stops, stopNames(b, locale)],
      [t.pickup, b.from_detail], [t.pickup2, b.second_pickup], [t.dropoff, b.to_detail], [t.flight, b.flight, true],
      [t.people, b.passengers], [t.bags, b.bags], [t.childSeats, b.child_seats], [t.vehicle, vehicleLabel(b.vehicle, locale)],
      [drive[locale].signFact, b.sign_name], [drive[locale].wishFact, wishList(b.wishes).map((w) => drive[locale].wish[w]).join(locale === "ar" ? "، " : ", ")],
    ]} />
  );
}
