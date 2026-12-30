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
