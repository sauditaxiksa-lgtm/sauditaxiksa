"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { tripDict } from "@/content/trip-dict";
import { flexChoices } from "@/content/trip-extras";
import { wishIds } from "@/content/drive";
import { companyText, enquiryKinds } from "@/content/company";
import { serviceOpen } from "@/content/launch";
import { getPlace, isCrossBorder, tooClose } from "@/content/places";
import { MAX_STOPS, stopsFor } from "@/content/stops";
import { crossesAnywhere, legsOf, planFits } from "@/content/tour-plan";
import { bookingSchema, isPhone, todayInRiyadh } from "./booking-schema";
import { addEvent, cancelByCustomer, confirmBooking, createBooking, findBookingToken, getBooking, getBookingByToken } from "./bookings";
import { underLimit } from "./db";
import { createEnquiry } from "./enquiries";
import { alertOffice, notifyCustomer, notifyOffice } from "./notify";
import { clientKey } from "./client-key";
import { href } from "./links";
import { createQuestion } from "./questions";
import { createReview } from "./reviews";
import { money } from "./messages";
import { canCancel, refundOpen } from "./refund";
import { findPlan } from "./trip-plan";
import { topic } from "./topics";
import { addMessage } from "./trip-messages";
import { startSharing, stopSharing } from "./trip-share";

export type FormState = { errors?: Record<string, string>; problem?: "failed" | "limited" } | null;

export async function submitBooking(_: FormState, form: FormData): Promise<FormState> {
  const parsed = bookingSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message;
    // The schema compares fields only once each is valid, so report this one alongside the rest.
    const v = (k: string) => String(form.get(k) ?? "");
    if (isCrossBorder(v("from"), v("to")) && !v("documents")) errors.documents ??= "documents";
    if (tooClose(v("from"), v("to"))) errors.to ??= "local";
    return { errors };
  }
  // A trip through several cities can cross a border even when it starts and ends in one country.
  const asked = findPlan(String(form.get("plan") ?? ""), "en"), plan = asked && planFits(asked, parsed.data.from, parsed.data.to, parsed.data.tripType) ? asked : undefined;
  if (plan && !parsed.data.documents && crossesAnywhere(legsOf(plan, parsed.data.from))) return { errors: { documents: "documents" } };
  // Booking for somebody else: their name and number are needed too.
  const other = form.get("other") === "yes", traveller = { name: String(form.get("travellerName") ?? "").trim().slice(0, 100), phone: String(form.get("travellerPhone") ?? "").trim().slice(0, 25) };
  if (other) {
    const errors: Record<string, string> = {};
    if (traveller.name.length < 2) errors.travellerName = "travellerName";
    if (!isPhone(traveller.phone)) errors.travellerPhone = "phone";
    if (Object.keys(errors).length) return { errors };
  }
  let token: string;
  try {
    // Hidden field that people never see. Bots fill it in and get a neutral answer.
    if (form.get("website")) return { problem: "failed" };
    if (!(await underLimit(`book:${clientKey(await headers())}`, 8, 60))) return { problem: "limited" };
    const d = parsed.data, can = stopsFor(d.from, d.to);
    const line = (k: string, max: number) => String(form.get(k) ?? "").replace(/\s+/g, " ").trim().slice(0, max), wishes = form.getAll("wish").map(String);
    const b = await createBooking(d, { wishes: wishIds.filter((x) => wishes.includes(x)), signName: getPlace(d.from)?.airport ? line("signName", 60) : "", company: form.get("business") === "yes" ? { name: line("companyName", 120), ref: line("companyRef", 60) } : undefined, flexDays: Number(flexChoices.find((x) => x === form.get("flex")) ?? 0), secondPickup: String(form.get("secondPickup") ?? "").trim().slice(0, 200), traveller: other ? traveller : undefined, plan: plan?.slug ?? "", nights: !plan && d.tripType === "oneway" ? d.nights : 0, stops: [...new Set(form.getAll("stop").map(String))].filter((x) => can.includes(x)).slice(0, MAX_STOPS) });
    token = b.token;
    await Promise.all([notifyCustomer(b), notifyOffice(b, "New request")]);
  } catch (e) {
    console.error("booking failed", e);
    return { problem: "failed" };
  }
  redirect(`/trip/${token}/`);
}

