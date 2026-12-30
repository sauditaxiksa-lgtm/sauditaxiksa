import { useSyncExternalStore } from "react";

/** Planner choices live in the address, so a plan can be shared and the back button keeps working. */
const EVENT = "tripplan";
const listen = (f: () => void) => {
  addEventListener("popstate", f); addEventListener(EVENT, f);
  return () => { removeEventListener("popstate", f); removeEventListener(EVENT, f); };
};
export const useAddress = () => new URLSearchParams(useSyncExternalStore(listen, () => location.search, () => ""));
export function setAddress(q: Record<string, string>) {
  history.replaceState(history.state, "", `${location.pathname}?${new URLSearchParams(q)}`);
  dispatchEvent(new Event(EVENT));
}
export const count = (v: string | null, min: number, max: number) => { const n = Math.round(Number(v)); return v && n >= min && n <= max ? n : 2; };
