import type { Locale } from "@/content/places";
import { searchIndex } from "@/lib/search-index";

// Written once at build time: the pages it lists only change with a new release.
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: "en" }, { locale: "ar" }];
export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  return Response.json(searchIndex((await params).locale as Locale), { headers: { "X-Robots-Tag": "noindex" } });
}
