import "../../globals.css";
import type { ReactNode } from "react";
import { readex } from "@/components/fonts";
import { Shell } from "@/components/Shell";
import { baseMeta } from "@/lib/seo";

export const metadata = baseMeta;
export const revalidate = 3600;

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="ar" dir="rtl" className={readex.variable}><body className="flex min-h-dvh flex-col"><Shell locale="ar">{children}</Shell></body></html>;
}
