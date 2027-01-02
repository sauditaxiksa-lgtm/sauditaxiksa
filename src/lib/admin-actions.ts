"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { serviceOpen } from "@/content/launch";
import { allCorridors, countries } from "@/content/places";
import { endSession, passwordMatches, requireAdmin, startSession } from "./auth";
import { todayInRiyadh } from "./booking-schema";
import { addEvent, assignPartner, cancelBooking, completeBooking, confirmBooking, getBooking, getPartner, partnerProblem, recordPayment, savePartner, saveQuote, saveStay } from "./bookings";
import { MAX_NIGHTS } from "@/content/tour-plan";
import { clientKey } from "./client-key";
import { underLimit } from "./db";
import { openDrive } from "./drive";
import { deleteEnquiry, setEnquiryStatus } from "./enquiries";
import { crossesBorder } from "./messages";
import { notifyCustomer, replyToCustomer, sendAnswer, sendDetails, sendMeeting } from "./notify";
import { answerQuestion, getQuestion, hideQuestion } from "./questions";
import { addMessage, isMapLink, saveMeeting } from "./trip-messages";
import { hideReasons, hideReview, publishReview, replyToReview } from "./reviews";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const done = (id: number, msg: string, bad = false): never => redirect(`/admin/bookings/${id}/?${bad ? "error" : "ok"}=${encodeURIComponent(msg)}`);
const stale = "This booking changed in the meantime. Check its current status and try again.";

export async function login(f: FormData) {
  if (!(await underLimit(`login:${clientKey(await headers())}`, 8, 15))) redirect("/admin/login/?error=limit");
  if (!passwordMatches(s(f, "password"))) redirect("/admin/login/?error=wrong");
  await startSession();
  redirect("/admin/");
}
export async function logout() { await endSession(); redirect("/admin/login/"); }

async function load(f: FormData) {
  await requireAdmin();
  const b = await getBooking(Number(f.get("id")));
  if (!b) redirect("/admin/");
  return b;
}
const tell = async (id: number) => notifyCustomer((await getBooking(id))!);

const closed = "The site is collecting requests only. Prices and bookings start once the service is opened.";

