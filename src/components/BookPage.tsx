import { dicts } from "@/content/dict";
import { findRoute, placeName } from "@/content/places";
import type { Locale } from "@/content/places";
import { findPlan } from "@/lib/trip-plan";
import { todayInRiyadh } from "@/lib/booking-schema";
import { HeroContact } from "./HeroContact";
import { Photo } from "./Photo";
import { TravelNotice } from "./TravelNotice";
import { BookingForm, type Initial } from "./BookingForm";

export async function BookPage({ locale, searchParams }: { locale: Locale; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const initial = Object.fromEntries(Object.entries(q).filter(([, v]) => typeof v === "string")) as Initial;
  const { from = "", to = "" } = initial, about = findRoute(from, to) ? `${placeName(from, locale)} ${locale === "ar" ? "←" : "→"} ${placeName(to, locale)}` : undefined;
  return (
    <>
    <div className="relative bg-brand text-white">
      <Photo id="highway" locale={locale} decorative preload sizes="100vw" className="absolute! inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-brand/65" />
      <div className="wrap relative py-10 lg:py-14">
        <h1 className="text-[clamp(2rem,1.4rem+2.3vw,3rem)]">{dicts[locale].nav.book}</h1>
        <HeroContact locale={locale} solid className="mt-6" about={about} />
      </div>
    </div>
    <TravelNotice locale={locale} />
    <div className="wrap py-10 lg:py-14">
      <BookingForm tour={findPlan(initial.plan, locale)} key={JSON.stringify(initial)} locale={locale} today={todayInRiyadh()} initial={initial} />
    </div>
    </>
  );
}
