import Link from "next/link";
import { AdminBar } from "@/components/AdminBar";
import { answerQuestionAction, hideQuestionAction } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { href } from "@/lib/links";
import { listQuestions } from "@/lib/questions";
import { topic } from "@/lib/topics";

export default async function Page({ searchParams }: PageProps<"/admin/questions">) {
  await requireAdmin();
  const q = await searchParams, list = await listQuestions();
  return (
    <><AdminBar ok={typeof q.ok === "string" ? q.ok : undefined} error={typeof q.error === "string" ? q.error : undefined} />
      <main className="wrap py-8">
        <h1 className="text-3xl">Questions</h1>
        <p className="mb-6 mt-2 max-w-[70ch] text-soft">Write the answer in the language of the question. Both go on the site together. You may shorten the question or remove private details first.</p>
        {list.length === 0 ? <p className="rounded-xl bg-white p-8 text-soft">No questions yet.</p> : (
          <ul className="grid gap-5">{list.map((x) => { const at = topic(x.about, "en"); return (
            <li key={x.id} className="rounded-xl border border-line bg-white p-6">
              <p className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2"><span className={`rounded px-2 py-1 text-sm capitalize ${x.status === "pending" ? "bg-brand text-white" : "bg-mist"}`}>{x.status}</span><bdi>{x.author}</bdi>{x.email && <bdi dir="ltr" className="text-soft">{x.email}</bdi>}<span className="text-soft">{x.locale === "ar" ? "Arabic" : "English"}</span>{at && <Link className="link" href={href(x.locale, at.path)}>{at.label}</Link>}</p>
              <form action={answerQuestionAction} className="grid gap-4 lg:grid-cols-2">
                <input type="hidden" name="id" value={x.id} />
                <div><label className="label" htmlFor={`q-${x.id}`}>Question</label><textarea id={`q-${x.id}`} name="body" required rows={5} maxLength={600} dir="auto" defaultValue={x.body} className="field" /></div>
                <div><label className="label" htmlFor={`a-${x.id}`}>Your answer</label><textarea id={`a-${x.id}`} name="answer" required rows={5} maxLength={2000} dir="auto" defaultValue={x.answer} className="field" /></div>
                <button className="btn btn-blue justify-self-start">{x.status === "published" ? "Save changes" : "Publish answer"}</button>
              </form>
              {x.status !== "hidden" && <form action={hideQuestionAction} className="mt-3"><input type="hidden" name="id" value={x.id} /><button className="btn btn-line text-alert">Hide</button></form>}
            </li>); })}</ul>)}
      </main></>
  );
}
