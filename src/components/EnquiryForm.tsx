"use client";
import { startTransition, useActionState } from "react";
import { companyText, enquiryKinds } from "@/content/company";
import type { Locale } from "@/content/places";
import { sendEnquiry } from "@/lib/actions";

export function EnquiryForm({ locale }: { locale: Locale }) {
  const t = companyText[locale], [state, action, pending] = useActionState(sendEnquiry, null), opt = <span className="font-normal text-soft">({t.optional})</span>;
  if (state === "sent") return <div role="status" className="rounded-xl bg-mist p-6 sm:p-8"><p className="text-2xl font-medium text-brand">{t.sent}</p><p className="mt-2 text-lg text-soft">{t.sentText}</p></div>;
  return (
    <form action={action} onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); startTransition(() => action(f)); }} className="relative grid gap-5 rounded-xl border border-line bg-white p-6 sm:grid-cols-2 sm:p-8">
      <h2 className="text-2xl sm:col-span-2">{t.formH}</h2>
      <input type="hidden" name="locale" value={locale} />
      <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <fieldset className="sm:col-span-2"><legend className="label">{t.kind}</legend>
        <div className="flex flex-wrap gap-2">{enquiryKinds.map((k, i) => (
          <label key={k} className="flex min-h-11 cursor-pointer items-center rounded-full border border-line px-4 has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#6f7bff]"><input type="radio" name="kind" value={k} defaultChecked={!i} className="sr-only" />{t.kinds[k]}</label>))}</div>
      </fieldset>
      <div><label className="label" htmlFor="e-company">{t.company}</label><input id="e-company" name="company" required minLength={2} maxLength={120} autoComplete="organization" className="field" /></div>
      <div><label className="label" htmlFor="e-name">{t.name}</label><input id="e-name" name="name" required minLength={2} maxLength={100} autoComplete="name" className="field" /></div>
      <div><label className="label" htmlFor="e-email">{t.email}</label><input id="e-email" name="email" type="email" required maxLength={200} dir="ltr" autoComplete="email" className="field rtl:text-end" /></div>
      <div><label className="label" htmlFor="e-phone">{t.phoneB}</label><input id="e-phone" name="phone" type="tel" required maxLength={25} dir="ltr" autoComplete="tel" className="field rtl:text-end" /></div>
      <div><label className="label" htmlFor="e-people">{t.people} {opt}</label><input id="e-people" name="people" type="number" min={1} max={999} inputMode="numeric" className="field" /></div>
      <div><label className="label" htmlFor="e-start">{t.start} {opt}</label><input id="e-start" name="start" type="date" className="field" /></div>
      <div className="sm:col-span-2"><label className="label" htmlFor="e-message">{t.message}</label><textarea id="e-message" name="message" required minLength={10} maxLength={2000} rows={5} dir="auto" className="field" aria-describedby="e-message-h" /><p id="e-message-h" className="mt-1 text-sm text-soft">{t.messageHint}</p></div>
      <label className="flex items-start gap-3 sm:col-span-2"><input type="checkbox" name="consent" value="yes" required className="mt-1.5 size-4 shrink-0 accent-brand" />{t.consent}</label>
      {state && <p role="alert" className="font-medium text-alert sm:col-span-2">{t[state]}</p>}
      <button disabled={pending} className="btn btn-blue sm:justify-self-start">{pending ? t.sending : t.send}</button>
    </form>
  );
}
