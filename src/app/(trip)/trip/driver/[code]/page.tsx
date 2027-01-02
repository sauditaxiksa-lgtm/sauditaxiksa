import Link from "next/link";
import { notFound } from "next/navigation";
import { NameSign } from "@/components/NameSign";
import { Facts } from "@/components/TripFacts";
import { drive, driverLangs, driverWords, steps, urduWish, wishList, type DriverLang } from "@/content/drive";
import { placeName } from "@/content/places";
import { clock, getDriveByCode, hasWayBack, lastStep, nextStep, stepsOpen } from "@/lib/drive";
import { driverAction } from "@/lib/drive-actions";
import { tripExtras } from "@/content/trip-extras";
import { planName, stayText, stopNames, waNumber } from "@/lib/messages";
import { waLink } from "@/lib/site";

/** The driver's page. It has what the job needs and never the price, the customer's email or the messages. */
export default async function Page({ params, searchParams }: PageProps<"/trip/driver/[code]">) {
  const found = await getDriveByCode((await params).code), q = await searchParams;
  if (!found) notFound();
  const { b, d } = found, lang: DriverLang = q.lang === "ar" || q.lang === "ur" ? q.lang : "en", t = driverWords[lang], data = lang === "ar" ? "ar" : "en";
  const next = nextStep(d), last = lastStep(d), way2 = d.leg === 2, ready = stepsOpen(b, d.leg);
  const name = b.traveller_name || b.name, phone = b.traveller_phone || b.phone, from = placeName(b.from_id, data), to = placeName(b.to_id, data);
  const keys = <><input type="hidden" name="code" value={d.driver_code} /><input type="hidden" name="lang" value={lang} /><input type="hidden" name="leg" value={d.leg} /></>;
  const arrow = lang === "en" ? "→" : "←";
  return (
    <main lang={lang} dir={lang === "en" ? "ltr" : "rtl"} /* The site font lacks some Urdu letters, and mixing two fonts breaks the words. */ style={lang === "ur" ? { fontFamily: "'Noto Naskh Arabic', 'Segoe UI', Tahoma, sans-serif" } : undefined} className="mx-auto w-full max-w-xl px-5 py-6">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line pb-4">
        <p className="font-semibold text-brand" dir="ltr">SaudiTaxi<span className="ms-1 rounded bg-brand px-1.5 py-0.5 text-white">KSA</span></p>
        <nav aria-label={t.language} className="flex gap-1">{(Object.keys(driverLangs) as DriverLang[]).map((l) => <Link key={l} lang={l} href={`/trip/driver/${d.driver_code}/?lang=${l}`} aria-current={l === lang ? "true" : undefined} className={`flex min-h-11 items-center rounded-full px-3 ${l === lang ? "bg-brand text-white" : "text-brand"}`}>{driverLangs[l]}</Link>)}</nav>
      </header>
      {b.status !== "assigned" ? <p className="mt-8 text-xl">{t.over}</p> : <>
        <p className="mt-6 text-soft">{way2 ? t.back : t.h} <bdi dir="ltr">{b.ref}</bdi></p>
        <h1 className="mt-1 text-3xl text-brand">{way2 ? to : from} {arrow} {way2 ? from : to}</h1>
        <p className="mt-2 text-xl font-medium"><bdi dir="ltr">{way2 ? `${b.return_date} ${b.return_time}` : `${b.date} ${b.time}`}</bdi></p>
        <section className="mt-6 rounded-xl bg-mist p-5" aria-label={t.steps}>
          {last && <ol className="mb-4 grid gap-1">{steps.filter((s) => d[`${s}_at`]).map((s) => <li key={s} className="flex justify-between gap-4"><span>✓ {t.tap[s]}</span><bdi dir="ltr" className="text-soft">{clock(d[`${s}_at`])}</bdi></li>)}</ol>}
          {q.stale && <p role="status" className="mb-3 font-medium text-brand">{t.stale}</p>}
          {next ? <form action={driverAction}>{keys}<input type="hidden" name="do" value={next} /><button disabled={!ready} className="btn btn-blue min-h-16 w-full text-xl disabled:opacity-40">{t.tap[next]}</button></form>
            : hasWayBack(b, d) ? <form action={driverAction}>{keys}<input type="hidden" name="do" value="back" /><button className="btn btn-blue min-h-16 w-full text-xl">{t.startBack}</button></form> : <p className="text-lg font-medium">{t.done}</p>}
          <p className="mt-3 text-sm text-soft">{ready ? t.note : t.early}</p>
          {last && <form action={driverAction} className="mt-1">{keys}<input type="hidden" name="do" value="undo" /><input type="hidden" name="last" value={last} /><button className="link min-h-11 cursor-pointer">{t.undo}</button></form>}
        </section>
        {b.meeting_place && !way2 && <section className="mt-6 rounded-xl border-2 border-brand p-5"><h2 className="text-lg">{t.meet}</h2><p dir="auto" className="mt-1 text-lg">{b.meeting_place}</p>{b.meeting_map && <a className="btn btn-line mt-3" href={b.meeting_map} target="_blank" rel="noopener noreferrer">{t.map}</a>}</section>}
        <section className="mt-6"><h2 className="text-lg">{t.passenger}</h2><p dir="auto" className="mt-1 text-xl font-medium">{name}</p>
          <div className="mt-3 grid grid-cols-2 gap-3"><a className="btn btn-blue" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{t.call}</a><a className="btn btn-line" href={waLink("", waNumber(phone))} target="_blank" rel="noopener noreferrer">{t.chat}</a></div>
          <div className="mt-3"><NameSign name={b.sign_name || name} open={t.sign} close={t.close} /></div></section>
        <section className="mt-6"><Facts items={[
          [t.when, `${b.date} ${b.time}`, true], [t.back, b.return_date && `${b.return_date} ${b.return_time}`, true], [t.h, planName(b, data)], [t.pickup, b.from_detail || from], [t.pickup2, b.second_pickup], [t.drop, b.to_detail || to],
          [t.flight, b.flight, true], [t.stops, stopNames(b, data)], [lang === "ur" ? "رات کا قیام" : tripExtras[data].stayFact, stayText(b, data)], [t.people, b.passengers], [t.bags, b.bags], [t.seats, b.child_seats], [t.wishes, wishList(b.wishes).map((w) => (lang === "ur" ? urduWish[w] : drive[data].wish[w])).join(lang === "en" ? ", " : "، ")]]} />
          {b.notes && <div className="mt-5"><h2 className="text-lg">{t.notes}</h2><p dir="auto" className="mt-1 whitespace-pre-line break-words">{b.notes}</p></div>}
          {b.agreed && <div className="mt-5"><h2 className="text-lg">{lang === "ur" ? "طے شدہ تفصیلات" : tripExtras[data].moreFact}</h2><p dir="auto" className="mt-1 whitespace-pre-line break-words">{b.agreed}</p></div>}</section>
      </>}
    </main>
  );
}