export async function acceptQuote(form: FormData) {
  const token = String(form.get("token") ?? ""), quotedAt = String(form.get("quotedAt") ?? "");
  const b = await getBookingByToken(token);
  if (!b) redirect("/");
  if (serviceOpen && b.quote_valid_until >= todayInRiyadh() && (await confirmBooking(b.id, "customer", quotedAt))) {
    const fresh = (await getBooking(b.id))!;
    await Promise.all([notifyCustomer(fresh), notifyOffice(fresh, "Quote accepted")]);
  }
  revalidatePath(`/trip/${token}`);
  redirect(`/trip/${token}/`);
}

export async function sendReview(form: FormData) {
  const text = (k: string) => String(form.get(k) ?? "").trim();
  const b = await getBookingByToken(text("token"));
  if (!b) redirect("/");
  const rating = Number(text("rating")), body = text("body").replace(/\r\n/g, "\n"), author = text("author").replace(/\s+/g, " ");
  const valid = Number.isInteger(rating) && rating >= 1 && rating <= 5 && body.length >= 10 && body.length <= 1500 && author.length >= 2 && author.length <= 40 && text("consent") === "yes";
  if (!valid) redirect(`/trip/${b.token}/?review=invalid#review`);
  if (await createReview(b, { rating, body, author })) await notifyOffice(b, `New review, ${rating} of 5`);
  // The query makes this a new address. With only the hash, the browser would keep showing the old form.
  redirect(`/trip/${b.token}/?review=sent#review`);
}

export async function askQuestion(form: FormData) {
  const text = (k: string) => String(form.get(k) ?? "").trim();
  const locale = text("locale") === "ar" ? "ar" : "en", asked = topic(text("about"), locale), about = asked ? text("about") : "";
  const back = (q: string): never => redirect(href(locale, `/questions?${q}${about ? `&about=${about}` : ""}#ask`));
  const body = text("body").replace(/\r\n/g, "\n"), author = text("name").replace(/\s+/g, " "), email = text("email");
  if (body.length < 10 || body.length > 600 || author.length < 2 || author.length > 40 || email.length > 200 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || text("consent") !== "yes") return back("error=invalid");
  // Bots fill in the hidden field. They get the same thanks, and nothing is saved.
  if (form.get("website")) return back("sent=1");
  if (!(await underLimit(`ask:${clientKey(await headers())}`, 5, 60))) return back("error=limited");
  await createQuestion({ about, locale, author, email, body });
  await alertOffice(`New question${asked ? `: ${asked.label}` : ""}`, body, "/admin/questions/");
  back("sent=1");
}

export async function findTrip(_: unknown, form: FormData): Promise<"notFound" | "limited" | "failed" | null> {
  const ref = "STK-" + String(form.get("ref") ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^STK/, "");
  let token: string | null = null;
  try {
    // Both limits, so that neither one visitor nor many together can try numbers for one booking.
    if (!(await underLimit(`find:${clientKey(await headers())}`, 8, 15))) return "limited";
    if (!/^STK-[A-Z0-9]{6}$/.test(ref)) return "notFound";
    if (!(await underLimit(`find:${ref}`, 12, 15))) return "limited";
    token = await findBookingToken(ref, String(form.get("phone") ?? ""));
  } catch (e) {
    console.error("find trip failed", e);
    return "failed";
  }
  if (!token) return "notFound";
  redirect(`/trip/${token}/`);
}

