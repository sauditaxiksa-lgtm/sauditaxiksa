import type { Metadata } from "next";
import Link from "next/link";
import { QuestionItem } from "@/components/TopicQuestions";
import { PageHead } from "@/components/ui";
import type { Locale } from "@/content/places";
import { questionText } from "@/content/questions";
import { askQuestion } from "@/lib/actions";
import { href } from "@/lib/links";
import { publicQuestions } from "@/lib/questions";
import { meta } from "@/lib/seo";
import { topic } from "@/lib/topics";

/** Kept out of search results until there is something to read. */
export async function questionsMeta(locale: Locale): Promise<Metadata> {
  const t = questionText[locale], some = (await publicQuestions(locale)).length > 0;
  return { ...meta(locale, "/questions/", t.title, t.description), ...(some ? {} : { robots: { index: false, follow: true } }) };
}

export async function QuestionsView({ locale, searchParams }: { locale: Locale; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const t = questionText[locale], q = await searchParams, list = await publicQuestions(locale);
  const about = typeof q.about === "string" ? q.about : "", on = topic(about, locale), problem = q.error === "invalid" ? t.invalid : q.error === "limited" ? t.limited : "";
  return (
    <>
      <PageHead locale={locale} crumbs={[[t.h1, "/questions/"]]} title={t.h1} intro={t.intro} />
      <div className="wrap grid items-start gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_26rem]">
        <section>
          <h2 className="h-section">{t.listH}</h2>
          {list.length === 0 ? <p className="mt-4 text-lg text-soft">{t.empty}</p> : (
            <ul className="mt-5 border-t border-line">{list.map((x) => { const at = topic(x.about, locale); return (
              <QuestionItem key={x.id} q={x} answer={t.answer}>{at && <> · <Link className="link" href={href(locale, at.path)}>{at.label}</Link></>}</QuestionItem>); })}</ul>
          )}
        </section>
        <section id="ask" className="scroll-mt-24 rounded-xl bg-mist p-6">
          <h2 className="text-2xl">{t.formH}</h2>
          {q.sent === "1" ? <p role="status" className="mt-4 text-lg font-medium text-brand">{t.sent}</p> : (
            <form action={askQuestion} className="mt-4 grid gap-4">
              <input type="hidden" name="locale" value={locale} /><input type="hidden" name="about" value={on ? about : ""} />
              <div className="absolute -start-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              {on && <p className="text-soft">{t.about}: <span className="font-medium text-ink">{on.label}</span></p>}
              {problem && <p role="alert" className="font-medium text-alert">{problem}</p>}
              <div><label className="label" htmlFor="q-body">{t.question}</label><textarea id="q-body" name="body" required minLength={10} maxLength={600} rows={4} dir="auto" className="field" aria-describedby="q-hint" /><p id="q-hint" className="mt-1 text-sm text-soft">{t.qHint}</p></div>
              <div><label className="label" htmlFor="q-name">{t.name}</label><input id="q-name" name="name" required minLength={2} maxLength={40} className="field" /></div>
              <div><label className="label" htmlFor="q-email">{t.email} <span className="font-normal text-soft">({t.optional})</span></label><input id="q-email" name="email" type="email" dir="ltr" maxLength={200} autoComplete="email" className="field" aria-describedby="q-mail" /><p id="q-mail" className="mt-1 text-sm text-soft">{t.emailHint}</p></div>
              <label className="flex items-start gap-3"><input type="checkbox" name="consent" value="yes" required className="mt-1.5 size-4 shrink-0 accent-brand" />{t.consent}</label>
              <button className="btn btn-blue">{t.send}</button>
            </form>
          )}
        </section>
      </div>
    </>
  );
}
