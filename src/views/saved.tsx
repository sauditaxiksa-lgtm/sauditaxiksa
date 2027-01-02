import type { Metadata } from "next";
import { SavedList } from "@/components/SavedList";
import { PageHead } from "@/components/ui";
import { explore } from "@/content/explore";
import type { Locale } from "@/content/places";
import { meta } from "@/lib/seo";

/** A personal page, different for every visitor, so it stays out of search results. */
export const savedMeta = (locale: Locale): Metadata => ({ ...meta(locale, "/saved/", explore[locale].savedTitle, explore[locale].savedText), robots: { index: false, follow: true } });
export function SavedView({ locale }: { locale: Locale }) {
  const t = explore[locale];
  return <><PageHead locale={locale} crumbs={[[t.saved, "/saved/"]]} title={t.savedH} intro={t.savedIntro} contact={false} /><SavedList locale={locale} /></>;
}
