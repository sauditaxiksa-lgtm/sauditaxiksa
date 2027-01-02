import "server-only";
import { randomBytes, randomInt } from "node:crypto";
import { db } from "./db";
import type { BookingInput } from "./booking-schema";
import { corridorKey, getPlace } from "@/content/places";

export const statuses = ["new", "quoted", "confirmed", "assigned", "completed", "cancelled"] as const;
export type Status = (typeof statuses)[number];

export type Booking = {
  id: number; ref: string; token: string; status: Status; locale: "en" | "ar";
  trip_type: "oneway" | "return"; from_id: string; to_id: string; from_detail: string; to_detail: string;
  date: string; time: string; return_date: string; return_time: string;
  passengers: number; bags: number; child_seats: number; vehicle: string; flight: string; documents: string;
  name: string; phone: string; email: string; notes: string;
  quote_amount: number | null; quote_currency: string; quote_includes: string; quote_valid_until: string; quoted_at: string;
  partner_id: number | null; partner_cost: number | null;
  driver_name: string; driver_phone: string; vehicle_model: string; plate: string; permit_note: string;
  /** JSON list of stop ids, and the tour plan it started from. Null when nothing was chosen. */
  stops: string | null; plan: string | null;
  /** The person who travels, when somebody else made the booking. */
  traveller_name: string | null; traveller_phone: string | null;
  /** A second address in the starting city. */
  second_pickup: string | null;
  /** Days earlier or later that would also suit. Null for exact dates. */
  flex_days: number | null;
  /** JSON list of wishes for the drive, the name for the sign, and the company details for the receipt. Null when none were given. */
  wishes: string | null; sign_name: string | null; company_name: string | null; company_ref: string | null;
  /** Nights at the destination, and what the office agreed with the customer later. Null when neither was set. */
  stay_nights: number | null; agreed: string | null;
  /** Where the driver waits, and a link to a map. Null until the office sets it. */
  meeting_place: string | null; meeting_map: string | null;
  amount_paid: number; paid_at: string; created_at: string; updated_at: string;
};
export type Partner = {
  id: number; name: string; contact: string; phone: string; country: string; corridors: string[];
  licence_no: string; licence_expiry: string; notes: string; active: number;
};
export type BookingEvent = { id: number; at: string; actor: string; text: string };

const now = () => new Date().toISOString();
const plain = <T,>(row: unknown) => ({ ...(row as object) }) as T;
const toPartner = (row: unknown): Partner => {
  const p = plain<Omit<Partner, "corridors"> & { corridors: string }>(row);
  return { ...p, corridors: JSON.parse(p.corridors) };
};

// No 0/O or 1/I, because references are read out over the phone.
const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const newRef = () => "STK-" + Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join("");

