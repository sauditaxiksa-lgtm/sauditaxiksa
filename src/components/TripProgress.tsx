import { drive, steps } from "@/content/drive";
import type { Locale } from "@/content/places";
import { clock, type Drive } from "@/lib/drive";
import { Refresh } from "./Refresh";

/** Where the drive stands, as the driver reports it. Nothing until the first report. */
export function TripProgress({ d, locale }: { d: Drive | null; locale: Locale }) {
  const t = drive[locale];
  if (!d) return null;
  const shown = d.way_at !== "", now = steps.findLast((s) => d[`${s}_at`]);
  return (
    <>
      {!d.ended_at && <Refresh />}
      {shown && <section className="mt-8 rounded-xl bg-brand p-6 text-white" aria-labelledby="live-h">
        <h2 id="live-h" className="text-xl">{t.liveH}{d.leg === 2 && `, ${t.back}`}</h2>
        <ol className="mt-4" aria-live="polite">{steps.map((s, i) => {
          const at = d[`${s}_at`];
          return (
            <li key={s} aria-current={s === now ? "step" : undefined} className={`relative flex gap-4 pb-4 last:pb-0 ${at ? "" : "opacity-65"}`}>
              {i < steps.length - 1 && <span aria-hidden="true" className="absolute start-[.7rem] top-6 h-full w-0.5 -translate-x-1/2 bg-white/40 rtl:translate-x-1/2" />}
              <span aria-hidden="true" className={`relative z-10 mt-0.5 flex size-[1.4rem] shrink-0 items-center justify-center rounded-full border-2 border-white ${at ? "bg-white text-brand" : "bg-brand"}`}>{at && <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>}</span>
              <span className={`flex-1 ${s === now ? "text-lg font-medium leading-snug" : ""}`}>{t.step[s]}</span>
              {at && <bdi dir="ltr">{clock(at)}</bdi>}
            </li>
          );
        })}</ol>
        <p className="mt-4 text-sm">{t.live}</p>
      </section>}
    </>
  );
}
