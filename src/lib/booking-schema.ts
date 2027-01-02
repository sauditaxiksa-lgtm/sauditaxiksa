import { z } from "zod";
import { todayInRiyadh } from "./today";
import { getPlace, isCrossBorder, tooClose } from "@/content/places";
import { MAX_NIGHTS } from "@/content/tour-plan";
import { getVehicle } from "@/content/vehicles";

const isDate = /^\d{4}-\d{2}-\d{2}$/;
const isTime = /^([01]\d|2[0-3]):[0-5]\d$/;
const text = (max: number) => z.string().trim().max(max).default("");
const count = (min: number, max: number) => z.coerce.number().int().min(min).max(max);

export const isPhone = (v: string) => /^\+?[\d\s()-]+$/.test(v) && /^\d{8,15}$/.test(v.replace(/\D/g, "").replace(/^00/, ""));

/** Earliest acceptable travel date. Riyadh time, so a UTC server does not lag behind. */
export { todayInRiyadh };

/** Error messages are keys that the form translates. */
export const bookingSchema = z
  .object({
    locale: z.enum(["en", "ar"]).default("en"),
    tripType: z.enum(["oneway", "return"]),
    from: z.string().refine((v) => !!getPlace(v), "from"),
    to: z.string().default(""),
    fromDetail: text(200),
    toDetail: text(200),
    date: z.string().regex(isDate, "date").refine((d) => d >= todayInRiyadh(), "datePast"),
    time: z.string().regex(isTime, "time"),
    returnDate: text(10),
    returnTime: text(5),
    passengers: count(1, 60),
    bags: count(0, 99),
    childSeats: count(0, 6).default(0),
    nights: count(0, MAX_NIGHTS).default(0),
    vehicle: z.string().refine((v) => v === "any" || !!getVehicle(v), "vehicle"),
    flight: text(20),
    documents: z.enum(["", "ready", "help"]).default(""),
    name: z.string().trim().min(2, "name").max(100),
    phone: z.string().trim().max(25).refine(isPhone, "phone"),
    email: z.union([z.literal(""), z.email("email").max(200)]).default(""),
    notes: text(1500),
    consent: z.literal("yes", "consent"),
  })
  .superRefine((v, ctx) => {
    const issue = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
    if (!getPlace(v.to)) issue("to", "to");
    else if (tooClose(v.from, v.to)) issue("to", "local");
    if (isCrossBorder(v.from, v.to) && !v.documents) issue("documents", "documents");
    if (v.tripType === "return") {
      if (!isDate.test(v.returnDate) || v.returnDate < v.date) issue("returnDate", "returnDate");
      if (!isTime.test(v.returnTime)) issue("returnTime", "time");
      else if (v.returnDate === v.date && v.returnTime <= v.time) issue("returnTime", "returnDate");
    }
    const veh = getVehicle(v.vehicle);
    if (veh && v.passengers > veh.seats + (veh.id === "sedan" ? 1 : 0)) issue("vehicle", "capacity");
  });
export type BookingInput = z.infer<typeof bookingSchema>;
