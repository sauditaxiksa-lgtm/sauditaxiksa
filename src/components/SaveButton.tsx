"use client";
import { explore } from "@/content/explore";
import type { Locale } from "@/content/places";
import { toggleSaved, useShelf } from "@/lib/shelf";

export const Heart = ({ on, size = 22 }: { on?: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5S3.5 15.7 3.5 9.4A4.7 4.7 0 0 1 12 6.7a4.7 4.7 0 0 1 8.5 2.7c0 6.3-8.5 11.1-8.5 11.1Z" /></svg>
);

/** Keeps a page on the visitor's own list. `path` has no language in it, so the list works in both. */
export function SaveButton({ path, name, locale, round }: { path: string; name: string; locale: Locale; round?: boolean }) {
  const on = useShelf("saved").includes(path), t = explore[locale];
  return (
    <button type="button" onClick={() => toggleSaved(path)} aria-label={on ? t.unsaveIt(name) : t.saveIt(name)}
      className={round ? "flex size-11 cursor-pointer items-center justify-center rounded-full bg-white text-brand shadow-[0_2px_10px_rgb(0_0_60/.25)] hover:bg-mist" : "flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/50 px-4 text-[.95rem] text-white hover:bg-white hover:text-brand"}>
      <Heart on={on} size={round ? 22 : 19} />{!round && <span>{on ? t.saved : t.save}</span>}
    </button>
  );
}
