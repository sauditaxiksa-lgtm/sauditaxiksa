"use client";
import { startTransition, useActionState } from "react";
import { companyText } from "@/content/company";
import type { Locale } from "@/content/places";
import { findTrip } from "@/lib/actions";

export function FindTrip({ locale }: { locale: Locale }) {
  const t = companyText[locale], [state, action, pending] = useActionState(findTrip, null);
  return (
    // Sent by hand so that a mistake does not empty the fields.
    <form action={action} onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); startTransition(() => action(f)); }} className="grid gap-5 rounded-xl border border-line p-6 sm:p-8">
      <h2 className="text-2xl">{t.findH}</h2>
      {state && <p role="alert" className="font-medium text-alert">{t[state]}</p>}
      <div><label className="label" htmlFor="f-ref">{t.ref}</label><input id="f-ref" name="ref" required maxLength={14} dir="ltr" autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="STK-XXXXXX" className="field uppercase placeholder:text-soft/70 rtl:text-end" aria-describedby="f-ref-h" /><p id="f-ref-h" className="mt-1 text-sm text-soft">{t.refHint}</p></div>
      <div><label className="label" htmlFor="f-phone">{t.phone}</label><input id="f-phone" name="phone" type="tel" required maxLength={25} dir="ltr" autoComplete="tel" className="field rtl:text-end" aria-describedby="f-phone-h" /><p id="f-phone-h" className="mt-1 text-sm text-soft">{t.phoneHint}</p></div>
      <button disabled={pending} className="btn btn-blue">{pending ? t.opening : t.open}</button>
    </form>
  );
}
