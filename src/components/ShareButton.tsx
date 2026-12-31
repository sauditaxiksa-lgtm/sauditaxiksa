"use client";
import { useState } from "react";
import { explore } from "@/content/explore";
import type { Locale } from "@/content/places";

/** The phone's own share sheet where there is one, otherwise the link is copied. */
export function ShareButton({ locale, url, label, className }: { locale: Locale; url?: string; label?: string; className: string }) {
  const [done, setDone] = useState(false), t = explore[locale];
  const click = async () => {
    const link = url ? new URL(url, location.origin).href : location.href;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) return await navigator.share({ title: document.title, url: link });
      await navigator.clipboard.writeText(link);
      setDone(true); setTimeout(() => setDone(false), 2500);
    } catch { /* Closed without sharing. */ }
  };
  return (
    <button type="button" onClick={click} className={className} aria-live="polite">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3.5M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8" /></svg>
      {done ? t.copied : label ?? t.share}
    </button>
  );
}
