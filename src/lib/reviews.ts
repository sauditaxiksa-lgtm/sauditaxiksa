import "server-only";
import { addEvent, type Booking } from "./bookings";
import { db } from "./db";

export type Review = {
  id: number; booking_id: number; rating: number; body: string; author: string; locale: "en" | "ar";
  from_id: string; to_id: string; trip_date: string; status: "pending" | "published" | "hidden"; hidden_reason: string; reply: string; created_at: string;
};
/** The only grounds for keeping a review off the site. A low rating is not one of them. */
export const hideReasons = ["Spam or advertising", "Insults or threats", "Private details of a person", "Not about the trip", "The customer asked for it"] as const;

const rows = async (sql: string, args: (string | number)[] = []) => (await (await db()).execute({ sql, args })).rows.map((r) => ({ ...r }) as unknown as Review);
const run = async (sql: string, args: (string | number)[]) => (await (await db()).execute({ sql, args })).rowsAffected === 1;

/** One review for each completed trip. The database refuses a second one. */
export async function createReview(b: Booking, v: { rating: number; body: string; author: string }) {
  if (b.status !== "completed") return false;
  const ok = await run(
    "INSERT OR IGNORE INTO reviews (booking_id, rating, body, author, locale, from_id, to_id, trip_date, created_at) VALUES (?,?,?,?,?,?,?,?,?)",
    [b.id, v.rating, v.body, v.author, b.locale, b.from_id, b.to_id, b.date, new Date().toISOString()],
  );
  if (ok) await addEvent(b.id, "customer", `Review sent: ${v.rating} of 5`);
  return ok;
}
export const getReviewFor = async (bookingId: number) => (await rows("SELECT * FROM reviews WHERE booking_id = ?", [bookingId]))[0] ?? null;
export const listReviews = () => rows("SELECT * FROM reviews ORDER BY CASE status WHEN 'pending' THEN 0 ELSE 1 END, id DESC LIMIT 200");
export const publishReview = (id: number) => run("UPDATE reviews SET status = 'published', hidden_reason = '' WHERE id = ?", [id]);
export const hideReview = (id: number, reason: string) => run("UPDATE reviews SET status = 'hidden', hidden_reason = ? WHERE id = ?", [reason, id]);
export const replyToReview = (id: number, reply: string) => run("UPDATE reviews SET reply = ? WHERE id = ?", [reply, id]);

export async function publicReviews() {
  const c = await db();
  const [list, sums] = [await rows("SELECT * FROM reviews WHERE status = 'published' ORDER BY id DESC LIMIT 60"), await c.execute("SELECT rating, COUNT(*) AS n FROM reviews WHERE status = 'published' GROUP BY rating")];
  const counts = [0, 0, 0, 0, 0];
  for (const r of sums.rows) counts[Number(r.rating) - 1] = Number(r.n);
  const total = counts.reduce((a, b) => a + b, 0);
  return { list, counts, total, average: total ? counts.reduce((a, n, i) => a + n * (i + 1), 0) / total : 0 };
}
