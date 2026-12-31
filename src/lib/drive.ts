import "server-only";
import { randomBytes } from "node:crypto";
import { steps, type Step } from "@/content/drive";
import { getBooking, type Booking } from "./bookings";
import { db } from "./db";
import { todayInRiyadh } from "./today";

/** One row per booking: the driver's private code, and when each step of the current leg happened. Empty text means not yet. */
export type Drive = { booking_id: number; driver_code: string; leg: number } & Record<`${Step}_at`, string>;
const one = (rows: unknown[]) => (rows[0] ? ({ ...(rows[0] as object) } as Drive) : null);

export async function getDrive(bookingId: number) {
  return one((await (await db()).execute({ sql: "SELECT * FROM trip_drives WHERE booking_id = ?", args: [bookingId] })).rows);
}
export async function getDriveByCode(code: string) {
  const d = one((await (await db()).execute({ sql: "SELECT * FROM trip_drives WHERE driver_code = ?", args: [code] })).rows), b = d && (await getBooking(d.booking_id));
  return d && b ? { d, b } : null;
}
/** A new code also starts the steps again, and the old link stops working. */
export async function openDrive(bookingId: number, renew: boolean) {
  const c = await db();
  if (renew) await c.execute({ sql: "DELETE FROM trip_drives WHERE booking_id = ?", args: [bookingId] });
  await c.execute({ sql: "INSERT INTO trip_drives (booking_id, driver_code) VALUES (?,?) ON CONFLICT(booking_id) DO NOTHING", args: [bookingId, randomBytes(18).toString("base64url")] });
}

export const lastStep = (d: Drive) => steps.findLast((s) => d[`${s}_at`]) ?? null;
export const nextStep = (d: Drive) => steps.find((s) => !d[`${s}_at`]) ?? null;
export const hasWayBack = (b: Booking, d: Drive) => b.trip_type === "return" && !!b.return_date && d.leg === 1;
/** From the day before this leg, so nobody is told by mistake that the driver is coming next week. */
export function stepsOpen(b: Booking, leg: number) {
  const day = leg === 2 ? b.return_date : b.date;
  return new Date(Date.parse(`${day}T00:00:00Z`) - 864e5).toISOString().slice(0, 10) <= todayInRiyadh();
}

/** Saves a step only if the one before it is saved and this one is not, so two taps cannot count twice. */
export async function takeStep(d: Drive, step: Step) {
  const i = steps.indexOf(step), before = i ? ` AND ${steps[i - 1]}_at <> ''` : "";
  const r = await (await db()).execute({ sql: `UPDATE trip_drives SET ${step}_at = ? WHERE driver_code = ? AND leg = ? AND ${step}_at = ''${before}`, args: [new Date().toISOString(), d.driver_code, d.leg] });
  return r.rowsAffected === 1;
}
export async function undoStep(d: Drive, step: Step) {
  const r = await (await db()).execute({ sql: `UPDATE trip_drives SET ${step}_at = '' WHERE driver_code = ? AND leg = ? AND ${step}_at = ?`, args: [d.driver_code, d.leg, d[`${step}_at`]] });
  return r.rowsAffected === 1;
}
export async function startWayBack(d: Drive) {
  const r = await (await db()).execute({ sql: "UPDATE trip_drives SET leg = 2, way_at = '', arrived_at = '', started_at = '', ended_at = '' WHERE driver_code = ? AND leg = 1 AND ended_at <> ''", args: [d.driver_code] });
  return r.rowsAffected === 1;
}
export const clock = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { timeZone: "Asia/Riyadh", hour: "2-digit", minute: "2-digit" });
