"use client";
import { startTransition, useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { dicts } from "@/content/dict";
import { findRoute, getPlace, isCrossBorder, placeName, tooClose, type Locale } from "@/content/places";
import { multi } from "@/content/multi";
import { MAX_STOPS, stopLabel, stopsFor, stopText } from "@/content/stops";
import { crossesAnywhere, legsOf, MAX_NIGHTS, planFits, type PlanInfo } from "@/content/tour-plan";
import { getVehicle, vehicles, type VehicleId } from "@/content/vehicles";
import { submitBooking } from "@/lib/actions";
import { drive, wishIds } from "@/content/drive";
import { flexChoices, tripExtras } from "@/content/trip-extras";
import { saveDraft } from "@/lib/draft";
import { refundNote } from "@/lib/refund";
import { Photo } from "./Photo";
import { PlaceOptions } from "./PlaceSelect";

export type Initial = Partial<Record<"type" | "from" | "to" | "date" | "time" | "vehicle" | "passengers" | "bags" | "plan" | "stops" | "flex", string>>;
const addDays = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
type TripType = "oneway" | "return";

const whole = (v: string | undefined, min: number, max: number) => (v && /^\d{1,2}$/.test(v) && +v >= min && +v <= max ? +v : 2);

export function BookingForm({ locale, today, initial, tour }: { locale: Locale; today: string; initial: Initial; tour?: PlanInfo }) {
  const t = dicts[locale], f = t.form, w = drive[locale];
  const [state, action, pending] = useActionState(submitBooking, null);
  const [type, setType] = useState<TripType>(initial.type === "return" ? "return" : "oneway");
  const [from, setFrom] = useState(getPlace(initial.from)?.id ?? "");
  const [to, setTo] = useState(tooClose(initial.from, initial.to) ? "" : getPlace(initial.to)?.id ?? "");
  const [date, setDate] = useState(initial.date ?? "");
  const [vehicle, setVehicle] = useState<VehicleId | "any">(getVehicle(initial.vehicle)?.id ?? "any");
  const [time, setTime] = useState(initial.time ?? ""), [other, setOther] = useState(false), [second, setSecond] = useState(false), [business, setBusiness] = useState(false);
  const [returnDate, setReturnDate] = useState(""), [nights, setNights] = useState(0);
  const [picked, setPicked] = useState<string[]>(() => (initial.stops ?? "").split(".").filter(Boolean).slice(0, MAX_STOPS));
  const stops = stopsFor(from, to), chosen = picked.filter((x) => stops.includes(x)), st = stopText[locale];
  const plan = tour && planFits(tour, from, to, type) ? tour : undefined, cities = plan ? legsOf(plan, from) : null;
  const crosses = cities ? crossesAnywhere(cities) : isCrossBorder(from, to);
  const km = cities ? cities.slice(1).reduce((a, c, i) => a + (findRoute(cities[i], c)?.km ?? 0), 0) : findRoute(from, to)?.km;
  const path = (list: string[]) => list.map((x, i) => placeName(x, locale) + (plan?.nights?.[i] ? ` (${multi[locale].nights(plan.nights[i])})` : "")).join(locale === "ar" ? " ← " : " → ");
  const form = useRef<HTMLFormElement>(null);
  const errors = state?.errors ?? {};
  const fromAirport = !!getPlace(from)?.airport;

  useEffect(() => {
    if (!state) return;
    const el = form.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"]') ?? form.current?.querySelector<HTMLElement>("[role=alert]");
    el?.focus();
    el?.scrollIntoView({ block: "center" });
  }, [state]);

  // A trip that arrives filled in from another page counts as started too.
  useEffect(() => { if (form.current) saveDraft(new FormData(form.current)); }, []);

  const msg = (k: string) => (errors[k] ? f.errors[errors[k]] ?? f.errors.generic : "");
  const attrs = (k: string, hint?: boolean) => ({
    id: `b-${k}`, name: k, className: "field", "aria-invalid": !!errors[k],
    "aria-describedby": [errors[k] && `e-${k}`, hint && `h-${k}`].filter(Boolean).join(" ") || undefined,
  });
  const Err = ({ k }: { k: string }) => (errors[k] ? <p id={`e-${k}`} className="mt-1 text-sm font-medium text-alert">{msg(k)}</p> : null);
  const row = (k: string, label: string, control: ReactNode, opts: { optional?: boolean; hint?: string; wide?: boolean } = {}) => (
    <div className={opts.wide ? "sm:col-span-2" : ""}>
      <label className="label" htmlFor={`b-${k}`}>{label}{opts.optional && <span className="font-normal text-soft"> ({f.optional})</span>}</label>
      {control}
      {opts.hint && <p id={`h-${k}`} className="mt-1 text-sm text-soft">{opts.hint}</p>}
      {Err({ k })}
    </div>
  );
  const group = "grid gap-x-4 gap-y-5 sm:grid-cols-2";

  return (
    <form
      ref={form} noValidate
      onChange={(e) => saveDraft(new FormData(e.currentTarget))}
      onSubmit={(e) => {
        // Submitting by hand keeps what was typed when the server reports a problem.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]"
    >
      <input type="hidden" name="locale" value={locale} />
      <div className="absolute -start-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="grid gap-12">
        <fieldset>
          <legend className="mb-5 text-2xl font-medium">{f.trip}</legend>
          <div className="mb-6 grid max-w-sm grid-cols-2 rounded-lg bg-mist p-1">
            {(["oneway", "return"] as const).map((v) => (
              <label key={v} className="cursor-pointer rounded-md px-1 py-2.5 text-center font-medium text-soft has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-[#6f7bff]">
                <input type="radio" name="tripType" value={v} checked={type === v} onChange={() => setType(v)} className="sr-only" />{f[v]}
              </label>
            ))}
          </div>
          {plan ? (
            <div className="mb-5 rounded-lg border-2 border-brand p-4"><input type="hidden" name="plan" value={plan.slug} />
              <p className="font-medium text-brand">{plan.name}</p><p>{path(cities!)}</p></div>
          ) : <p className="mb-5 max-w-[60ch] text-soft">{f.scope}</p>}
          <div className={group}>
            {row("from", f.from, <select {...attrs("from")} value={from} onChange={(e) => { setFrom(e.target.value); if (tooClose(e.target.value, to)) setTo(""); }}><PlaceOptions locale={locale} placeholder={f.choose} /></select>)}
            {row("to", f.to, <select {...attrs("to")} value={to} onChange={(e) => setTo(e.target.value)}><PlaceOptions locale={locale} placeholder={f.choose} from={from} /></select>)}
            {row("fromDetail", f.fromDetail, <input {...attrs("fromDetail")} maxLength={200} />, { optional: true })}
            {row("toDetail", f.toDetail, <input {...attrs("toDetail")} maxLength={200} />, { optional: true })}
            {second ? row("secondPickup", f.pickup2, <input {...attrs("secondPickup", true)} maxLength={200} autoFocus />, { optional: true, hint: f.pickup2Hint, wide: true })
              : <p className="sm:col-span-2"><button type="button" onClick={() => setSecond(true)} className="link min-h-11 cursor-pointer">{f.addPickup}</button></p>}
            {row("date", f.date, <input {...attrs("date")} type="date" min={today} value={date} onChange={(e) => {
              const d = e.target.value;
              // A plan has a set length, so its last day follows the first until the customer picks another.
              if (plan && d && (!returnDate || (date && returnDate === addDays(date, plan.days - 1)))) setReturnDate(addDays(d, plan.days - 1));
              setDate(d);
            }} />)}
            {row("time", f.time, <input {...attrs("time")} type="time" value={time} onChange={(e) => setTime(e.target.value)} />)}
            {type === "return" && row("returnDate", f.returnDate, <input {...attrs("returnDate")} type="date" min={date || today} value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />)}
            {type === "return" && row("returnTime", f.returnTime, <input {...attrs("returnTime")} type="time" />)}
            {type === "oneway" && !plan && row("nights", tripExtras[locale].stayLabel(to ? placeName(to, locale) : ""), <select {...attrs("nights", true)} value={nights} onChange={(e) => setNights(Number(e.target.value))}>{Array.from({ length: MAX_NIGHTS + 1 }, (_, n) => <option key={n} value={n}>{n ? multi[locale].nights(n) : tripExtras[locale].stayNone}</option>)}</select>, { hint: tripExtras[locale].stayHint, wide: true })}
            <fieldset className="sm:col-span-2" aria-describedby="h-flex">
              <legend className="label">{tripExtras[locale].flexH}</legend>
              <div className="flex flex-wrap gap-2">{flexChoices.map((v) => (
                <label key={v} className="flex min-h-11 cursor-pointer items-center rounded-full border border-line px-4 hover:border-brand has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#6f7bff]">
                  <input type="radio" name="flex" value={v} defaultChecked={v === (flexChoices.includes(initial.flex ?? "") ? initial.flex : "0")} className="sr-only" />{tripExtras[locale].flex[v]}
                </label>))}</div>
              <p id="h-flex" className="mt-2 text-sm text-soft">{tripExtras[locale].flexHint}</p>
            </fieldset>
            {fromAirport && row("flight", f.flight, <input {...attrs("flight", true)} dir="ltr" maxLength={20} />, { optional: true, hint: f.flightHint, wide: true })}
            {fromAirport && row("signName", w.sign, <input {...attrs("signName", true)} dir="auto" maxLength={60} />, { optional: true, hint: w.signHint, wide: true })}
          </div>
          {stops.length > 0 && !plan?.start && (
            <fieldset className="mt-6">
              <legend className="label">{st.h}<span className="font-normal text-soft"> ({f.optional})</span></legend>
              <p className="mb-3 text-sm text-soft">{st.hint}</p>
              <div className="grid gap-2 sm:grid-cols-2">{stops.map((x) => {
                const on = chosen.includes(x);
                return (
                  <label key={x} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-line px-3 py-2 has-checked:border-brand has-checked:bg-mist has-disabled:cursor-default has-disabled:opacity-50">
                    <input type="checkbox" name="stop" value={x} checked={on} disabled={!on && chosen.length >= MAX_STOPS} onChange={() => setPicked(on ? chosen.filter((y) => y !== x) : [...chosen, x])} className="size-5 shrink-0 accent-brand" />{stopLabel(x, locale)}
                  </label>
                );
              })}</div>
            </fieldset>
          )}
          {crosses && (
            <fieldset className="mt-6 rounded-lg border border-brand p-5">
              <legend className="px-2 font-medium text-brand">{f.documents}</legend>
              <p className="text-soft">{f.documentsHint}</p>
              {([["ready", f.docsReady], ["help", f.docsHelp]] as const).map(([v, l]) => (
                <label key={v} className="mt-3 flex cursor-pointer items-center gap-3"><input type="radio" name="documents" value={v} data-invalid={!!errors.documents} className="size-5 shrink-0 accent-brand" />{l}</label>
              ))}
              {Err({ k: "documents" })}
            </fieldset>
          )}
        </fieldset>

        <fieldset>
          <legend className="mb-5 text-2xl font-medium">{f.details}</legend>
          <div className="grid gap-x-4 gap-y-5 sm:grid-cols-3">
            {row("passengers", f.passengers, <input {...attrs("passengers")} type="number" min={1} max={60} defaultValue={whole(initial.passengers, 1, 60)} />)}
            {row("bags", f.bags, <input {...attrs("bags")} type="number" min={0} max={99} defaultValue={whole(initial.bags, 0, 99)} />)}
            {row("childSeats", f.childSeats, <input {...attrs("childSeats")} type="number" min={0} max={6} defaultValue={0} />)}
          </div>
          <fieldset className="mt-6">
            <legend className="label">{f.vehicle}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[null, ...vehicles].map((v) => (
                <label key={v?.id ?? "any"} className="flex cursor-pointer flex-col overflow-hidden rounded-lg border border-line hover:border-brand has-checked:border-brand has-checked:bg-mist has-checked:ring-2 has-checked:ring-brand has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#6f7bff]">
                  <input type="radio" name="vehicle" value={v?.id ?? "any"} checked={vehicle === (v?.id ?? "any")} onChange={() => setVehicle(v?.id ?? "any")} data-invalid={!!errors.vehicle && vehicle === (v?.id ?? "any")} aria-describedby={errors.vehicle && "e-vehicle"} className="sr-only" />
                  {v && <Photo id={v.id} locale={locale} decorative sizes="(min-width: 40rem) 16rem, 50vw" className="aspect-[3/2]" />}
                  <span className="flex flex-1 flex-col justify-center p-3 leading-snug">
                    <span className="font-medium text-brand">{v ? v[locale] : f.any}</span>
                    {v && <span className="text-sm text-soft">{f.upTo} {v.seats} {f.people}</span>}
                  </span>
                </label>
              ))}
            </div>
            {Err({ k: "vehicle" })}
          </fieldset>
          <fieldset className="mt-6" aria-describedby="h-wish">
            <legend className="label">{w.wishH}<span className="font-normal text-soft"> ({f.optional})</span></legend>
            <div className="flex flex-wrap gap-2">{wishIds.map((x) => <label key={x} className="flex min-h-11 cursor-pointer items-center rounded-full border border-line px-4 hover:border-brand has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#6f7bff]"><input type="checkbox" name="wish" value={x} className="sr-only" />{w.wish[x]}</label>)}</div>
            <p id="h-wish" className="mt-2 max-w-[60ch] text-sm text-soft">{w.wishHint}</p>
          </fieldset>
        </fieldset>

        <fieldset>
          <legend className="mb-5 text-2xl font-medium">{f.contact}</legend>
          <div className={group}>
            {row("name", f.name, <input {...attrs("name")} autoComplete="name" maxLength={100} />)}
            {row("phone", f.phone, <input {...attrs("phone", true)} type="tel" dir="ltr" autoComplete="tel" maxLength={25} />, { hint: f.phoneHint })}
            {row("email", f.email, <input {...attrs("email")} type="email" dir="ltr" autoComplete="email" maxLength={200} />, { optional: true, wide: true })}
            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-center gap-3"><input type="checkbox" name="other" value="yes" checked={other} onChange={(e) => setOther(e.target.checked)} className="size-5 shrink-0 accent-brand" />{f.other}</label>
              {other && <p className="mt-2 max-w-[60ch] text-sm text-soft">{f.otherHint}</p>}
            </div>
            {other && row("travellerName", f.travellerName, <input {...attrs("travellerName")} maxLength={100} />)}
            {other && row("travellerPhone", f.travellerPhone, <input {...attrs("travellerPhone")} type="tel" dir="ltr" maxLength={25} />)}
            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-center gap-3"><input type="checkbox" name="business" value="yes" checked={business} onChange={(e) => setBusiness(e.target.checked)} className="size-5 shrink-0 accent-brand" />{w.company}</label>
              {business && <p className="mt-2 max-w-[60ch] text-sm text-soft">{w.companyHint}</p>}
            </div>
            {business && row("companyName", w.companyName, <input {...attrs("companyName")} autoComplete="organization" maxLength={120} />, { optional: true })}
            {business && row("companyRef", w.companyRef, <input {...attrs("companyRef")} dir="auto" maxLength={60} />, { optional: true })}
            {row("notes", f.notes, <textarea {...attrs("notes", true)} rows={4} maxLength={1500} />, { optional: true, hint: f.notesHint, wide: true })}
          </div>
          <label className="mt-6 flex cursor-pointer items-start gap-3">
            <input type="checkbox" name="consent" value="yes" aria-invalid={!!errors.consent} aria-describedby={errors.consent && "e-consent"} className="mt-1 size-5 shrink-0 accent-brand" />
            <span>{f.consent}</span>
          </label>
          {Err({ k: "consent" })}
        </fieldset>
      </div>

      <aside className="rounded-xl bg-mist p-6 lg:sticky lg:top-24">
        <h2 className="text-xl">{f.summary}</h2>
        {from && to ? (
          <div className="mt-3">
            {cities ? <p className="text-lg font-medium text-brand">{path(cities)}</p> : <p className="text-lg font-medium text-brand">{placeName(from, locale)} {type === "return" ? "⇄" : locale === "ar" ? "←" : "→"} {placeName(to, locale)}</p>}
            {km && <p className="mt-1 text-soft">{t.hero.about} {km.toLocaleString("en-US")} {t.hero.km}</p>}
            {type === "oneway" && !plan && nights > 0 && <p className="mt-1 font-medium">{tripExtras[locale].stayIn(multi[locale].nights(nights), placeName(to, locale))}</p>}
          </div>
        ) : <p className="mt-3 text-soft">{f.choose}</p>}
        {date && /^\d\d:\d\d$/.test(time) && <p className="mt-5 border-t border-line pt-5 font-medium" aria-live="polite">{refundNote({ locale, date, time })}</p>}
        <h3 className="mt-6 border-t border-line pt-5">{f.after}</h3>
        <p className="mt-2 text-soft">{f.afterText}</p>
        {state && <p role="alert" tabIndex={-1} className="mt-5 font-medium text-alert">{state.problem ? f[state.problem] : f.fix}</p>}
        <button className="btn btn-blue mt-5 w-full text-lg" disabled={pending}>{pending ? f.sending : f.submit}</button>
        <p className="mt-3 text-center text-sm text-soft">{f.nextNote}</p>
      </aside>
    </form>
  );
}
