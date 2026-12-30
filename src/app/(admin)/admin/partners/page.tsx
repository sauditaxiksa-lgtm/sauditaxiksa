import Link from "next/link";
import { AdminBar } from "@/components/AdminBar";
import { allCorridors, countries, type Country } from "@/content/places";
import { partnerAction } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { todayInRiyadh } from "@/lib/booking-schema";
import { listPartners } from "@/lib/bookings";
export default async function Page({ searchParams }: PageProps<"/admin/partners">) {
  await requireAdmin();
  const q = await searchParams, partners = await listPartners(), corridors = allCorridors(), today = todayInRiyadh();
  const e = partners.find((p) => String(p.id) === q.edit);
  const input = (name: "name" | "contact" | "phone" | "licence_no" | "licence_expiry", label: string, type = "text", required = false) => <div><label className="label" htmlFor={name}>{label}</label><input id={name} name={name} type={type} required={required} defaultValue={e?.[name] ?? ""} className="field" /></div>;
  return (
    <><AdminBar ok={typeof q.ok === "string" ? q.ok : undefined} error={typeof q.error === "string" ? q.error : undefined} />
      <main className="wrap grid items-start gap-8 py-8 lg:grid-cols-[1fr_1.1fr]">
        <section><h1 className="mb-5 text-3xl">Partners</h1>
          {partners.length === 0 && <p className="rounded-xl bg-white p-6 text-soft">No partners yet. Add one with its licence number, expiry date and the corridors you have seen permits for.</p>}
          <ul className="grid gap-3">{partners.map((p) => <li key={p.id} className="rounded-xl border border-line bg-white p-5">
            <div className="flex justify-between gap-4"><h2 className="text-lg">{p.name}{!p.active && <span className="text-soft"> (inactive)</span>}</h2><Link className="link" href={`/admin/partners?edit=${p.id}`}>Edit</Link></div>
            <p className="text-soft">{countries[p.country as Country].en}, <bdi dir="ltr">{p.phone}</bdi></p>
            <p className={!p.licence_expiry || p.licence_expiry < today ? "font-medium text-alert" : ""}>{p.licence_no && p.licence_expiry ? `Licence ${p.licence_no}, until ${p.licence_expiry}` : "Licence details missing, cannot be assigned"}</p>
            <p className="mt-1 text-sm text-soft">{corridors.filter((c) => p.corridors.includes(c.key)).map((c) => c.label).join("; ") || "No corridors approved"}</p>
          </li>)}</ul></section>
        <section className="rounded-xl border border-line bg-white p-6"><h2 className="mb-5 text-xl">{e ? `Edit ${e.name}` : "Add a partner"}</h2>
          <form key={e?.id ?? "new"} action={partnerAction} className="grid gap-4 sm:grid-cols-2">
            <input type="hidden" name="id" value={e?.id ?? ""} />
            {input("name", "Company or driver name", "text", true)}{input("contact", "Contact person")}{input("phone", "WhatsApp, with country code", "tel", true)}
            <div><label className="label" htmlFor="country">Licensed in</label><select id="country" name="country" className="field" defaultValue={e?.country ?? "SA"}>{Object.entries(countries).map(([k, c]) => <option key={k} value={k}>{c.en}</option>)}</select></div>
            {input("licence_no", "Licence number")}{input("licence_expiry", "Licence expiry", "date")}
            <fieldset className="sm:col-span-2"><legend className="label">Corridors with a permit you have seen</legend><div className="grid gap-x-4 sm:grid-cols-2">{corridors.map((c) => <label key={c.key} className="flex min-h-9 items-center gap-2 text-[.95rem]"><input type="checkbox" name="corridors" value={c.key} defaultChecked={e?.corridors.includes(c.key)} className="size-4 shrink-0 accent-brand" />{c.label}</label>)}</div></fieldset>
            <div className="sm:col-span-2"><label className="label" htmlFor="notes">Notes</label><textarea id="notes" name="notes" rows={3} className="field" defaultValue={e?.notes} /></div>
            <label className="flex items-center gap-2 sm:col-span-2"><input type="checkbox" name="active" defaultChecked={e ? !!e.active : true} className="size-4 accent-brand" />Active, may receive trips</label>
            <button className="btn btn-blue">{e ? "Save changes" : "Add partner"}</button>{e && <Link className="btn btn-line" href="/admin/partners">Stop editing</Link>}
          </form></section>
      </main></>
  );
}
