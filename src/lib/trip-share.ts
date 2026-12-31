import "server-only";
import { randomBytes } from "node:crypto";
import { getBooking } from "./bookings";
import { db } from "./db";

/** The code of a view-only link. It is unrelated to the customer's own link, which can change the booking. */
export async function getShareCode(bookingId: number) {
  const r = await (await db()).execute({ sql: "SELECT share_code FROM trip_shares WHERE booking_id = ?", args: [bookingId] });
  return r.rows[0] ? String(r.rows[0].share_code) : null;
}
export async function startSharing(bookingId: number) {
  await (await db()).execute({ sql: "INSERT INTO trip_shares (booking_id, share_code) VALUES (?,?) ON CONFLICT(booking_id) DO NOTHING", args: [bookingId, randomBytes(18).toString("base64url")] });
}
export async function stopSharing(bookingId: number) {
  await (await db()).execute({ sql: "DELETE FROM trip_shares WHERE booking_id = ?", args: [bookingId] });
}
export async function getSharedBooking(code: string) {
  const r = await (await db()).execute({ sql: "SELECT booking_id FROM trip_shares WHERE share_code = ?", args: [code] });
  return r.rows[0] ? getBooking(Number(r.rows[0].booking_id)) : null;
}
