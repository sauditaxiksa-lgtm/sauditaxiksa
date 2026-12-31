"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/** On phones, keeps the booking button at hand once the one at the top has scrolled away. It leaves before the closing banner, which has its own. */
export function MobileBook({ href, label, title, room }: { href: string; label: string; title: string; /** Leaves space for the WhatsApp button. */ room?: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let frame = 0;
    const look = () => { frame = 0; const foot = document.querySelector("footer"); setShow(scrollY > 520 && (foot?.getBoundingClientRect().top ?? Infinity) > innerHeight + 260); };
    const move = () => { frame ||= requestAnimationFrame(look); };
    look();
    addEventListener("scroll", move, { passive: true }); addEventListener("resize", move);
    return () => { removeEventListener("scroll", move); removeEventListener("resize", move); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div data-mobile-book inert={!show} className={`no-print fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white shadow-[0_-4px_16px_rgb(0_0_139/.1)] transition-transform duration-200 md:hidden ${show ? "" : "invisible translate-y-full"}`} style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className={`flex min-h-[4.500rem] items-center gap-4 ps-5 ${room ? "pe-[5.500rem]" : "pe-5"}`}><p className="line-clamp-2 min-w-0 flex-1 text-sm font-medium leading-snug">{title}</p><Link href={href} className="btn btn-blue shrink-0 px-5!">{label}</Link></div>
    </div>
  );
}
