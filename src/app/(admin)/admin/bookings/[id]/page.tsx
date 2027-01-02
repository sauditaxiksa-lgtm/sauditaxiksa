import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AdminBar } from "@/components/AdminBar";
import { Messages } from "@/components/Messages";
import { Facts, TripFacts } from "@/components/TripFacts";
import { serviceOpen } from "@/content/launch";
import { assignAction, cancelAction, completeAction, confirmAction, detailsAction, driverLinkAction, meetingAction, noteAction, paymentAction, quoteAction, replyAction } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { todayInRiyadh } from "@/lib/booking-schema";
import { getBooking, getEvents, listPartners, partnerProblem } from "@/lib/bookings";
import { drive, steps } from "@/content/drive";
import { clock, getDrive } from "@/lib/drive";
import { MAX_NIGHTS } from "@/content/tour-plan";
import { crossesBorder, driverMessage, driverUrl, money, waNumber, partnerMessage, routeLabel, statusMessage, tripUrl } from "@/lib/messages";
import { customerEmailReady } from "@/lib/notify";
import { waLink } from "@/lib/site";
import { getMessages } from "@/lib/trip-messages";

const Card = ({ title, children }: { title: string; children: ReactNode }) => <section className="rounded-xl border border-line bg-white p-6"><h2 className="mb-4 text-xl">{title}</h2>{children}</section>;
const F = ({ name, label, ...p }: { name: string; label: string } & React.ComponentProps<"input">) => <div><label className="label" htmlFor={`f-${name}`}>{label}</label><input id={`f-${name}`} name={name} className="field" {...p} /></div>;

