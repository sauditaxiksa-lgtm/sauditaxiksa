import "../../globals.css";
import type { ReactNode } from "react";
import { readex } from "@/components/fonts";
export const metadata = { title: "Office | SaudiTaxiKSA", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" className={readex.variable}><body className="min-h-dvh bg-mist">{children}</body></html>;
}
