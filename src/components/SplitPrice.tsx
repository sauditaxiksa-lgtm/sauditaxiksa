"use client";
import { useState } from "react";
import { tripExtras } from "@/content/trip-extras";
import type { Locale } from "@/content/places";

/** What each person owes when a group shares the price. Rounded up, so the shares always cover the whole. */
export function SplitPrice({ amount, currency, people, locale }: { amount: number; currency: string; people: number; locale: Locale }) {
  const t = tripExtras[locale], [n, setN] = useState(people), each = Math.ceil((amount / n) * 100 - 1e-6) / 100;
  const round = "flex size-11 cursor-pointer items-center justify-center rounded-full border border-brand bg-white text-xl text-brand hover:bg-mist disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <details className="group mt-6 border-t border-line pt-4">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-medium hover:text-brand [&::-webkit-details-marker]:hidden">{t.splitH}<svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0 text-brand" aria-hidden="true"><path d="M0 8h16" stroke="currentColor" strokeWidth="2" /><path d="M8 0v16" stroke="currentColor" strokeWidth="2" className="group-open:hidden" /></svg></summary>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div role="group" aria-label={t.splitPeople} className="flex items-center gap-3"><span className="me-1">{t.splitPeople}</span>
          <button type="button" className={round} aria-label={t.less} disabled={n <= 1} onClick={() => setN(n - 1)}>−</button><span className="min-w-8 text-center text-xl font-medium" aria-live="polite">{n}</span><button type="button" className={round} aria-label={t.more} disabled={n >= 60} onClick={() => setN(n + 1)}>+</button></div>
        <p aria-live="polite" className="text-xl font-medium text-brand"><bdi dir="ltr">{each.toLocaleString("en-US", { maximumFractionDigits: 2 })} {currency}</bdi> {t.splitEach}</p>
      </div>
      <p className="mt-3 text-sm text-soft">{t.splitNote}</p>
    </details>
  );
}
