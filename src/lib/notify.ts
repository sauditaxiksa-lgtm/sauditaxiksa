import "server-only";
import nodemailer from "nodemailer";
import { addEvent, type Booking } from "./bookings";
import { routeLabel, statusMessage } from "./messages";
import { site } from "./site";

export const emailConfigured = () => !!(process.env.SMTP_HOST && process.env.SMTP_FROM);

async function send(to: string, subject: string, text: string) {
  const port = Number(process.env.SMTP_PORT || 587);
  const t = nodemailer.createTransport({
    host: process.env.SMTP_HOST, port, secure: port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
  });
  await t.sendMail({ from: process.env.SMTP_FROM, to, subject, text });
}

/** Sends the message for the current status. A mail failure is logged on the booking and never blocks it. */
export async function notifyCustomer(b: Booking) {
  const m = statusMessage(b);
  if (!m || !b.email || !emailConfigured()) return;
  try {
    await send(b.email, m.subject, m.body);
    await addEvent(b.id, "system", `Email sent: ${m.subject}`);
  } catch (e) {
    console.error("customer email failed", e);
    await addEvent(b.id, "system", "Email to customer FAILED. Send it on WhatsApp instead.");
  }
}
export async function notifyOffice(b: Booking, what: string) {
  const to = process.env.OPERATIONS_EMAIL;
  if (!to || !emailConfigured()) return;
  try {
    await send(to, `${what}: ${b.ref} ${routeLabel(b)}`, `${what}\n${routeLabel(b)}\n${b.date} ${b.time}\n${b.passengers} passengers, ${b.bags} bags\n${b.name}, ${b.phone}\n\n${site.url}/admin/bookings/${b.id}`);
  } catch (e) {
    console.error("office email failed", e);
    await addEvent(b.id, "system", "Email to the office FAILED.");
  }
}
