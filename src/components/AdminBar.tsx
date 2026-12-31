import Link from "next/link";
import { logout } from "@/lib/admin-actions";
export function AdminBar({ ok, error }: { ok?: string; error?: string }) {
  return (
    <>
      <header className="bg-brand text-white"><div className="wrap flex min-h-14 flex-wrap items-center gap-x-6">
        <Link href="/admin/" className="py-3 font-medium">Bookings</Link><Link href="/admin/business/" className="py-3 font-medium">Companies</Link><Link href="/admin/reviews/" className="py-3 font-medium">Reviews</Link><Link href="/admin/questions/" className="py-3 font-medium">Questions</Link><Link href="/admin/partners/" className="py-3 font-medium">Partners</Link>
        <Link href="/" className="ms-auto py-3 text-white/80 hover:text-white">View site</Link>
        <form action={logout}><button className="cursor-pointer py-3 text-white/80 hover:text-white">Sign out</button></form>
      </div></header>
      {(ok || error) && <p role="status" className={`border-b px-5 py-3 text-center font-medium ${error ? "border-alert bg-white text-alert" : "border-line bg-white text-brand"}`}>{error || ok}</p>}
    </>
  );
}
