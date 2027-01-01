import { travelNotice, travelNoticeOn } from "@/content/launch";
import type { Locale } from "@/content/places";

/** A short line about disrupted flights. Switched off in src/content/launch.ts once travel is back to normal. */
export function TravelNotice({ locale }: { locale: Locale }) {
  if (!travelNoticeOn) return null;
  const t = travelNotice[locale];
  return (
    <aside data-travel-notice aria-label={t.h} className="border-b border-line bg-mist">
      <p className="wrap py-4"><strong className="font-medium text-brand">{t.h}</strong> {t.text}</p>
    </aside>
  );
}
