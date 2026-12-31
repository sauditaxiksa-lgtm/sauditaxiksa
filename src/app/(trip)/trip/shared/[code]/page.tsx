import { notFound } from "next/navigation";
import { Facts } from "@/components/TripFacts";
import { TripProgress } from "@/components/TripProgress";
import { TripMap } from "@/components/TripRoad";
import { tripDict } from "@/content/trip-dict";
import { tripExtras } from "@/content/trip-extras";
import { getDrive } from "@/lib/drive";
import { planName, routeLabel, stopNames } from "@/lib/messages";
import { getSharedBooking } from "@/lib/trip-share";

/** What family and friends see. Only the fields named here leave the booking: no price, reference, customer phone, notes or messages. */
export default async function Page({ params }: PageProps<"/trip/shared/[code]">) {
  const b = await getSharedBooking((await params).code);
  if (!b) notFound();
  const t = tripDict[b.locale], x = tripExtras[b.locale], open = !["completed", "cancelled"].includes(b.status), driver = b.status === "assigned";
  return (
    <div className="wrap grid items-start gap-12 py-12 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="text-soft">{x.viewTitle}</p>
        <h1 className="mt-2 text-4xl text-brand">{routeLabel(b, b.locale)}</h1>
        <p className="mt-4 max-w-[56ch] text-lg">{b.status === "cancelled" ? x.off : b.status === "completed" ? x.over : x.viewText}</p>
        {driver && <TripProgress d={await getDrive(b.id)} locale={b.locale} />}
        {open && <>
          {b.meeting_place && ["confirmed", "assigned"].includes(b.status) && <section className="mt-8 rounded-xl border-2 border-brand p-6"><h2 className="text-xl">{t.meet.h}</h2><p dir="auto" className="mt-2 text-lg">{b.meeting_place}</p>{b.meeting_map && <a className="btn btn-line mt-4" href={b.meeting_map} target="_blank" rel="noopener noreferrer">{t.meet.map}</a>}</section>}
          <section className="mt-8">{driver ? <Facts items={[[t.driver, b.driver_name], [t.phone, b.driver_phone, true], [t.vehicle, b.vehicle_model], [t.plate, b.plate, true]]} /> : <p className="rounded-xl bg-mist p-5">{x.soon}</p>}</section>
          <section className="mt-8"><h2 className="mb-4 text-2xl">{x.viewH}</h2>
            <Facts items={[[x.state, x.status[b.status]], [t.date, `${b.date} ${b.time}`, true], [t.returnTrip, b.return_date && `${b.return_date} ${b.return_time}`, true], [t.plan, planName(b, b.locale)], [t.stops, stopNames(b, b.locale)], [t.pickup, b.from_detail], [t.pickup2, b.second_pickup], [t.dropoff, b.to_detail], [t.flight, b.flight, true], [t.people, b.passengers]]} /></section>
        </>}
      </div>
      <TripMap b={b} />
    </div>
  );
}