export async function createBooking(v: BookingInput, extras: { stops: string[]; plan: string; nights?: number; secondPickup?: string; flexDays?: number; wishes?: string[]; signName?: string; company?: { name: string; ref: string }; traveller?: { name: string; phone: string } } = { stops: [], plan: "" }) {
  const c = await db();
  const ref = newRef(), token = randomBytes(18).toString("base64url"), at = now();
  const ret = v.tripType === "return";
  const r = await c.execute({
    sql: `INSERT INTO bookings (ref, token, status, locale, trip_type, from_id, to_id, from_detail, to_detail, date, time,
      return_date, return_time, passengers, bags, child_seats, vehicle, flight, documents, name, phone, email, notes, created_at, updated_at)
      VALUES (?,?,'new',?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    args: [ref, token, v.locale, v.tripType, v.from, v.to, v.fromDetail, v.toDetail, v.date, v.time,
      ret ? v.returnDate : "", ret ? v.returnTime : "",
      v.passengers, v.bags, v.childSeats, v.vehicle, v.flight, v.documents, v.name, v.phone, v.email, v.notes, at, at],
  });
  const id = Number(r.lastInsertRowid);
  if (extras.stops.length || extras.plan) await c.execute({ sql: "INSERT INTO booking_extras (booking_id, stops, plan) VALUES (?,?,?)", args: [id, JSON.stringify(extras.stops), extras.plan] });
  if (extras.nights) await saveStay(id, extras.nights, "");
  if (extras.traveller) await c.execute({ sql: "INSERT INTO booking_travellers (booking_id, traveller_name, traveller_phone) VALUES (?,?,?)", args: [id, extras.traveller.name, extras.traveller.phone] });
  if (extras.secondPickup) await c.execute({ sql: "INSERT INTO booking_pickups (booking_id, second_pickup) VALUES (?,?)", args: [id, extras.secondPickup] });
  if (extras.flexDays) await c.execute({ sql: "INSERT INTO booking_flex (booking_id, flex_days) VALUES (?,?)", args: [id, extras.flexDays] });
  if (extras.wishes?.length || extras.signName || extras.company?.name || extras.company?.ref) await c.execute({ sql: "INSERT INTO booking_wishes (booking_id, wishes, sign_name, company_name, company_ref) VALUES (?,?,?,?,?)", args: [id, JSON.stringify(extras.wishes ?? []), extras.signName ?? "", extras.company?.name ?? "", extras.company?.ref ?? ""] });
  await addEvent(id, "customer", "Request received from the website");
  return (await getBooking(id))!;
}

export async function saveStay(bookingId: number, nights: number, agreed: string) {
  await (await db()).execute({ sql: "INSERT INTO booking_stays (booking_id, stay_nights, agreed) VALUES (?,?,?) ON CONFLICT(booking_id) DO UPDATE SET stay_nights = excluded.stay_nights, agreed = excluded.agreed", args: [bookingId, nights, agreed] });
}

export async function addEvent(bookingId: number, actor: "admin" | "customer" | "system", text: string) {
  await (await db()).execute({
    sql: "INSERT INTO events (booking_id, at, actor, text) VALUES (?,?,?,?)", args: [bookingId, now(), actor, text],
  });
}
export async function getEvents(bookingId: number) {
  const r = await (await db()).execute({ sql: "SELECT * FROM events WHERE booking_id = ? ORDER BY id DESC", args: [bookingId] });
  return r.rows.map((x) => plain<BookingEvent>(x));
}
const withExtras = "SELECT * FROM bookings LEFT JOIN booking_extras ON booking_extras.booking_id = bookings.id LEFT JOIN booking_travellers ON booking_travellers.booking_id = bookings.id LEFT JOIN trip_meeting ON trip_meeting.booking_id = bookings.id LEFT JOIN booking_pickups ON booking_pickups.booking_id = bookings.id LEFT JOIN booking_flex ON booking_flex.booking_id = bookings.id LEFT JOIN booking_wishes ON booking_wishes.booking_id = bookings.id LEFT JOIN booking_stays ON booking_stays.booking_id = bookings.id";
export async function getBooking(id: number) {
  const r = await (await db()).execute({ sql: `${withExtras} WHERE id = ?`, args: [id] });
  return r.rows[0] ? plain<Booking>(r.rows[0]) : null;
}
export async function getBookingByToken(token: string) {
  const r = await (await db()).execute({ sql: `${withExtras} WHERE token = ?`, args: [token] });
  return r.rows[0] ? plain<Booking>(r.rows[0]) : null;
}
/** For a customer who lost the link. The phone is compared by its last digits, because people write it with and without the country code. */
export async function findBookingToken(ref: string, phone: string) {
  const tail = (s: string) => s.replace(/\D/g, "").slice(-8), wanted = tail(phone);
  if (wanted.length < 8) return null;
  const r = await (await db()).execute({ sql: "SELECT token, phone FROM bookings WHERE ref = ?", args: [ref] });
  return r.rows[0] && tail(String(r.rows[0].phone)) === wanted ? String(r.rows[0].token) : null;
}
export async function listBookings(status?: Status, q = "") {
  const where: string[] = [], args: string[] = [];
  if (status) { where.push("status = ?"); args.push(status); }
  if (q) {
    where.push("(ref LIKE ? OR name LIKE ? OR phone LIKE ? OR email LIKE ?)");
    args.push(...Array(4).fill(`%${q}%`));
  }
  const r = await (await db()).execute({
    sql: `SELECT * FROM bookings ${where.length ? "WHERE " + where.join(" AND ") : ""}
      ORDER BY CASE status WHEN 'completed' THEN 1 WHEN 'cancelled' THEN 1 ELSE 0 END, date, time LIMIT 200`,
    args,
  });
  return r.rows.map((x) => plain<Booking>(x));
}
export async function countByStatus() {
  const r = await (await db()).execute("SELECT status, COUNT(*) AS n FROM bookings GROUP BY status");
  return Object.fromEntries(r.rows.map((x) => [String(x.status), Number(x.n)])) as Partial<Record<Status, number>>;
}

/**
 * Applies a change only while the booking is in one of the expected statuses, so a customer
 * accepting and an operator cancelling at the same moment cannot overwrite each other.
 */
async function change(id: number, from: Status[], set: Record<string, string | number | null>, quotedAt?: string) {
  const all = { ...set, updated_at: now() };
  const r = await (await db()).execute({
    sql: `UPDATE bookings SET ${Object.keys(all).map((k) => `${k} = ?`).join(", ")}
      WHERE id = ? AND status IN (${from.map(() => "?").join(",")})${quotedAt === undefined ? "" : " AND quoted_at = ?"}`,
    args: [...Object.values(all), id, ...from, ...(quotedAt === undefined ? [] : [quotedAt])],
  });
  return r.rowsAffected === 1;
}

export async function saveQuote(id: number, q: { amount: number; currency: string; includes: string; validUntil: string }) {
  const ok = await change(id, ["new", "quoted"], {
    status: "quoted", quote_amount: q.amount, quote_currency: q.currency, quote_includes: q.includes,
    quote_valid_until: q.validUntil, quoted_at: now(),
  });
  if (ok) await addEvent(id, "admin", `Quote saved: ${q.amount} ${q.currency}, valid until ${q.validUntil}`);
  return ok;
}
/** `quotedAt` pins the exact quote being accepted, in case the office revised it meanwhile. */
export async function confirmBooking(id: number, actor: "admin" | "customer", quotedAt: string) {
  const ok = await change(id, ["quoted"], { status: "confirmed" }, quotedAt);
  if (ok) await addEvent(id, actor, actor === "customer" ? "Customer accepted the quote" : "Marked as confirmed by the office");
  return ok;
}
export async function assignPartner(id: number, a: {
  partner: Partner | null; cost: number | null; driverName: string; driverPhone: string; model: string; plate: string; permitNote: string;
}) {
  const ok = await change(id, ["confirmed", "assigned"], {
    status: "assigned", partner_id: a.partner?.id ?? null, partner_cost: a.cost, driver_name: a.driverName, driver_phone: a.driverPhone,
    vehicle_model: a.model, plate: a.plate, permit_note: a.permitNote,
  });
  if (ok) await addEvent(id, "admin", `Assigned to ${a.partner?.name ?? "our own car"}: ${a.driverName}, ${a.plate}.${a.permitNote ? ` Permit check: ${a.permitNote}` : ""}`);
  return ok;
}
export async function completeBooking(id: number) {
  const ok = await change(id, ["assigned"], { status: "completed" });
  if (ok) await addEvent(id, "admin", "Trip completed");
  return ok;
}
export async function cancelBooking(id: number, reason: string) {
  const ok = await change(id, ["new", "quoted", "confirmed", "assigned"], { status: "cancelled" });
  if (ok) await addEvent(id, "admin", `Cancelled: ${reason}`);
  return ok;
}
/** Only from the status the refund answer was worked out for. */
export async function cancelByCustomer(id: number, from: Status, note: string) {
  const ok = await change(id, [from], { status: "cancelled" });
  if (ok) await addEvent(id, "customer", note);
  return ok;
}
export async function recordPayment(id: number, amount: number, method: string) {
  const r = await (await db()).execute({
    sql: `UPDATE bookings SET amount_paid = amount_paid + ?, paid_at = ?, updated_at = ?
      WHERE id = ? AND status IN ('confirmed','assigned','completed') AND amount_paid + ? <= quote_amount`,
    args: [amount, now(), now(), id, amount],
  });
  if (r.rowsAffected !== 1) return false;
  await addEvent(id, "admin", `Payment recorded: ${amount} (${method})`);
  return true;
}

/* Partners */
export async function listPartners() {
  const r = await (await db()).execute("SELECT * FROM partners ORDER BY active DESC, name");
  return r.rows.map(toPartner);
}
export async function getPartner(id: number) {
  const r = await (await db()).execute({ sql: "SELECT * FROM partners WHERE id = ?", args: [id] });
  return r.rows[0] ? toPartner(r.rows[0]) : null;
}
export async function savePartner(id: number | null, p: Omit<Partner, "id">) {
  const vals = [p.name, p.contact, p.phone, p.country, JSON.stringify(p.corridors), p.licence_no, p.licence_expiry, p.notes, p.active];
  await (await db()).execute(
    id
      ? { sql: "UPDATE partners SET name=?, contact=?, phone=?, country=?, corridors=?, licence_no=?, licence_expiry=?, notes=?, active=? WHERE id=?", args: [...vals, id] }
      : { sql: "INSERT INTO partners (name, contact, phone, country, corridors, licence_no, licence_expiry, notes, active, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)", args: [...vals, now()] },
  );
}

export function bookingCorridor(b: Booking) {
  const a = getPlace(b.from_id)!.country;
  return corridorKey(a, getPlace(b.to_id)?.country ?? a);
}
/** Why a partner may not take this booking, or null when they may. */
export function partnerProblem(p: Partner, b: Booking): string | null {
  if (!p.active) return "inactive";
  if (!p.corridors.includes(bookingCorridor(b))) return "not approved for this corridor";
  if (!p.licence_no || !p.licence_expiry) return "licence details missing";
  const last = b.return_date || b.date;
  if (p.licence_expiry < last) return `licence expires ${p.licence_expiry}`;
  return null;
}
