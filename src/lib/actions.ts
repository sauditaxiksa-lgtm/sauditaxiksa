"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { serviceOpen } from "@/content/launch";
import { isCrossBorder, tooClose } from "@/content/places";
import { MAX_STOPS, stopsFor } from "@/content/stops";
import { crossesAnywhere, legsOf, planFits } from "@/content/tour-plan";
import { bookingSchema, todayInRiyadh } from "./booking-schema";
import { confirmBooking, createBooking, getBooking, getBookingByToken } from "./bookings";
import { underLimit } from "./db";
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
