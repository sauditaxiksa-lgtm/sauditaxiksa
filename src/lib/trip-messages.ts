import "server-only";
import { db } from "./db";

export type TripMessage = { id: number; at: string; sender: "customer" | "office"; text: string };

export async function addMessage(bookingId: number, sender: TripMessage["sender"], text: string) {
  await (await db()).execute({ sql: "INSERT INTO trip_messages (booking_id, at, sender, text) VALUES (?,?,?,?)", args: [bookingId, new Date().toISOString(), sender, text] });
}
/** Oldest first, the way a conversation is read. */
export async function getMessages(bookingId: number) {
  const r = await (await db()).execute({ sql: "SELECT id, at, sender, text FROM trip_messages WHERE booking_id = ? ORDER BY id", args: [bookingId] });
  return r.rows.map((x) => ({ ...x }) as TripMessage);
}
/** Bookings where the customer wrote last, so the office still has to answer. */
export async function waitingForAnswer() {
  const r = await (await db()).execute("SELECT booking_id FROM trip_messages WHERE sender = 'customer' AND id IN (SELECT MAX(id) FROM trip_messages GROUP BY booking_id)");
  return new Set(r.rows.map((x) => Number(x.booking_id)));
}

const maps = /^(maps\.app\.goo\.gl|goo\.gl|maps\.apple\.com|((www|maps)\.)?google\.(com|com\.[a-z]{2}|[a-z]{2}))$/;
/** Only links to a map, since customers are asked to open them. */
export function isMapLink(s: string) {
  try { const u = new URL(s); return u.protocol === "https:" && maps.test(u.hostname); } catch { return false; }
}
export async function saveMeeting(bookingId: number, place: string, map: string) {
  const c = await db();
  if (!place) return void (await c.execute({ sql: "DELETE FROM trip_meeting WHERE booking_id = ?", args: [bookingId] }));
  await c.execute({ sql: "INSERT INTO trip_meeting (booking_id, meeting_place, meeting_map) VALUES (?,?,?) ON CONFLICT(booking_id) DO UPDATE SET meeting_place = excluded.meeting_place, meeting_map = excluded.meeting_map", args: [bookingId, place, map] });
}