export async function quoteAction(f: FormData) {
  const b = await load(f);
  if (!serviceOpen) return done(b.id, closed, true);
  const p = z.object({
    amount: z.coerce.number().positive().max(1_000_000), currency: z.enum(["SAR", "BHD", "AED", "QAR", "KWD", "JOD", "USD"]),
    includes: z.string().trim().min(5).max(2000), validUntil: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  }).safeParse({ amount: s(f, "amount"), currency: s(f, "currency"), includes: s(f, "includes"), validUntil: s(f, "validUntil") });
  if (!p.success) return done(b.id, "Enter a price, what it includes and a valid-until date.", true);
  if (p.data.validUntil < todayInRiyadh()) return done(b.id, "The valid-until date has passed.", true);
  if (!(await saveQuote(b.id, p.data))) return done(b.id, stale, true);
  await tell(b.id);
  done(b.id, "Quote saved. Send it to the customer below.");
}
export async function confirmAction(f: FormData) {
  const b = await load(f);
  if (!serviceOpen) return done(b.id, closed, true);
  if (!(await confirmBooking(b.id, "admin", b.quoted_at))) return done(b.id, stale, true);
  await tell(b.id);
  done(b.id, "Marked as confirmed.");
}
export async function assignAction(f: FormData) {
  const b = await load(f);
  // "own" is a car of our own. Anything else is another company, whose licence is checked.
  const own = s(f, "partner") === "own", partner = own ? null : await getPartner(Number(f.get("partner")));
  if (!own && !partner) return done(b.id, "Choose who drives.", true);
  const problem = partner && partnerProblem(partner, b);
  if (partner && problem) return done(b.id, `${partner.name} cannot take this trip: ${problem}.`, true);
  const a = { driverName: s(f, "driverName"), driverPhone: s(f, "driverPhone"), model: s(f, "model"), plate: s(f, "plate"), permitNote: s(f, "permitNote") };
  if (!a.driverName || !a.driverPhone || !a.model || !a.plate) return done(b.id, "Driver name, phone, vehicle and plate are all required.", true);
  if (crossesBorder(b) && !a.permitNote) return done(b.id, "Write down how the cross-border permit was checked.", true);
  const costText = s(f, "cost"), cost = costText ? Number(costText) : null;
  if (cost !== null && !(cost >= 0)) return done(b.id, "The cost must be a number.", true);
  if (!(await assignPartner(b.id, { partner, cost, ...a }))) return done(b.id, stale, true);
  // A different driver gets a new link, and the old one stops working.
  await openDrive(b.id, a.driverPhone !== b.driver_phone);
  await tell(b.id);
  done(b.id, "Driver assigned. Send the details to the customer below.");
}
export async function driverLinkAction(f: FormData) {
  const b = await load(f);
  if (b.status !== "assigned") return done(b.id, stale, true);
  await openDrive(b.id, true);
  await addEvent(b.id, "admin", "New link for the driver");
  done(b.id, "New driver link ready. The old one no longer works.");
}
export async function completeAction(f: FormData) {
  const b = await load(f);
  if (!(await completeBooking(b.id))) return done(b.id, stale, true);
  await tell(b.id);
  done(b.id, "Trip completed.");
}
export async function cancelAction(f: FormData) {
  const b = await load(f), reason = s(f, "reason");
  if (!reason) return done(b.id, "Give a reason for cancelling.", true);
  if (!(await cancelBooking(b.id, reason))) return done(b.id, stale, true);
  await tell(b.id);
  done(b.id, "Booking cancelled.");
}
export async function paymentAction(f: FormData) {
  const b = await load(f), amount = Number(s(f, "amount"));
  if (!(amount > 0) || !(await recordPayment(b.id, amount, s(f, "method") || "cash"))) return done(b.id, "Enter an amount no larger than the balance.", true);
  done(b.id, "Payment recorded.");
}
export async function noteAction(f: FormData) {
  const b = await load(f), text = s(f, "text").slice(0, 2000);
  if (text) await addEvent(b.id, "admin", `Note: ${text}`);
  done(b.id, "Note added.");
}
export async function replyAction(f: FormData) {
  const b = await load(f), text = s(f, "text").replace(/\r\n/g, "\n").slice(0, 4000);
  if (!text) return done(b.id, "Write the message first.", true);
  await addMessage(b.id, "office", text);
  done(b.id, (await replyToCustomer(b, text)) ? "Sent. The customer sees it on the trip page and by email." : "Saved on the customer's trip page. No email was sent, so tell the customer on WhatsApp.");
}
/** Adds what was agreed by phone or WhatsApp, so that the quotation, the receipt and the emails show it. */
export async function detailsAction(f: FormData) {
  const b = await load(f), nights = Number(s(f, "nights") || 0), agreed = s(f, "agreed").replace(/\r\n/g, "\n");
  if (["completed", "cancelled"].includes(b.status)) return done(b.id, stale, true);
  if (!Number.isInteger(nights) || nights < 0 || nights > MAX_NIGHTS || agreed.length > 1500) return done(b.id, `Enter 0 to ${MAX_NIGHTS} nights and at most 1,500 characters.`, true);
  const changed = nights !== (b.stay_nights ?? 0) || agreed !== (b.agreed ?? ""), mail = s(f, "mail") === "yes";
  if (!changed && !mail) return done(b.id, "Nothing changed.");
  if (changed) {
    await saveStay(b.id, nights, agreed);
    await addEvent(b.id, "admin", `Trip details changed: ${nights} night(s)${agreed ? `. ${agreed}` : ""}`);
  }
  const sent = mail && (await sendDetails((await getBooking(b.id))!));
  done(b.id, sent ? "Details saved and emailed to the customer." : mail ? "Details saved. No email was sent, so tell the customer on WhatsApp." : "Details saved. The quotation and the trip page show them now.");
}
export async function meetingAction(f: FormData) {
  const b = await load(f), place = s(f, "place").replace(/\s+/g, " ").slice(0, 300), map = s(f, "map").slice(0, 500);
  if (!["confirmed", "assigned"].includes(b.status)) return done(b.id, stale, true);
  if (map && !isMapLink(map)) return done(b.id, "The map link must come from Google Maps or Apple Maps.", true);
  if (!place && map) return done(b.id, "Describe the place in words too.", true);
  if (place === (b.meeting_place ?? "") && map === (b.meeting_map ?? "")) return done(b.id, "Nothing changed.");
  await saveMeeting(b.id, place, map);
  await addEvent(b.id, "admin", place ? `Meeting point: ${place}${map ? ` ${map}` : ""}` : "Meeting point removed");
  if (!place) return done(b.id, "Meeting point removed.");
  done(b.id, (await sendMeeting((await getBooking(b.id))!)) ? "Meeting point saved and emailed to the customer." : "Meeting point saved on the trip page. No email was sent, so tell the customer on WhatsApp.");
}
export async function partnerAction(f: FormData) {
  await requireAdmin();
  const id = Number(f.get("id")) || null;
  const valid = new Set(allCorridors().map((c) => c.key));
  const p = {
    name: s(f, "name"), contact: s(f, "contact"), phone: s(f, "phone"), country: s(f, "country"), licence_no: s(f, "licence_no"),
    licence_expiry: s(f, "licence_expiry"), notes: s(f, "notes"), active: f.get("active") ? 1 : 0, corridors: f.getAll("corridors").map(String).filter((c) => valid.has(c)),
  };
  if (!p.name || !p.phone || !(p.country in countries)) redirect(`/admin/partners/?${id ? `edit=${id}&` : ""}error=${encodeURIComponent("Name, phone and country are required.")}`);
  await savePartner(id, p);
  redirect("/admin/partners/?ok=Saved");
}

