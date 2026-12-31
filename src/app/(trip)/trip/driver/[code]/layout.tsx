import "../../../../globals.css";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { readex } from "@/components/fonts";
import { getDriveByCode } from "@/lib/drive";

export const metadata = { title: "Driver | SaudiTaxiKSA", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ code: string }> }) {
  if (!(await getDriveByCode((await params).code))) notFound();
  return <html lang="en" className={readex.variable}><body className="min-h-dvh">{children}</body></html>;
}
