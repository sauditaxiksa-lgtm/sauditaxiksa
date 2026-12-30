import { getPlace } from "@/content/places";
import type { Plan } from "./plan";

export type Part = "partDrive" | "partBreaks" | "partBorder" | "partMiqat" | "partAirport" | "partNight" | "partSpare";
/** Hours ahead of Riyadh. Jordan has kept UTC+3 all year since 2022. */
const ahead = (id: string) => (getPlace(id)?.country === "AE" ? 1 : 0);

/** Latest sensible departure for a target time "HH:MM" at the destination. Uses the slow end of every estimate. */
export function leaveBy(plan: Plan, target: string) {
  const parts = ([
    ["partAirport", getPlace(plan.to)?.airport ? 180 : 0], ["partDrive", plan.hours[1] * 60], ["partBreaks", plan.breaks * 20], ["partBorder", plan.borders.length * 120],
    ["partMiqat", plan.miqat && plan.miqat !== "jeddah" ? 45 : 0], ["partNight", plan.nights * 600], ["partSpare", 30],
  ] as [Part, number][]).filter(([, m]) => m > 0);
  const [h, m] = target.split(":").map(Number), shift = (ahead(plan.from) - ahead(plan.to)) * 60;
  const at = Math.floor((h * 60 + m + shift - parts.reduce((a, [, x]) => a + x, 0)) / 15) * 15, days = Math.floor(at / 1440), left = at - days * 1440;
  return { time: `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`, daysBefore: -days, parts, zones: shift !== 0 };
}
