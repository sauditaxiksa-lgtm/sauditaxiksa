import "../../../../globals.css";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { readex } from "@/components/fonts";
import { Shell } from "@/components/Shell";
import { getSharedBooking } from "@/lib/trip-share";

export const metadata = { title: "Shared trip | SaudiTaxiKSA", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ code: string }> }) {
  const b = await getSharedBooking((await params).code);
  if (!b) notFound();
  return <html lang={b.locale} dir={b.locale === "ar" ? "rtl" : "ltr"} className={readex.variable}><body className="flex min-h-dvh flex-col"><Shell locale={b.locale}>{children}</Shell></body></html>;
}
