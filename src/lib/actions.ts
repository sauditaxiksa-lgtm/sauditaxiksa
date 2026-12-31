"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { companyText, enquiryKinds } from "@/content/company";
import { serviceOpen } from "@/content/launch";
import { isCrossBorder, tooClose } from "@/content/places";
import { MAX_STOPS, stopsFor } from "@/content/stops";
import { crossesAnywhere, legsOf, planFits } from "@/content/tour-plan";
import { bookingSchema, todayInRiyadh } from "./booking-schema";
import { confirmBooking, createBooking, findBookingToken, getBooking, getBookingByToken } from "./bookings";
import { underLimit } from "./db";
import { createEnquiry } from "./enquiries";
import { alertOffice, notifyCustomer, notifyOffice } from "./notify";
import { clientKey } from "./client-key";
import { href } from "./links";
import { createQuestion } from "./questions";
import { createReview } from "./reviews";
import { findPlan } from "./trip-plan";
import { topic } from "./topics";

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
  let token: string;
  try {
    // Hidden field that people never see. Bots fill it in and get a neutral answer.
    if (form.get("website")) return { problem: "failed" };
    if (!(await underLimit(`book:${clientKey(await headers())}`, 8, 60))) return { problem: "limited" };
    const d = parsed.data, can = stopsFor(d.from, d.to);
    const b = await createBooking(d, { plan: plan?.slug ?? "", stops: [...new Set(form.getAll("stop").map(String))].filter((x) => can.includes(x)).slice(0, MAX_STOPS) });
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
    && phone.length <= 25 && /^\+?[\d\s()-]+$/.test(phone) && /^\d{8,15}$/.test(phone.replace(/\D/g, "").replace(/^00/, "")) && message.length >= 10 && message.length <= 2000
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
