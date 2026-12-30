import { reviewText } from "@/content/reviews";
import { sendReview } from "@/lib/actions";
import type { Booking } from "@/lib/bookings";
import type { Review } from "@/lib/reviews";
import { Stars } from "./Stars";

/** On the customer's private trip page, once the trip is completed. */
export function ReviewBox({ b, review, invalid }: { b: Booking; review: Review | null; invalid: boolean }) {
  const t = reviewText[b.locale];
  if (review) {
    return (
      <section id="review" className="mt-8 rounded-xl border border-line p-6">
        <h2 className="text-xl">{t.yours}</h2>
        <p className="mt-3"><Stars n={review.rating} label={t.of5(review.rating)} /></p>
        <p dir="auto" className="mt-2 whitespace-pre-line">{review.body}</p>
        <p className="mt-4 text-soft">{t[review.status]}</p>
      </section>
    );
  }
  return (
    <section id="review" className="mt-8 rounded-xl border border-line p-6">
      <h2 className="text-2xl">{t.formH}</h2>
      <p className="mt-2 text-soft">{t.formP}</p>
      {invalid && <p role="alert" className="mt-4 font-medium text-alert">{t.invalid}</p>}
      <form action={sendReview} className="mt-5 grid gap-5">
        <input type="hidden" name="token" value={b.token} />
        <fieldset>
          <legend className="label">{t.rating}</legend>
          <div className="flex max-w-sm gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className="flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-line font-medium has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-[#6f7bff]">
                <input type="radio" name="rating" value={n} required className="sr-only" aria-label={t.of5(n)} /><span aria-hidden="true">{n} ★</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div><label className="label" htmlFor="r-body">{t.body}</label><textarea id="r-body" name="body" required minLength={10} maxLength={1500} rows={5} dir="auto" className="field" aria-describedby="r-hint" /><p id="r-hint" className="mt-1 text-sm text-soft">{t.bodyHint}</p></div>
        <div><label className="label" htmlFor="r-author">{t.author}</label><input id="r-author" name="author" required minLength={2} maxLength={40} defaultValue={b.name.split(/\s+/)[0].slice(0, 40)} className="field max-w-sm" /></div>
        <label className="flex items-start gap-3"><input type="checkbox" name="consent" value="yes" required className="mt-1.5 size-4 accent-brand" />{t.consent}</label>
        <button className="btn btn-blue justify-self-start">{t.send}</button>
      </form>
    </section>
  );
}
