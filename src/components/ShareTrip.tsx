import { tripExtras } from "@/content/trip-extras";
import { shareTrip, unshareTrip } from "@/lib/actions";
import type { Booking } from "@/lib/bookings";
import { ShareButton } from "./ShareButton";

/** Turns the view-only link for family and friends on and off. */
export function ShareTrip({ b, code, stopped }: { b: Booking; code: string | null; stopped: boolean }) {
  const t = tripExtras[b.locale], token = <input type="hidden" name="token" value={b.token} />;
  return (
    <section id="share" className="mt-10 scroll-mt-24">
      <h2 className="text-2xl">{t.shareH}</h2>
      <p className="mt-2 max-w-[60ch] text-soft">{code ? t.shareOn : t.shareText}</p>
      {!code && stopped && <p role="status" className="mt-3 font-medium text-brand">{t.shareStopped}</p>}
      {code ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ShareButton locale={b.locale} url={`/trip/shared/${code}/`} label={t.shareSend} className="btn btn-blue" />
          <a className="link" href={`/trip/shared/${code}/`} target="_blank" rel="noopener">{t.shareOpen}</a>
          <form action={unshareTrip}>{token}<button className="link min-h-11 cursor-pointer">{t.shareStop}</button></form>
        </div>
      ) : <form action={shareTrip} className="mt-4">{token}<button className="btn btn-line">{t.shareMake}</button></form>}
    </section>
  );
}
