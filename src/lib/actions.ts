"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { serviceOpen } from "@/content/launch";
import { isCrossBorder, tooClose } from "@/content/places";
import { bookingSchema, todayInRiyadh } from "./booking-schema";
import { confirmBooking, createBooking, getBooking, getBookingByToken } from "./bookings";
import { underLimit } from "./db";
import { notifyCustomer, notifyOffice } from "./notify";
import { clientKey } from "./client-key";
import { createReview } from "./reviews";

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
  let token: string;
  try {
    // Hidden field that people never see. Bots fill it in and get a neutral answer.
    if (form.get("website")) return { problem: "failed" };
    if (!(await underLimit(`book:${clientKey(await headers())}`, 8, 60))) return { problem: "limited" };
    const b = await createBooking(parsed.data);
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
