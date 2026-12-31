import Link from "next/link";
import { AdminBar } from "@/components/AdminBar";
import { requireAdmin } from "@/lib/auth";
import { countByStatus, listBookings, statuses, type Status } from "@/lib/bookings";
import { money, routeLabel } from "@/lib/messages";
import { waitingForAnswer } from "@/lib/trip-messages";
export default async function Page({ searchParams }: PageProps<"/admin">) {
  await requireAdmin();
  const q = await searchParams;
  const status = statuses.find((s) => s === q.status) as Status | undefined, term = typeof q.q === "string" ? q.q.trim() : "";
  const [rows, counts, waiting] = await Promise.all([listBookings(status, term), countByStatus(), waitingForAnswer()]);
  const tab = "flex min-h-11 items-center rounded-md px-4 capitalize";
  return (
    <><AdminBar />
      <main className="wrap py-8">
        <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="text-3xl">Bookings</h1>
          <form className="flex gap-2"><label className="sr-only" htmlFor="q">Search</label><input id="q" name="q" defaultValue={term} placeholder="Reference, name or phone" className="field w-64" /><button className="btn btn-line">Search</button></form></div>
        <nav className="my-6 flex flex-wrap gap-1" aria-label="Status">
          <Link href="/admin" className={`${tab} ${status ? "hover:bg-white" : "bg-brand text-white"}`}>All</Link>
          {statuses.map((s) => <Link key={s} href={`/admin?status=${s}`} className={`${tab} ${status === s ? "bg-brand text-white" : "hover:bg-white"}`}>{s} {counts[s] ?? 0}</Link>)}
        </nav>
        {rows.length === 0 ? <p className="rounded-xl bg-white p-8 text-soft">{term || status ? "No bookings match. Clear the search or choose another status." : "No requests yet. They appear here as soon as a customer sends the booking form."}</p> : (
          <div className="overflow-x-auto rounded-xl border border-line bg-white"><table className="w-full min-w-[52rem] text-start text-[.95rem]">
            <thead className="text-sm text-soft"><tr>{["Reference", "Pickup", "Trip", "Customer", "Price", "Status"].map((h) => <th key={h} className="px-4 py-3 text-start font-normal">{h}</th>)}</tr></thead>
            <tbody>{rows.map((b) => (
              <tr key={b.id} className="border-t border-line hover:bg-mist">
                <td className="px-4 py-3"><Link className="link font-medium" href={`/admin/bookings/${b.id}`}>{b.ref}</Link></td>
                <td className="whitespace-nowrap px-4 py-3">{b.date} {b.time}</td><td className="px-4 py-3">{routeLabel(b)}<span className="block text-sm text-soft">{b.passengers} people, {b.bags} bags</span></td>
                <td className="px-4 py-3"><bdi>{b.name}</bdi>{waiting.has(b.id) && <span className="mt-1 block text-sm font-medium text-brand">Message to answer</span>}</td><td className="whitespace-nowrap px-4 py-3">{b.quote_amount == null ? "" : money(b.quote_amount, b.quote_currency)}</td>
                <td className="px-4 py-3 capitalize"><span className={b.status === "new" || b.status === "confirmed" ? "rounded bg-brand px-2 py-1 text-white" : ""}>{b.status}</span></td>
              </tr>))}</tbody>
          </table></div>)}
        <p className="mt-3 text-sm text-soft">Blue statuses are waiting for you: new needs a price, confirmed needs a driver.</p>
      </main></>
  );
}
