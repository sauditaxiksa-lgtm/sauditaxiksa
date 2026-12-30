import type { VehicleId } from "./vehicles";

/**
 * Published one-way prices in SAR, per vehicle.
 *
 * Leave a route out until a partner has agreed to the cost: the page then says
 * "price on request". Add a line and the price table appears on that route page,
 * for example:
 *   "jeddah-airport-to-makkah": { sedan: 000, van: 000 },
 */
export const prices: Record<string, Partial<Record<VehicleId, number>>> = {};

export const fromPrice = (slug: string) => {
  const v = Object.values(prices[slug] ?? {}).filter((n): n is number => typeof n === "number" && n > 0);
  return v.length ? Math.min(...v) : null;
};
