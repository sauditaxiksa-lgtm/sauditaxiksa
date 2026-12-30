"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/places";
import { href } from "@/lib/links";

type Item = { id: number; author: string; body: string; answer: string };
/** Answered questions about the page it stands on, loaded when the reader comes near. */
export function TopicQuestions({ about, locale, t }: { about: string; locale: Locale; t: { hereH: string; askHere: string; answer: string } }) {
  const [list, setList] = useState<Item[]>([]), box = useRef<HTMLElement>(null);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      fetch(`/api/questions/?about=${about}&locale=${locale}`).then((r) => (r.ok ? r.json() : [])).then(setList).catch(() => {});
    }, { rootMargin: "400px" });
    if (box.current) seen.observe(box.current);
    return () => seen.disconnect();
  }, [about, locale]);
  return (
    <section ref={box}>
      <h2 className="h-section">{t.hereH}</h2>
      {list.length > 0 && <ul className="mt-5 max-w-[72ch] border-t border-line">{list.map((q) => <QuestionItem key={q.id} q={q} answer={t.answer} />)}</ul>}
      <p className="mt-5"><Link href={href(locale, `/questions?about=${about}#ask`)} className="btn btn-line">{t.askHere}</Link></p>
    </section>
  );
}
export function QuestionItem({ q, answer, children }: { q: Item; answer: string; children?: React.ReactNode }) {
  return (
    <li className="border-b border-line py-6">
      <h3 dir="auto" className="whitespace-pre-line text-lg font-medium">{q.body}</h3>
      <p className="mt-1 text-sm text-soft"><bdi>{q.author}</bdi>{children}</p>
      <div className="mt-3 border-s-2 border-brand ps-4"><p className="text-sm font-medium text-brand">{answer}</p><p dir="auto" className="whitespace-pre-line">{q.answer}</p></div>
    </li>
  );
}
