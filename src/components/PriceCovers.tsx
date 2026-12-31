import Link from "next/link";
import { covers } from "@/content/covers";
import type { Locale } from "@/content/places";
import { href } from "@/lib/links";

/** Two short lists: what the quote covers, and what it does not. */
export function PriceCovers({ locale, cross, airport }: { locale: Locale; cross?: boolean; airport?: boolean }) {
  const t = covers[locale];
  const lists = [[t.yesH, [...t.yes, airport ? t.landed : t.wait, ...(cross ? [t.border] : [])], true], [t.noH, [...t.no, ...(cross ? [t.visa] : [])], false]] as const;
  return (
    <section id="price" className="scroll-mt-36">
      <h2 className="h-section">{t.h}</h2>
      <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {lists.map(([h, items, yes]) => (
          <div key={h}>
            <h3 className="text-lg font-medium">{h}</h3>
            <ul className="mt-3 border-t border-line">
              {items.map((x) => (
                <li key={x} className="flex gap-3 border-b border-line py-3">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className={`mt-1.5 shrink-0 ${yes ? "text-brand" : "text-soft"}`} aria-hidden="true"><path d={yes ? "m2 8.5 4 4 8-9" : "M3 8h10"} /></svg>{x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-5 text-soft">{t.refund} <Link className="link" href={href(locale, "/cancellation-policy")}>{t.policy}</Link></p>
    </section>
  );
}
