import type { Kind } from "@/content/explore";
import type { PhotoId } from "@/content/photos";
import type { Locale } from "@/content/places";

/** One page: kind, address without the language, title, photo, extra words to match, and the city it stands for. */
export type Entry = { k: Kind; p: string; t: string; i: PhotoId; w: string; place?: string };

/** Same letters for different ways of writing, in both languages. */
const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0655\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/['’`]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const skip = new Set(["to", "from", "in", "the", "taxi", "al", "الي", "من", "في", "تاكسي", "سياره"]);
const hits = (text: string[], q: string) => text.some((w) => w.startsWith(q) || (w.startsWith("ال") && w.slice(2).startsWith(q)));

export function find(list: Entry[], query: string, kind?: Kind): Entry[] {
  const all = plain(query).split(" ").filter(Boolean), q = all.length > 1 ? all.filter((w) => !skip.has(w)) : all;
  const pool = kind ? list.filter((e) => e.k === kind) : list;
  if (!q.length) return all.length ? [] : pool;
  return pool.map((e, i) => {
    const title = plain(e.t).split(" "), rest = [...title, ...plain(e.w).split(" ")];
    if (!q.every((w) => hits(rest, w))) return null;
    // Best: the title begins with the query. Then: every word is in the title. The order of the list settles the rest.
    return { e, i, score: hits([title.join(" ")], q.join(" ")) ? 0 : q.every((w) => hits(title, w)) ? 1 : 2 };
  }).filter((x) => x !== null).sort((a, b) => a.score - b.score || a.i - b.i).map((x) => x.e);
}

const loaded: Partial<Record<Locale, Promise<Entry[]>>> = {};
/** Loaded once, when somebody first needs it. A failed load is tried again next time. */
export function loadIndex(locale: Locale): Promise<Entry[]> {
  return (loaded[locale] ??= fetch(`/api/search/${locale}/`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).catch((e) => { delete loaded[locale]; throw e; }));
}
