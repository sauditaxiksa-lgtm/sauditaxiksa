"use server";
import { redirect } from "next/navigation";
import { driverLangs, steps } from "@/content/drive";
import { addEvent } from "./bookings";
import { underLimit } from "./db";
import { getDriveByCode, hasWayBack, lastStep, startWayBack, stepsOpen, takeStep, undoStep } from "./drive";
import { notifyOffice, sendProgress } from "./notify";

const said = { way: "is on the way", arrived: "has arrived at the pickup", started: "has started the drive", ended: "has reached the destination" };

/** Every button on the driver's page. The private code is the only key, and it opens nothing but this. */
export async function driverAction(form: FormData) {
  const code = String(form.get("code") ?? ""), lang = String(form.get("lang") ?? ""), want = String(form.get("do") ?? "");
  const go = (stale = false): never => redirect(`/trip/driver/${encodeURIComponent(code)}/?lang=${lang in driverLangs ? lang : "en"}${stale ? "&stale=1" : ""}`);
  const found = await getDriveByCode(code);
  if (!found) redirect("/");
  const { b, d } = found, leg = d.leg === 2 ? " (way back)" : "";
  if (b.status !== "assigned" || Number(form.get("leg")) !== d.leg) return go(true);
  if (want === "undo") {
    const last = lastStep(d);
    if (!last || last !== form.get("last") || !(await undoStep(d, last))) return go(true);
    await addEvent(b.id, "system", `The driver took back: ${said[last]}${leg}`);
    return go();
  }
  if (want === "back") {
    if (!hasWayBack(b, d) || !(await startWayBack(d))) return go(true);
    return go();
  }
  const step = steps.find((s) => s === want);
  if (!step || !stepsOpen(b, d.leg) || !(await takeStep(d, step))) return go(true);
  await addEvent(b.id, "system", `${b.driver_name} ${said[step]}${leg}`);
  // After an undo the same step is not emailed a second time.
  if (await underLimit(`step:${b.id}:${d.leg}:${step}`, 1, 1440)) {
    if (step === "way" || step === "arrived") await sendProgress(b, step);
    if (step === "ended") await notifyOffice(b, `The driver ${said.ended}${leg}`);
  }
  go();
}