export async function sendEnquiry(_: unknown, form: FormData): Promise<"sent" | "invalid" | "limited" | "failed" | null> {
  const text = (k: string) => String(form.get(k) ?? "").trim(), line = (k: string) => text(k).replace(/\s+/g, " ");
  const locale = text("locale") === "ar" ? "ar" : "en", kind = enquiryKinds.find((k) => k === text("kind"));
  const company = line("company"), name = line("name"), email = text("email"), phone = line("phone"), message = text("message").replace(/\r\n/g, "\n");
  const people = Number(text("people")) || null, start = text("start");
  const good = kind && company.length >= 2 && company.length <= 120 && name.length >= 2 && name.length <= 100 && email.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    && phone.length <= 25 && isPhone(phone) && message.length >= 10 && message.length <= 2000
    && (people === null || (Number.isInteger(people) && people > 0 && people < 1000)) && (!start || /^\d{4}-\d{2}-\d{2}$/.test(start)) && text("consent") === "yes";
  if (!good) return "invalid";
  if (form.get("website")) return "sent";
  try {
    if (!(await underLimit(`enquiry:${clientKey(await headers())}`, 5, 60))) return "limited";
    await createEnquiry({ locale, kind, company, name, email, phone, people, start_date: start, message });
  } catch (e) {
    console.error("enquiry failed", e);
    return "failed";
  }
  await alertOffice(`New company request: ${company}`, [companyText.en.kinds[kind], `${name}, ${email}, ${phone}`, people && `${people} people`, start && `From ${start}`, message].filter(Boolean).join("\n"), "/admin/business/");
  return "sent";
}

export async function askChange(form: FormData) {
  const b = await getBookingByToken(String(form.get("token") ?? ""));
  if (!b) redirect("/");
  const back = (x: string): never => redirect(`/trip/${b.token}/?manage=${x}#manage`), text = String(form.get("text") ?? "").trim().replace(/\r\n/g, "\n");
  if (text.length < 5 || text.length > 1000 || ["completed", "cancelled"].includes(b.status)) return back("invalid");
  if (!(await underLimit(`change:${b.id}`, 5, 60))) return back("limited");
  await addEvent(b.id, "customer", `Asks for a change: ${text}`);
  await addMessage(b.id, "customer", `${tripDict[b.locale].chat.change}:\n${text}`);
  await notifyOffice(b, `Change request: ${text}`);
  back("changed");
}

export async function sendMessage(form: FormData) {
  const b = await getBookingByToken(String(form.get("token") ?? ""));
  if (!b) redirect("/");
  const back = (x: string): never => redirect(`/trip/${b.token}/?message=${x}#messages`), text = String(form.get("text") ?? "").trim().replace(/\r\n/g, "\n");
  if (text.length < 2 || text.length > 1000) return back("invalid");
  if (!(await underLimit(`message:${b.id}`, 10, 60))) return back("limited");
  await addMessage(b.id, "customer", text);
  await notifyOffice(b, `New message from the customer: ${text}`);
  back("sent");
}

export async function shareTrip(form: FormData) {
  const b = await getBookingByToken(String(form.get("token") ?? ""));
  if (!b) redirect("/");
  if (!["completed", "cancelled"].includes(b.status)) await startSharing(b.id);
  redirect(`/trip/${b.token}/?share=on#share`);
}
export async function unshareTrip(form: FormData) {
  const b = await getBookingByToken(String(form.get("token") ?? ""));
  if (!b) redirect("/");
  await stopSharing(b.id);
  redirect(`/trip/${b.token}/?share=off#share`);
}

export async function cancelTrip(form: FormData) {
  const b = await getBookingByToken(String(form.get("token") ?? ""));
  if (!b) redirect("/");
  const back = (x: string): never => redirect(`/trip/${b.token}/?manage=${x}#manage`);
  if (form.get("sure") !== "yes") return back("invalid");
  if (!canCancel(b)) return back("late");
  const booked = b.status === "confirmed" || b.status === "assigned", refund = refundOpen(b), reason = String(form.get("reason") ?? "").trim().slice(0, 300);
  const due = !booked ? "Nothing was booked yet." : b.amount_paid === 0 ? "Nothing was paid." : refund ? `In time for a FULL REFUND of ${money(b.amount_paid, b.quote_currency)}.` : "Less than 7 days before the trip: no refund.";
  // If the office changed the booking a moment ago, nothing happens and the page shows the new status.
  if (!(await cancelByCustomer(b.id, b.status, `Cancelled online by the customer. ${due}${reason ? ` Reason: ${reason}` : ""}`))) redirect(`/trip/${b.token}/`);
  const fresh = (await getBooking(b.id))!;
  await Promise.all([notifyCustomer(fresh), notifyOffice(fresh, `CANCELLED by the customer. ${due}`)]);
  back(!booked || b.amount_paid === 0 ? "cancelled" : refund ? "refund" : "norefund");
}
