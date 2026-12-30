import "./globals.css";
import Link from "next/link";
import { readex } from "@/components/fonts";
import { Shell } from "@/components/Shell";
export const metadata = { title: "Page not found | SaudiTaxiKSA", robots: { index: false } };
export default function NotFound() {
  return (
    <html lang="en" className={readex.variable}>
      <body className="flex min-h-dvh flex-col">
        <Shell locale="en">
          <div className="wrap py-24">
            <h1 className="text-4xl">This page is not on our map</h1>
            <p className="mt-4 text-lg text-soft">The address may have changed. The route list or the booking form will get you moving again.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link className="btn btn-blue" href="/book/">Book a trip</Link><Link className="btn btn-line" href="/routes/">See all routes</Link></div>
            <p className="mt-10 border-t border-line pt-6 text-lg" lang="ar" dir="rtl">هذه الصفحة غير موجودة. <Link className="link" href="/ar/">الصفحة الرئيسية بالعربية</Link></p>
          </div>
        </Shell>
      </body>
    </html>
  );
}
