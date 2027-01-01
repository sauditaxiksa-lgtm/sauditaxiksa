import { multi } from "@/content/multi";
import type { Locale } from "@/content/places";
import { readCities, type PlanInfo } from "@/content/tour-plan";
import { getTour } from "@/content/tours";

/** The plan behind a request: one of our tour plans, or the customer's own list of cities. */
export function findPlan(code: string | null | undefined, locale: Locale): PlanInfo | undefined {
  const t = getTour(code), own = t ? null : readCities(code);
  return t ? { slug: t.slug, name: t[locale].name, via: t.via, to: t.to, days: t.days, open: t.open, start: t.open ? t.start : undefined } : own ? { ...own, name: multi[locale].name } : undefined;
}
