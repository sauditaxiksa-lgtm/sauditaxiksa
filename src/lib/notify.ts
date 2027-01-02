import "server-only";
import { addEvent, type Booking } from "./bookings";
import { href } from "./links";
import { detailText, extraLines, meetingLine, routeLabel, statusMessage, tripUrl } from "./messages";
import { phoneText, site } from "./site";
import { drive, wishList } from "@/content/drive";
import { tripExtras } from "@/content/trip-extras";

/** Every email leaves from, and is answered to, the company address. Cloudflare forwards what arrives there to the office inbox. */
type Mail = { to: string; subject: string; text: string; html: string };
type Binding = { send(m: Mail & { from: { email: string; name: string }; replyTo: string }): Promise<unknown> };
const tidy = (s: string) => s.replace(/\s+/g, " ");

/** Office alerts use Cloudflare, which is free for the owner's own verified inbox and for nobody else. */
async function sendToOffice(mail: Mail) {
  const { getCloudflareContext } = await import("@opennextjs/cloudflare");
  const { EMAIL } = getCloudflareContext().env as unknown as { EMAIL: Binding };
  await EMAIL.send({ ...mail, subject: tidy(mail.subject), from: { email: site.email, name: site.name }, replyTo: site.email });
}
const officeReady = () => navigator.userAgent === "Cloudflare-Workers" && !!site.email && !!process.env.OPERATIONS_EMAIL;

/** Customers are emailed through Resend, whose free plan reaches any address. Off until RESEND_API_KEY is set. */
export const customerEmailReady = () => !!site.email && !!process.env.RESEND_API_KEY;
async function sendToCustomer(mail: Mail) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", signal: AbortSignal.timeout(10_000),
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: `${site.name} <${site.email}>`, reply_to: site.email, to: [mail.to], subject: tidy(mail.subject), text: mail.text, html: mail.html }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Simple branded layout made of tables and inline styles, which is what mail apps display reliably. */
function layout(o: { ar: boolean; body: string; ref: string; button: [string, string] }) {
  const foot = [site.legalName || site.name, site.email, phoneText && `${o.ar ? "هاتف وواتساب" : "Phone and WhatsApp"} ${phoneText}`].filter(Boolean).map((x) => esc(x as string)).join(" &middot; ");
  return `<!doctype html><html lang="${o.ar ? "ar" : "en"}" dir="${o.ar ? "rtl" : "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;background:#f2f3fb;font-family:Arial,Helvetica,sans-serif;color:#0b0b3b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:10px;overflow:hidden">
<tr><td style="background:#00008b;color:#ffffff;padding:20px 28px;font-size:20px;font-weight:bold"><span dir="ltr">SaudiTaxiKSA</span></td></tr>
<tr><td style="padding:28px;font-size:16px;line-height:1.7"><p style="margin:0 0 16px;font-size:14px;color:#55557a"><span dir="ltr">${esc(o.ref)}</span></p>
${o.body.split("\n").map((l) => `<p style="margin:0 0 12px">${esc(l) || "&nbsp;"}</p>`).join("")}
<p style="margin:24px 0 0"><a href="${esc(o.button[1])}" style="display:inline-block;background:#00008b;color:#ffffff;text-decoration:none;padding:13px 24px;border-radius:8px;font-weight:bold">${esc(o.button[0])}</a></p></td></tr>
<tr><td style="border-top:1px solid #dfe0f0;padding:16px 28px;font-size:13px;color:#55557a"><span dir="ltr">${foot}</span></td></tr>
</table></td></tr></table></body></html>`;
}

/** Emails the customer. Resolves to whether it was sent, and a failure is logged on the booking. */
async function toCustomer(b: Booking, subject: string, text: string, logged: string) {
  if (!b.email || !customerEmailReady()) return false;
  const ar = b.locale === "ar", url = tripUrl(b);
  // The button carries the link, so the HTML version leaves the bare address out.
  const body = text.split("\n").map((l) => (l.includes(url) ? l.replace(url, "").replace(/:\s*$/, "") : l)).filter((l, i, a) => l.trim() || a[i - 1]?.trim()).join("\n").trim();
  try {
    await sendToCustomer({ to: b.email, subject, text, html: layout({ ar, body, ref: b.ref, button: [ar ? "عرض الرحلة" : "View your trip", url] }) });
    await addEvent(b.id, "system", logged);
    return true;
  } catch (e) {
    console.error("customer email failed", e);
    await addEvent(b.id, "system", "Email to customer FAILED. Send it on WhatsApp instead.");
    return false;
  }
}

