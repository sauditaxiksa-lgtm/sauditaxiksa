import { useSyncExternalStore } from "react";
import { getPlace, tooClose } from "@/content/places";
import { todayInRiyadh } from "./today";

/** The trip of a request that was not sent, kept in the visitor's own browser. Never the name, phone, address or notes. */
const KEY = "draft", EVENT = "draft", DAYS = 14, fields = ["type", "from", "to", "date", "time", "passengers", "bags", "vehicle", "plan", "stops", "flex"];
const listen = (f: () => void) => { addEventListener("storage", f); addEventListener(EVENT, f); return () => { removeEventListener("storage", f); removeEventListener(EVENT, f); }; };
/** Empty once the draft is too old to be of use. */
const read = () => { try { const raw = localStorage.getItem(KEY) ?? ""; return Date.now() - Number(raw.split("|")[0]) < DAYS * 864e5 ? raw : ""; } catch { return ""; } };

export function saveDraft(form: FormData) {
  const v = (k: string) => String(form.get(k) ?? "");
  if (!v("from") || !v("to")) return;
  const q = new URLSearchParams(Object.entries({ type: v("tripType"), from: v("from"), to: v("to"), date: v("date"), time: v("time"), passengers: v("passengers"), bags: v("bags"), vehicle: v("vehicle"), plan: v("plan"), flex: v("flex") === "0" ? "" : v("flex"), stops: form.getAll("stop").join(".") }).filter(([, x]) => x));
  try { localStorage.setItem(KEY, `${Date.now()}|${q}`); } catch { /* No storage, no draft. */ }
}
export function dropDraft() { try { localStorage.removeItem(KEY); } catch { return; } dispatchEvent(new Event(EVENT)); }

/** The unfinished trip as a query for the booking page, or null. A date that has passed is left out. */
export function useDraft() {
  const raw = useSyncExternalStore(listen, read, () => ""), cut = raw.indexOf("|");
  if (cut < 1) return null;
  const all = new URLSearchParams(raw.slice(cut + 1)), q = new URLSearchParams([...all].filter(([k]) => fields.includes(k)));
  const from = q.get("from"), to = q.get("to");
  if (!from || !to || !getPlace(from) || !getPlace(to) || (tooClose(from, to) && !q.get("plan"))) return null;
  if ((q.get("date") ?? "") < todayInRiyadh()) q.delete("date");
  return { from, to, date: q.get("date"), query: q.toString() };
}
