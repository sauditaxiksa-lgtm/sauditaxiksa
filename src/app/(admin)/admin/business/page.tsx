import { AdminBar } from "@/components/AdminBar";
import { companyText } from "@/content/company";
import { deleteEnquiryAction, enquiryStatusAction } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { listEnquiries } from "@/lib/enquiries";

export default async function Page({ searchParams }: PageProps<"/admin/business">) {
  await requireAdmin();
  const q = await searchParams, list = await listEnquiries();
  return (
    <><AdminBar ok={typeof q.ok === "string" ? q.ok : undefined} />
      <main className="wrap py-8">
        <h1 className="text-3xl">Companies and events</h1>
        <p className="mb-6 mt-2 max-w-[70ch] text-soft">Requests from the page for companies, events and groups. Answer by email or phone, then mark them as done.</p>
        {list.length === 0 ? <p className="rounded-xl bg-white p-8 text-soft">No requests yet.</p> : (
          <ul className="grid gap-5">{list.map((x) => (
            <li key={x.id} className="rounded-xl border border-line bg-white p-6">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2"><span className={`rounded px-2 py-1 text-sm capitalize ${x.status === "new" ? "bg-brand text-white" : "bg-mist"}`}>{x.status}</span><bdi className="text-xl font-medium">{x.company}</bdi><span className="text-soft">{companyText.en.kinds[x.kind]}</span><span className="text-soft">{x.locale === "ar" ? "Arabic" : "English"}</span><span className="text-soft">{x.created_at.slice(0, 10)}</span></p>
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1"><bdi>{x.name}</bdi><a className="link" dir="ltr" href={`mailto:${encodeURIComponent(x.email)}`}>{x.email}</a><a className="link" dir="ltr" href={`tel:${x.phone.replace(/[^\d+]/g, "")}`}>{x.phone}</a>{x.people && <span>{x.people} people</span>}{x.start_date && <span>From {x.start_date}</span>}</p>
              <p dir="auto" className="mt-4 whitespace-pre-line border-s-2 border-brand ps-4">{x.message}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <form action={enquiryStatusAction}><input type="hidden" name="id" value={x.id} /><input type="hidden" name="status" value={x.status === "new" ? "done" : "new"} /><button className="btn btn-line">{x.status === "new" ? "Mark as done" : "Open again"}</button></form>
                {x.status === "done" && <form action={deleteEnquiryAction}><input type="hidden" name="id" value={x.id} /><button className="btn btn-line text-alert">Delete for good</button></form>}
              </div>
            </li>))}</ul>)}
      </main></>
  );
}