/** Sends the message for the current status. A mail failure never blocks the booking. */
export async function notifyCustomer(b: Booking) {
  const m = statusMessage(b);
  if (m) await toCustomer(b, m.subject, m.body, `Email sent: ${m.subject}`);
}
/** An answer written by the office. */
export const replyToCustomer = (b: Booking, text: string) =>
  toCustomer(b, b.locale === "ar" ? `بخصوص طلبك ${b.ref}` : `About your request ${b.ref}`, text, `Email sent to the customer: ${text}`);

export const sendDetails = (b: Booking) =>
  toCustomer(b, tripExtras[b.locale].updated(b.ref), detailText(b), "Email sent: updated trip details");

export const sendMeeting = (b: Booking) =>
  toCustomer(b, b.locale === "ar" ? `مكان لقاء السائق لرحلتك ${b.ref}` : `Where to meet the driver, ${b.ref}`, meetingLine(b), `Email sent: meeting point`);

/** Tells the customer that the car is coming or waiting. */
export function sendProgress(b: Booking, step: "way" | "arrived") {
  const ar = b.locale === "ar", car = ar ? `السائق: ${b.driver_name}، ${b.driver_phone}\nالسيارة: ${b.vehicle_model}، اللوحة ${b.plate}` : `Driver: ${b.driver_name}, ${b.driver_phone}\nVehicle: ${b.vehicle_model}, plate ${b.plate}`;
  const head = `${drive[b.locale].step[step]}${ar ? "،" : ","} ${b.ref}`;
  return toCustomer(b, head, `${drive[b.locale].step[step]}.\n${car}${b.meeting_place ? `\n${meetingLine(b)}` : ""}`, `Email sent: ${head}`);
}

/** An alert that belongs to no booking. */
export async function alertOffice(what: string, text: string, path: string) {
  if (!officeReady()) return;
  const url = site.url + path;
  try {
    await sendToOffice({ to: process.env.OPERATIONS_EMAIL!, subject: what, text: `${what}\n${text}\n\n${url}`, html: layout({ ar: false, body: `${what}\n${text}`, ref: "", button: ["Open in the office", url] }) });
  } catch (e) { console.error("office email failed", e); }
}
/** Sends the answer to whoever asked, if they left an address. */
export async function sendAnswer(q: { email: string; locale: "en" | "ar"; author: string; body: string }, answer: string) {
  if (!q.email || !customerEmailReady()) return false;
  const ar = q.locale === "ar", url = site.url + href(q.locale, "/questions"), subject = ar ? "إجابة سؤالك" : "The answer to your question";
  const body = ar ? `مرحبًا ${q.author}،\nسألت: ${q.body}\n\n${answer}` : `Hello ${q.author},\nYou asked: ${q.body}\n\n${answer}`;
  try {
    await sendToCustomer({ to: q.email, subject, text: `${body}\n\n${url}`, html: layout({ ar, body, ref: "", button: [ar ? "كل الأسئلة" : "All questions", url] }) });
    return true;
  } catch (e) { console.error("answer email failed", e); return false; }
}

export async function notifyOffice(b: Booking, what: string) {
  if (!officeReady()) return;
  const to = process.env.OPERATIONS_EMAIL!;
  const url = `${site.url}/admin/bookings/${b.id}/`;
  const text = [routeLabel(b), `Pickup: ${b.date} ${b.time}`, b.flex_days && `Dates flexible by ${b.flex_days} day(s) either way`, b.return_date && `Return: ${b.return_date} ${b.return_time}`, `${b.passengers} passengers, ${b.bags} bags`,
    b.second_pickup && `Second pickup: ${b.second_pickup}`, ...extraLines(b), b.traveller_name && `Traveller: ${b.traveller_name}, ${b.traveller_phone}`, b.sign_name && `Name on the sign: ${b.sign_name}`, wishList(b.wishes).length > 0 && `Wishes: ${wishList(b.wishes).map((w) => drive.en.wish[w]).join(", ")}`, (b.company_name || b.company_ref) && `Company: ${[b.company_name, b.company_ref].filter(Boolean).join(", reference ")}`, `Name: ${b.name}`, `Phone: ${b.phone}`, b.email && `Email: ${b.email}`, b.notes && `Notes: ${b.notes}`, b.agreed && `Agreed details: ${b.agreed}`].filter(Boolean).join("\n");
  try {
    await sendToOffice({ to, subject: `${what}: ${b.ref} ${routeLabel(b)}`, text: `${what}\n${text}\n\n${url}`, html: layout({ ar: false, body: `${what}\n${text}`, ref: b.ref, button: ["Open in the office", url] }) });
  } catch (e) {
    console.error("office email failed", e);
    await addEvent(b.id, "system", "Email to the office FAILED.");
  }
}
