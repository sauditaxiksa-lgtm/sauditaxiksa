import type { Booking } from "@/lib/bookings";
import { tripDetails } from "@/lib/messages";

export function Facts({ items }: { items: [string, string | number | null | undefined, boolean?][] }) {
  return (
    <dl className="border-t border-line">
      {items.filter(([, v]) => v !== "" && v != null && v !== 0).map(([k, v, ltr]) => (
        <div key={k} className="grid grid-cols-[9.5rem_1fr] gap-4 border-b border-line py-2.5"><dt className="text-soft">{k}</dt><dd dir={ltr ? undefined : "auto"} className="whitespace-pre-line break-words text-start">{ltr ? <bdi dir="ltr">{v}</bdi> : v}</dd></div>
      ))}
    </dl>
  );
}
export function TripFacts({ b, locale = b.locale }: { b: Booking; locale?: "en" | "ar" }) {
  return <Facts items={tripDetails(b, locale)} />;
}
