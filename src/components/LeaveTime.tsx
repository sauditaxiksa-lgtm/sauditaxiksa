"use client";
import Link from "next/link";
import { useState } from "react";
import { multi } from "@/content/multi";
import { getPlace, type Locale } from "@/content/places";
import { leaveBy } from "@/lib/leave";
import type { Plan } from "@/lib/plan";

/** Works back from a flight or an appointment to the time to set off. */
export function LeaveTime({ plan, locale, book }: { plan: Plan; locale: Locale; book: string }) {
  const t = multi[locale], [target, setTarget] = useState("18:00"), r = target ? leaveBy(plan, target) : null;
  return (
    <section id="leave" className="scroll-mt-24 rounded-xl bg-mist p-6 sm:p-8">
      <h2 className="h-section">{t.leaveH}</h2>
      <div className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-[14rem_1fr]">
        <div>
          <label className="label" htmlFor="leave-at">{getPlace(plan.to)?.airport ? t.flight : t.arrive}</label>
          <input id="leave-at" type="time" className="field" value={target} onChange={(e) => setTarget(e.target.value)} />
          {r && <div aria-live="polite" className="mt-5"><p className="text-soft">{t.leaveBy}</p><p className="text-4xl font-medium text-brand"><bdi dir="ltr">{r.time}</bdi></p><p className="text-lg">{r.daysBefore ? t.before(r.daysBefore) : t.same}</p></div>}
        </div>
        {r && <div>
          <dl className="border-t border-line">{r.parts.map(([k, m]) => <div key={k} className="flex justify-between gap-4 border-b border-line py-2.5"><dt>{t[k]}</dt><dd className="shrink-0 font-medium">{t.time(m)}</dd></div>)}</dl>
          {r.zones && <p className="mt-3 text-sm text-soft">{t.zone}</p>}
          <p className="mt-3 text-sm text-soft">{t.leaveNote}</p>
          <Link href={`${book}&time=${r.time}`} className="btn btn-line mt-4">{t.leaveBook}</Link>
        </div>}
      </div>
    </section>
  );
}
