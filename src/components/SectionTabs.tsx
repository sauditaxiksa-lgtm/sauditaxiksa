"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/** Tabs that stay under the header and show which part of a long page is being read. */
export function SectionTabs({ label, items, cta }: { label: string; items: [id: string, name: string][]; cta?: { href: string; label: string } }) {
  const [now, setNow] = useState(items[0][0]), row = useRef<HTMLUListElement>(null), ids = items.map((i) => i[0]).join(" ");
  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      const list = ids.split(" "), end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const past = list.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 170);
      setNow(end ? list[list.length - 1] : past[past.length - 1] ?? list[0]);
    };
    const move = () => { frame ||= requestAnimationFrame(look); };
    addEventListener("scroll", move, { passive: true });
    return () => { removeEventListener("scroll", move); cancelAnimationFrame(frame); };
  }, [ids]);
  useEffect(() => {
    const ul = row.current!, a = ul.querySelector<HTMLElement>("[aria-current]"), r = ul.getBoundingClientRect(), b = a?.getBoundingClientRect();
    if (b) ul.scrollBy({ left: b.left + b.width / 2 - r.left - r.width / 2 });
  }, [now]);
  return (
    <div className="no-print sticky top-[4.5rem] z-30 border-b border-line bg-white">
      <div className="wrap flex items-center gap-4">
        <nav aria-label={label} className="min-w-0 flex-1">
          <ul ref={row} className="no-bar flex gap-6 overflow-x-auto">
            {items.map(([id, name]) => <li key={id} className="shrink-0"><a href={`#${id}`} aria-current={now === id ? "true" : undefined} className={`flex min-h-14 items-center border-b-[3px] pt-[3px] font-medium ${now === id ? "border-brand text-brand" : "border-transparent text-soft hover:text-brand"}`}>{name}</a></li>)}
          </ul>
        </nav>
        {cta && <Link href={cta.href} className="btn btn-blue my-1.5 hidden min-h-11! shrink-0 md:inline-flex">{cta.label}</Link>}
      </div>
    </div>
  );
}
