import Link from "next/link";
import { AdminBar } from "@/components/AdminBar";
import { Stars } from "@/components/Stars";
import { placeName } from "@/content/places";
import { hideReviewAction, publishReviewAction, replyReviewAction } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { hideReasons, listReviews } from "@/lib/reviews";

export default async function Page({ searchParams }: PageProps<"/admin/reviews">) {
  await requireAdmin();
  const q = await searchParams, list = await listReviews();
  return (
    <><AdminBar ok={typeof q.ok === "string" ? q.ok : undefined} error={typeof q.error === "string" ? q.error : undefined} />
      <main className="wrap py-8">
        <h1 className="text-3xl">Reviews</h1>
        <p className="mb-6 mt-2 max-w-[70ch] text-soft">The site promises that a low rating is never hidden for being low. Publish it and answer it. Hide a review only for one of the reasons in the list.</p>
        {list.length === 0 ? <p className="rounded-xl bg-white p-8 text-soft">No reviews yet. When you mark a trip as completed, the customer gets the link to write one.</p> : (
          <ul className="grid gap-5">{list.map((r) => { const id = <input type="hidden" name="id" value={r.id} />; return (
            <li key={r.id} className="grid gap-6 rounded-xl border border-line bg-white p-6 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="flex flex-wrap items-center gap-3"><Stars n={r.rating} label={`${r.rating} out of 5`} /><span className={`rounded px-2 py-1 text-sm capitalize ${r.status === "pending" ? "bg-brand text-white" : "bg-mist"}`}>{r.status}{r.hidden_reason && `: ${r.hidden_reason}`}</span></p>
                <p dir="auto" className="mt-3 whitespace-pre-line text-lg">{r.body}</p>
                <p className="mt-3 text-soft"><bdi>{r.author}</bdi>, {placeName(r.from_id)} to {placeName(r.to_id)}, {r.trip_date}. <Link className="link" href={`/admin/bookings/${r.booking_id}`}>Booking</Link></p>
              </div>
              <div className="grid content-start gap-4">
                {r.status !== "published" && <form action={publishReviewAction}>{id}<button className="btn btn-blue">Publish</button></form>}
                <form action={replyReviewAction}>{id}<label className="label" htmlFor={`reply-${r.id}`}>Public answer</label><textarea id={`reply-${r.id}`} name="reply" rows={3} maxLength={1000} dir="auto" defaultValue={r.reply} className="field" /><button className="btn btn-line mt-2">Save answer</button></form>
                {r.status !== "hidden" && <form action={hideReviewAction} className="flex flex-wrap items-end gap-2">{id}<div className="min-w-52 flex-1"><label className="label" htmlFor={`why-${r.id}`}>Hide because</label><select id={`why-${r.id}`} name="reason" required className="field" defaultValue=""><option value="" disabled>Choose a reason</option>{hideReasons.map((x) => <option key={x}>{x}</option>)}</select></div><button className="btn btn-line text-alert">Hide</button></form>}
              </div>
            </li>); })}</ul>)}
      </main></>
  );
}