const reviewDone = (msg: string, bad = false): never => redirect(`/admin/reviews/?${bad ? "error" : "ok"}=${encodeURIComponent(msg)}`);
export async function publishReviewAction(f: FormData) {
  await requireAdmin();
  if (!(await publishReview(Number(f.get("id"))))) return reviewDone("This review was not found.", true);
  reviewDone("Published. It is on the site now.");
}
export async function hideReviewAction(f: FormData) {
  await requireAdmin();
  const reason = hideReasons.find((x) => x === s(f, "reason"));
  if (!reason) return reviewDone("Choose a reason from the list.", true);
  if (!(await hideReview(Number(f.get("id")), reason))) return reviewDone("This review was not found.", true);
  reviewDone("Hidden.");
}
export async function replyReviewAction(f: FormData) {
  await requireAdmin();
  if (!(await replyToReview(Number(f.get("id")), s(f, "reply").replace(/\r\n/g, "\n").slice(0, 1000)))) return reviewDone("This review was not found.", true);
  reviewDone("Answer saved.");
}

const questionDone = (msg: string, bad = false): never => redirect(`/admin/questions/?${bad ? "error" : "ok"}=${encodeURIComponent(msg)}`);
export async function answerQuestionAction(f: FormData) {
  await requireAdmin();
  const q = await getQuestion(Number(f.get("id"))), body = s(f, "body").replace(/\r\n/g, "\n").slice(0, 600), answer = s(f, "answer").replace(/\r\n/g, "\n").slice(0, 2000);
  if (!q) return questionDone("This question was not found.", true);
  if (body.length < 5 || answer.length < 2) return questionDone("Write an answer first.", true);
  await answerQuestion(q.id, body, answer);
  // Only the first answer is emailed, not later corrections.
  const mailed = q.status === "pending" && (await sendAnswer(q, answer));
  questionDone(mailed ? "Published, and emailed to the person who asked." : "Published. It is on the site now.");
}
export async function hideQuestionAction(f: FormData) {
  await requireAdmin();
  await hideQuestion(Number(f.get("id")));
  questionDone("Hidden.");
}

export async function enquiryStatusAction(f: FormData) {
  await requireAdmin();
  const done = s(f, "status") === "done";
  await setEnquiryStatus(Number(f.get("id")), done ? "done" : "new");
  redirect(`/admin/business/?ok=${encodeURIComponent(done ? "Marked as done." : "Opened again.")}`);
}
export async function deleteEnquiryAction(f: FormData) {
  await requireAdmin();
  await deleteEnquiry(Number(f.get("id")));
  redirect("/admin/business/?ok=Deleted.");
}
