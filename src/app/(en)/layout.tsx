import "../globals.css";
import type { ReactNode } from "react";
import { readex } from "@/components/fonts";
import { Shell } from "@/components/Shell";
import { baseMeta } from "@/lib/seo";

export const metadata = baseMeta;
// "Today" in the booking form comes from the server, so refresh static pages hourly.
export const revalidate = 3600;

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" className={readex.variable}><body className="flex min-h-dvh flex-col"><Shell locale="en">{children}</Shell></body></html>;
}
