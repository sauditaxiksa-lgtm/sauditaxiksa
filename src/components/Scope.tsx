import { dicts } from "@/content/dict";
import type { Locale } from "@/content/places";

/** What we do and do not carry: private only, between cities only. */
export function Scope({ locale }: { locale: Locale }) {
  const h = dicts[locale].home;
  return (
    <section className="border-y border-line bg-mist">
      <div className="wrap py-14 lg:py-16">
        <h2 className="h-section">{h.scopeH}</h2>
        <ul className="mt-8 grid gap-8 lg:grid-cols-3">
          {h.scope.map(([a, b]) => <li key={a} className="border-t-2 border-brand pt-4"><h3 className="text-xl text-brand">{a}</h3><p className="mt-2 text-soft">{b}</p></li>)}
        </ul>
      </div>
    </section>
  );
}