export default async function Page({ params, searchParams }: PageProps<"/admin/bookings/[id]">) {
  await requireAdmin();
  const b = await getBooking(Number((await params).id));
  if (!b) notFound();
  const q = await searchParams;
  const [events, partners, chat, trip] = await Promise.all([getEvents(b.id), listPartners(), getMessages(b.id), getDrive(b.id)]);
  const open = !["completed", "cancelled"].includes(b.status), crosses = crossesBorder(b);
  const checked = partners.map((p) => ({ p, problem: partnerProblem(p, b) })), usable = checked.filter((x) => !x.problem);
  const m = statusMessage(b)!, today = todayInRiyadh();
  const phone = waNumber(b.phone);
  const balance = b.quote_amount == null ? 0 : b.quote_amount - b.amount_paid;
  const id = <input type="hidden" name="id" value={b.id} />;
  return (
    <><AdminBar ok={typeof q.ok === "string" ? q.ok : undefined} error={typeof q.error === "string" ? q.error : undefined} />
      <main className="wrap grid items-start gap-6 py-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:col-span-2"><p className="text-soft">{b.ref}, <span className="capitalize">{b.status}</span></p><h1 className="text-3xl text-brand">{routeLabel(b)}</h1></div>
        <div className="grid gap-6">
          <Card title="Customer"><Facts items={[["Name", b.name], ["Phone", b.phone, true], ["Email", b.email, true], ["Language", b.locale === "ar" ? "Arabic" : "English"], ["Company", b.company_name], ["Company reference", b.company_ref], ["Border documents", b.documents === "ready" ? "Says all are ready" : b.documents === "help" ? "NEEDS GUIDANCE" : ""]]} /></Card>
          <Card title="Trip"><TripFacts b={b} locale="en" />
            {b.driver_name && <div className="mt-5"><Facts items={[["Car", partners.find((p) => p.id === b.partner_id)?.name ?? "Our own"], ["Driver", b.driver_name], ["Driver phone", b.driver_phone, true], ["Vehicle", b.vehicle_model], ["Plate", b.plate], ["Permit check", b.permit_note], ["Cost", b.partner_cost == null ? "" : money(b.partner_cost, b.quote_currency)], ["Margin", b.partner_cost == null || b.quote_amount == null ? "" : money(b.quote_amount - b.partner_cost, b.quote_currency)]]} /></div>}
          </Card>
          {open && <Card title="Add or change details">
            <form action={detailsAction} className="grid gap-4">{id}
              <F name="nights" label="Nights at the destination" type="number" min={0} max={MAX_NIGHTS} defaultValue={b.stay_nights ?? 0} />
              <div><label className="label" htmlFor="agreed">What you agreed with the customer, in their language</label><textarea id="agreed" name="agreed" rows={4} maxLength={1500} dir="auto" className="field" defaultValue={b.agreed ?? ""} aria-describedby="agreed-h" placeholder="Hotel, extra stops, the plan for the next day" />
                <p id="agreed-h" className="mt-1 text-sm text-soft">Shown on the trip page, the quotation, the receipt and in the emails. Do not write your cost or private notes here.</p></div>
              <label className="flex cursor-pointer items-center gap-3"><input type="checkbox" name="mail" value="yes" className="size-5 shrink-0 accent-brand" />Email the details to the customer</label>
              <button className="btn btn-line justify-self-start">Save details</button>
            </form>
          </Card>}
          <Card title="History">
            <form action={noteAction} className="mb-4 flex gap-2">{id}<label className="sr-only" htmlFor="note">Note</label><input id="note" name="text" required className="field" placeholder="Add an internal note" /><button className="btn btn-line">Add</button></form>
            <ul>{events.map((e) => <li key={e.id} className="border-t border-line py-2.5"><span className="block text-sm text-soft">{new Date(e.at).toLocaleString("en-GB", { timeZone: "Asia/Riyadh", dateStyle: "medium", timeStyle: "short" })}, {e.actor}</span>{e.text}</li>)}</ul>
          </Card>
        </div>
        <div className="grid gap-6">
          <Card title="Message to the customer">
            <p dir="auto" className="whitespace-pre-line rounded-lg bg-mist p-4">{m.body}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4"><a className="btn btn-blue" target="_blank" rel="noopener noreferrer" href={waLink(m.body, phone)}>Send on WhatsApp</a><a className="link" target="_blank" rel="noopener noreferrer" href={tripUrl(b)}>Customer page</a></div>
          </Card>
          <Card title="Messages with the customer">
            {chat.length > 0 && <div className="mb-5"><Messages list={chat} mine="office" names={{ customer: b.name, office: "Office" }} locale="en" /></div>}
            <form action={replyAction}>{id}
              <label className="label" htmlFor="reply">Your message</label><textarea id="reply" name="text" required rows={4} maxLength={4000} dir="auto" className="field" aria-describedby="reply-h" />
              <p id="reply-h" className="mb-3 mt-1 text-sm text-soft">Appears on the customer&apos;s trip page{b.email && customerEmailReady() ? <>, and goes by email to <bdi dir="ltr">{b.email}</bdi></> : ". No email goes out, so tell the customer on WhatsApp"}.</p>
              <button className="btn btn-line">Send message</button></form>
          </Card>
          {b.status === "assigned" && <Card title="The driver's page">
            {trip ? <>
              <p className="text-soft">Shows the trip and the passenger, never the price. The driver taps a button at each step, and the customer sees it on the trip page.</p>
              {trip.way_at && <ul className="mt-4">{steps.filter((x) => trip[`${x}_at`]).map((x) => <li key={x} className="flex justify-between border-t border-line py-2"><span>{drive.en.step[x]}{trip.leg === 2 && ", way back"}</span><span>{clock(trip[`${x}_at`])}</span></li>)}</ul>}
              <div className="mt-4 flex flex-wrap items-center gap-4"><a className="btn btn-blue" target="_blank" rel="noopener noreferrer" href={waLink(driverMessage(b, trip.driver_code), waNumber(b.driver_phone))}>Send to the driver on WhatsApp</a><a className="link" target="_blank" rel="noopener noreferrer" href={driverUrl(trip.driver_code)}>Open the driver&apos;s page</a></div>
            </> : <p className="text-soft">This trip has no driver link yet.</p>}
            <form action={driverLinkAction} className="mt-4">{id}<button className="link min-h-11 cursor-pointer">{trip ? "Make a new link and clear the steps" : "Make a link"}</button></form>
          </Card>}
          {(b.status === "confirmed" || b.status === "assigned") && <Card title="Meeting point">
            <form action={meetingAction} className="grid gap-4">{id}
              <F name="place" label="Where the driver waits, in the customer's language" maxLength={300} defaultValue={b.meeting_place ?? ""} placeholder="Gate, door or landmark" />
              <F name="map" label="Map link, optional" type="url" maxLength={500} defaultValue={b.meeting_map ?? ""} placeholder="https://maps.app.goo.gl/" />
              <button className="btn btn-line justify-self-start">Save meeting point</button>
            </form>
          </Card>}
          {!serviceOpen && (b.status === "new" || b.status === "quoted") && <Card title="Requests only for now"><p className="text-soft">The site tells customers that trips have not started. Prices and bookings can be sent once the service is opened.</p></Card>}
          {serviceOpen && (b.status === "new" || b.status === "quoted") && <>
            {partners.length > 0 && <Card title="Ask partners for a price">
              {usable.length ? <ul>{usable.map(({ p }) => <li key={p.id} className="flex items-center justify-between gap-4 border-t border-line py-2.5"><span>{p.name}<span className="block text-sm text-soft">Licence until {p.licence_expiry}</span></span><a className="link" target="_blank" rel="noopener noreferrer" href={waLink(partnerMessage(b), p.phone)}>Ask on WhatsApp</a></li>)}</ul>
                : <p className="text-soft">No active partner is cleared for this corridor on this date. Add one, or update its corridors and licence, under Partners.</p>}
            </Card>}
            <Card title={b.status === "new" ? "Send a price" : "Change the price"}>
              <form action={quoteAction} className="grid gap-4 sm:grid-cols-2">{id}
                <F name="amount" label="Total price, whole vehicle" type="number" step="0.01" min="1" required defaultValue={b.quote_amount ?? ""} />
                <div><label className="label" htmlFor="currency">Currency</label><select id="currency" name="currency" className="field" defaultValue={b.quote_currency}>{["SAR", "BHD", "AED", "QAR", "KWD", "JOD", "USD"].map((c) => <option key={c}>{c}</option>)}</select></div>
                <F name="validUntil" label="Valid until" type="date" min={today} max={b.date} required defaultValue={b.quote_valid_until} />
                <div className="sm:col-span-2"><label className="label" htmlFor="includes">Included and conditions, in the customer&apos;s language</label><textarea id="includes" name="includes" required rows={6} className="field" defaultValue={b.quote_includes} aria-describedby="inc-h" />
                  <p id="inc-h" className="mt-1 text-sm text-soft">Cover: fuel and tolls, waiting time, payment method and timing{crosses ? ", same car or car change at the border, border waiting" : ""}. The 7-day refund rule is shown to the customer automatically, so do not write a different one here.</p></div>
                <button className="btn btn-blue sm:col-span-2">Save price</button>
              </form>
              {b.status === "quoted" && <form action={confirmAction} className="mt-5 border-t border-line pt-5">{id}<p className="mb-3 text-soft">Did the customer agree by phone or WhatsApp?</p><button className="btn btn-line">Mark as accepted</button></form>}
            </Card></>}
          {(b.status === "confirmed" || b.status === "assigned") && <Card title={b.status === "confirmed" ? "Assign a driver" : "Change the driver"}>
            <form action={assignAction} className="grid gap-4 sm:grid-cols-2">{id}
              <div className="sm:col-span-2"><label className="label" htmlFor="partner">Who drives</label><select id="partner" name="partner" required className="field" defaultValue={b.partner_id ?? "own"}><option value="own">Our own car</option>{checked.map(({ p, problem }) => <option key={p.id} value={p.id} disabled={!!problem}>{p.name}{problem ? ` (${problem})` : ""}</option>)}</select></div>
              <F name="driverName" label="Driver name" required defaultValue={b.driver_name} /><F name="driverPhone" label="Driver phone" type="tel" required defaultValue={b.driver_phone} />
              <F name="model" label="Vehicle and year" required defaultValue={b.vehicle_model} /><F name="plate" label="Plate number" required defaultValue={b.plate} />
              <F name="cost" label={`Cost, optional (${b.quote_currency})`} type="number" min="0" step="0.01" defaultValue={b.partner_cost ?? ""} />
              {crosses && <div className="sm:col-span-2"><label className="label" htmlFor="permitNote">Cross-border permit check</label><textarea id="permitNote" name="permitNote" required rows={3} className="field" defaultValue={b.permit_note} placeholder="Operating card number, expiry, who confirmed it and when" /></div>}
              <button className="btn btn-blue sm:col-span-2">Save driver</button>
            </form>
            {b.status === "assigned" && <form action={completeAction} className="mt-5 border-t border-line pt-5">{id}<button className="btn btn-line">Mark trip as completed</button></form>}
          </Card>}
          {b.quote_amount != null && ["confirmed", "assigned", "completed"].includes(b.status) && <Card title="Payment">
            <p>Paid {money(b.amount_paid, b.quote_currency)} of {money(b.quote_amount, b.quote_currency)}</p>
            {balance > 0 && <form action={paymentAction} className="mt-4 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">{id}<F name="amount" label="Amount received" type="number" min="0.01" step="0.01" max={balance} required /><F name="method" label="Method" placeholder="Cash, transfer" /><button className="btn btn-line">Record</button></form>}
            {b.amount_paid > 0 && <a className="link mt-4 inline-block" target="_blank" rel="noopener noreferrer" href={`/trip/${b.token}/document`}>Open receipt</a>}
          </Card>}
          {open && <Card title="Cancel this booking"><form action={cancelAction} className="flex gap-2">{id}<label className="sr-only" htmlFor="reason">Reason</label><input id="reason" name="reason" required className="field" placeholder="Reason, for your records" /><button className="btn btn-line shrink-0 text-alert">Cancel booking</button></form></Card>}
        </div>
      </main></>
  );
}
