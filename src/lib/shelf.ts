import { useEffect, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/content/places";
import { loadIndex, type Entry } from "./search";

/** Two lists of page addresses kept in the browser: what the visitor saved, and what they looked at. Nothing is sent to us. */
export type Shelf = "saved" | "viewed";
const MAX = { saved: 60, viewed: 8 }, EVENT = "shelf";
const listen = (f: () => void) => {
  addEventListener("storage", f); addEventListener(EVENT, f);
  return () => { removeEventListener("storage", f); removeEventListener(EVENT, f); };
};
// Private windows can refuse storage; the page then works without the lists.
const read = (s: Shelf) => { try { return localStorage.getItem(s) ?? ""; } catch { return ""; } };
export const parsePaths = (raw: string) => [...new Set(raw.split(" ").filter((p) => /^\/[a-z-]+\/([a-z0-9-]+\/)?$/.test(p)))].slice(0, MAX.saved);
export function setShelf(s: Shelf, list: string[]) {
  try { localStorage.setItem(s, list.join(" ")); } catch { return; }
  dispatchEvent(new Event(EVENT));
}
export const getShelf = (s: Shelf) => parsePaths(read(s));
export const useShelf = (s: Shelf) => parsePaths(useSyncExternalStore(listen, () => read(s), () => ""));
export function toggleSaved(path: string) {
  const list = getShelf("saved");
  setShelf("saved", list.includes(path) ? list.filter((p) => p !== path) : [...list, path].slice(-MAX.saved));
}
export const markViewed = (path: string) => setShelf("viewed", [path, ...getShelf("viewed").filter((p) => p !== path)].slice(0, MAX.viewed));

/** The search list, fetched when `on` becomes true. */
export function useIndex(locale: Locale, on: boolean): { index: Entry[] | null; failed: boolean } {
  const [state, set] = useState<{ index: Entry[] | null; failed: boolean }>({ index: null, failed: false });
  useEffect(() => {
    if (!on) return;
    let live = true;
    loadIndex(locale).then((index) => live && set({ index, failed: false }), () => live && set({ index: null, failed: true }));
    return () => { live = false; };
  }, [locale, on]);
  return state;
}
